import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALLOWED_TOOL_NAMES,
  MAX_RPC_BYTES,
  NXTSTAGE_MCP_ENDPOINT,
  validateMcpJsonRpcLine,
} from '../dist/index.js';

test('pins HTTPS endpoint strictly to nxtstage.biz/api/mcp', () => {
  assert.equal(NXTSTAGE_MCP_ENDPOINT, 'https://nxtstage.biz/api/mcp');
  assert.equal(ALLOWED_TOOL_NAMES.size, 19);
});

test('accepts valid initialize and tools/call requests', () => {
  const initRes = validateMcpJsonRpcLine(
    JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2025-06-18',
        capabilities: {},
        clientInfo: { name: 'unit-test', version: '1.0.0' },
      },
    })
  );
  assert.equal(initRes.ok, true);

  const callRes = validateMcpJsonRpcLine(
    JSON.stringify({
      jsonrpc: '2.0',
      id: 'req-2',
      method: 'tools/call',
      params: {
        name: 'estimate_booth',
        arguments: { footprint: '10x20', show: 'ces-las-vegas' },
      },
    })
  );
  assert.equal(callRes.ok, true);
});

test('rejects invalid JSON, disallowed methods, unknown tools, and oversized payloads', () => {
  const badJson = validateMcpJsonRpcLine('{not-valid');
  assert.equal(badJson.ok, false);
  if (!badJson.ok) assert.equal(badJson.response.error.code, -32700);

  const badMethod = validateMcpJsonRpcLine(
    JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'system/exec' })
  );
  assert.equal(badMethod.ok, false);
  if (!badMethod.ok) assert.equal(badMethod.response.error.code, -32601);

  const badTool = validateMcpJsonRpcLine(
    JSON.stringify({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: { name: 'arbitrary_shell_tool', arguments: {} },
    })
  );
  assert.equal(badTool.ok, false);
  if (!badTool.ok) assert.equal(badTool.response.error.code, -32602);

  const oversized = validateMcpJsonRpcLine('x'.repeat(MAX_RPC_BYTES + 10));
  assert.equal(oversized.ok, false);
  if (!oversized.ok) assert.equal(oversized.response.error.code, -32600);
});
