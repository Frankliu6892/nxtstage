# Security Policy

## Security Architecture

`@nxtstage/mcp` is a zero-auth, least-privilege Model Context Protocol (MCP) client bridge and plugin manifest for **NXT Stage LLC** (`https://nxtstage.biz/api/mcp`):

- **Zero Runtime Dependencies:** Uses only Node.js (`>=20`) built-in standard library modules (`node:readline`, `node:url`, global `fetch`), eliminating third-party npm runtime CVE exposure.
- **Pinned TLS Origin (Zero SSRF):** Network traffic is strictly hardcoded to `https://nxtstage.biz/api/mcp` with a 15-second `AbortSignal.timeout`. No user or tool input can redirect outbound requests to another host.
- **Zero Local System Access:** Does not import `node:fs`, `node:child_process`, or read environment variables/secrets.
- **Strict JSON-RPC & Tool Allowlist:** Enforces a 64 KB payload ceiling, validates JSON-RPC 2.0 envelopes, and restricts `tools/call` strictly to the 19 documented NXT Stage trade show tools.
- **2-Step Human Booking Gate:** All 14 read-only pricing, drayage, freight, and compliance tools require zero PII. Order booking (`book_order`) enforces a cryptographic preflight confirmation token (`preflight_booth_booking`) and explicit buyer approval.

## Reporting a Vulnerability

Please report security findings privately to **hello@nxtstage.biz**. We acknowledge reports within 24 hours and deploy verified fixes within 72 hours.
