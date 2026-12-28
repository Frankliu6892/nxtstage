#!/usr/bin/env node
/**
 * NXT Stage MCP Server — Zero-Auth Stdio-to-Streamable-HTTPS Bridge
 *
 * Security invariants:
 * - Zero runtime npm dependencies (eliminates supply-chain CVE surface)
 * - Strictly pinned HTTPS origin (`https://nxtstage.biz/api/mcp`) — zero arbitrary URL / SSRF capability
 * - Zero filesystem (`node:fs`), subprocess (`node:child_process`), or environment secret reads
 * - Strict JSON-RPC 2.0 validation, method allowlist, 64 KB payload cap, and 15s request timeout
 */

import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

export const NXTSTAGE_MCP_ENDPOINT = 'https://nxtstage.biz/api/mcp' as const;
export const MAX_RPC_BYTES = 65_536;
export const REQUEST_TIMEOUT_MS = 15_000;

export const ALLOWED_RPC_METHODS = new Set<string>([
  'initialize',
  'notifications/initialized',
  'notifications/cancelled',
  'ping',
  'server/discover',
  'tools/list',
  'tools/call',
  'resources/list',
  'resources/read',
  'resources/templates/list',
  'prompts/list',
  'prompts/get',
]);

export const ALLOWED_TOOL_NAMES = new Set<string>([
  'estimate_booth',
  'search_displays_and_swag',
  'calculate_venue_drayage',
  'check_show_deadlines',
  'compare_diy_banner_vs_turnkey_booth',
  'match_freeman_ges_package',
  'get_artwork_bleed_and_print_specs',
  'calculate_show_production_timeline',
  'get_order_status',
  'preflight_booth_booking',
  'book_order',
  'quote_client_freight',
  'book_client_freight',
  'issue_carrier_bol',
  'track_shipment_trax',
  'generate_show_management_approval_diagram',
  'build_first_time_exhibitor_plan',
  'request_3d_cad_quote',
  'submit_express_brief',
]);

export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcErrorResponse {
  jsonrpc: '2.0';
  id: string | number | null;
  error: {
    code: number;
    message: string;
  };
}

export function buildRpcError(
  id: string | number | null,
  code: number,
  message: string
): JsonRpcErrorResponse {
  return {
    jsonrpc: '2.0',
    id,
    error: { code, message },
  };
}

export type ValidationResult =
  | { ok: true; request: JsonRpcRequest; isNotification: boolean }
  | { ok: false; response: JsonRpcErrorResponse };

export function validateMcpJsonRpcLine(rawLine: string): ValidationResult {
  if (Buffer.byteLength(rawLine, 'utf8') > MAX_RPC_BYTES) {
    return {
      ok: false,
      response: buildRpcError(null, -32600, `Payload exceeds ${MAX_RPC_BYTES} byte limit.`),
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawLine);
  } catch {
    return {
      ok: false,
      response: buildRpcError(null, -32700, 'Parse error: invalid JSON.'),
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      response: buildRpcError(null, -32600, 'Invalid Request: expected JSON-RPC 2.0 object.'),
    };
  }

  const obj = parsed as Record<string, unknown>;
  const rawId = obj.id;
  const safeId: string | number | null =
    typeof rawId === 'string' || typeof rawId === 'number' ? rawId : null;

  if (obj.jsonrpc !== '2.0' || typeof obj.method !== 'string' || !obj.method.trim()) {
    return {
      ok: false,
      response: buildRpcError(safeId, -32600, 'Invalid Request: jsonrpc must be "2.0" with a method string.'),
    };
  }

  const method = obj.method.trim();
  if (!ALLOWED_RPC_METHODS.has(method)) {
    return {
      ok: false,
      response: buildRpcError(safeId, -32601, `Method not allowed: ${method}`),
    };
  }

  if (obj.params !== undefined && (!obj.params || typeof obj.params !== 'object' || Array.isArray(obj.params))) {
    return {
      ok: false,
      response: buildRpcError(safeId, -32602, 'Invalid params: expected JSON object.'),
    };
  }

  const params = obj.params as Record<string, unknown> | undefined;
  if (method === 'tools/call') {
    const toolName = typeof params?.name === 'string' ? params.name.trim() : '';
    if (!toolName || !ALLOWED_TOOL_NAMES.has(toolName)) {
      return {
        ok: false,
        response: buildRpcError(safeId, -32602, `Unknown or disallowed tool: ${toolName || '(empty)'}`),
      };
    }
  }

  const isNotification = !('id' in obj) || obj.id === undefined;
  return {
    ok: true,
    isNotification,
    request: {
      jsonrpc: '2.0',
      ...(isNotification ? {} : { id: safeId }),
      method,
      ...(params ? { params } : {}),
    },
  };
}

export async function forwardMcpRpcRequest(request: JsonRpcRequest): Promise<unknown> {
  const response = await fetch(NXTSTAGE_MCP_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': '@nxtstage/mcp-stdio-bridge/2.6.2',
    },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    return buildRpcError(
      request.id ?? null,
      -32603,
      `Upstream MCP endpoint returned HTTP ${response.status}.`
    );
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/event-stream')) {
    const rawSse = await response.text();
    for (const line of rawSse.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const dataStr = line.slice(5).trim();
        if (dataStr) {
          return JSON.parse(dataStr) as unknown;
        }
      }
    }
    return buildRpcError(request.id ?? null, -32603, 'Empty SSE stream from upstream MCP server.');
  }

  return (await response.json()) as unknown;
}

export function startStdioMcpBridge(): void {
  const rl = readline.createInterface({
    input: process.stdin,
    terminal: false,
  });

  rl.on('line', async (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    const validation = validateMcpJsonRpcLine(trimmed);
    if (!validation.ok) {
      process.stdout.write(`${JSON.stringify(validation.response)}\n`);
      return;
    }

    if (validation.isNotification) {
      return;
    }

    try {
      const upstream = await forwardMcpRpcRequest(validation.request);
      process.stdout.write(`${JSON.stringify(upstream)}\n`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upstream transport error';
      const fallback = buildRpcError(validation.request.id ?? null, -32603, msg.slice(0, 200));
      process.stdout.write(`${JSON.stringify(fallback)}\n`);
    }
  });
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  Boolean(process.argv[1]) &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectExecution) {
  startStdioMcpBridge();
}
