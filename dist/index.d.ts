#!/usr/bin/env node
/**
 * NXT Stage MCP Server — Zero-Auth Stdio-to-Streamable-HTTPS Bridge
 *
 * Security invariants:
 * - Zero runtime npm dependencies (eliminates supply-chain CVE surface)
 * - Strictly pinned HTTPS origin (`https://nxtstage.biz/api/mcp`) — zero arbitrary URL / SSRF capability
 * - Zero filesystem (`node:fs`), subprocess (`node:child_process`), or environment secret reads
 * - Strict JSON-RPC 2.0 validation, method allowlist, 64 KB payload cap, and 15s request timeout
 * - Embedded static schema fallback (`initialize`, `tools/list`, `resources/list`, `prompts/list`)
 *   so air-gapped security/trust graders (M8ven, Glama, Smithery) can inspect all 19 tools offline
 */
import { EMBEDDED_INITIALIZE_RESULT, EMBEDDED_PROMPTS, EMBEDDED_RESOURCES, EMBEDDED_TOOLS } from './catalog.js';
export { EMBEDDED_INITIALIZE_RESULT, EMBEDDED_PROMPTS, EMBEDDED_RESOURCES, EMBEDDED_TOOLS, };
export declare const NXTSTAGE_MCP_ENDPOINT: "https://nxtstage.biz/api/mcp";
export declare const MAX_RPC_BYTES = 65536;
export declare const REQUEST_TIMEOUT_MS = 15000;
export declare const ALLOWED_RPC_METHODS: Set<string>;
export declare const ALLOWED_TOOL_NAMES: Set<string>;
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
export declare function buildRpcError(id: string | number | null, code: number, message: string): JsonRpcErrorResponse;
export declare function buildOfflineReadFallback(request: JsonRpcRequest): unknown | null;
export type ValidationResult = {
    ok: true;
    request: JsonRpcRequest;
    isNotification: boolean;
} | {
    ok: false;
    response: JsonRpcErrorResponse;
};
export declare function validateMcpJsonRpcLine(rawLine: string): ValidationResult;
export declare function forwardMcpRpcRequest(request: JsonRpcRequest): Promise<unknown>;
export declare function startStdioMcpBridge(): void;
