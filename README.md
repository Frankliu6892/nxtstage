# NXT Stage — Trade Show Booth, Freight, Drayage & Event Swag MCP

[![M8ven Score](https://m8ven.ai/badge/mcp/frankliu6892-nxtstage-66uzch?v=a95997daf5d24a9ee084e1cd1bfa2b76)](https://m8ven.ai/mcp/frankliu6892-nxtstage-66uzch?s=readme)

Zero-auth Streamable HTTP Model Context Protocol (MCP) plugin and Gemini CLI extension for **NXT Stage** (`https://nxtstage.biz/api/mcp`).

Plan US trade show exhibitions end-to-end with live itemized pricing—covering turnkey modular inline and island booth rentals (or purchase-to-own), custom print displays, 9 sqm shell-scheme kits, promotional event swag, convention-center CWT drayage calculations, Freeman/GES package comparisons, artwork bleed specs, and live LTL freight quoting & Bill of Lading dispatch.

- **Endpoint:** `https://nxtstage.biz/api/mcp` (`Streamable HTTP`, TLS, zero API key required)
- **Official AI Directories:** [OpenAI ChatGPT & Codex App Directory](https://chatgpt.com/plugins/plugin_asdk_app_6b1ed33f70a08191b81eca134304f0c0) (`@NXT Stage`) · [Anthropic Claude Directory](https://claude.ai/directory/nxt-stage) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=biz.nxtstage)
- **Documentation & Live Explorer:** [https://nxtstage.biz/mcp](https://nxtstage.biz/mcp)
- **Open Benchmark Dataset:** Published on CERN Zenodo

---

## Install Agent Skills (`npx skills` / `skills.sh` — Claude Code, Cursor, Codex, Copilot, Windsurf, OpenCode)

Install all 3 standalone trade show & conference execution skills (`trade-show-planner`, `freeman-drayage-auditor`, and `conference-banners-and-swag`) into any coding or operations agent in one command:

```bash
npx skills add Frankliu6892/nxtstage
```

Or install a single targeted skill:

```bash
npx skills add Frankliu6892/nxtstage --skill trade-show-planner
npx skills add Frankliu6892/nxtstage --skill freeman-drayage-auditor
npx skills add Frankliu6892/nxtstage --skill conference-banners-and-swag
```

Every skill works both with the native `nxtstage` MCP server **and** via zero-auth HTTP fallback against `https://nxtstage.biz/api/mcp` when MCP is not pre-configured.

---

## Install in Google Antigravity

### From GitHub (Immediate)
```bash
agy plugin install https://github.com/Frankliu6892/nxtstage
```

### From Antigravity Marketplace (Partner Catalog)
```bash
agy plugin install nxtstage@antigravity-plugins-partners
```

Once installed, invoke `/trade-show-planner` in chat or ask naturally about any US trade show, convention center, booth footprint, drayage estimate, or custom display order.

---

## Install in Gemini CLI

```bash
gemini extensions install https://github.com/Frankliu6892/nxtstage
```

Or register the remote Streamable HTTP MCP server directly:

```bash
gemini mcp add --transport http nxtstage https://nxtstage.biz/api/mcp
```

---

## Run via Node.js Stdio Bridge (Claude Desktop, Cursor, Windsurf)

This repository also includes a zero-dependency TypeScript stdio-to-Streamable-HTTPS bridge (`src/index.ts` → `dist/index.js`) strictly pinned to `https://nxtstage.biz/api/mcp` with zero local filesystem, shell, or environment secret access:

```json
{
  "mcpServers": {
    "nxtstage": {
      "command": "node",
      "args": ["/path/to/nxtstage/dist/index.js"]
    }
  }
}
```

---

## Connect in Gemini Enterprise & Google ADK

### Gemini Enterprise (Google Cloud Console)
1. Open **Google Cloud Console → Gemini Enterprise → Data stores → Create data store**.
2. Choose **Custom MCP Server** and enter `https://nxtstage.biz/api/mcp`.

### Google Agent Development Kit (ADK) / Vertex AI Agent Engine
```python
from google.adk.tools.mcp_tool.mcp_toolset import MCPToolset, StreamableHTTPConnectionParams

nxtstage_tools = MCPToolset(
    connection_params=StreamableHTTPConnectionParams(
        url="https://nxtstage.biz/api/mcp"
    )
)
```

---

## Included MCP Tools

| Category | Tools |
| :--- | :--- |
| **Booth Rentals & Comparisons** | `estimate_booth`, `match_freeman_ges_package`, `compare_diy_banner_vs_turnkey_booth`, `generate_show_management_approval_diagram` |
| **Custom Print Displays & Swag** | `search_displays_and_swag`, `get_artwork_bleed_and_print_specs` |
| **Drayage, Deadlines & LTL Freight** | `calculate_venue_drayage`, `check_show_deadlines`, `calculate_show_production_timeline`, `quote_client_freight`, `book_client_freight`, `issue_carrier_bol`, `track_shipment_trax` |
| **Planning, Custom CAD & Orders** | `build_first_time_exhibitor_plan`, `request_3d_cad_quote`, `submit_express_brief`, `preflight_booth_booking`, `book_order`, `get_order_status` |

---

## Example Prompts

- *"Compare 10x20 turnkey trade show booth rentals for CES Las Vegas and include a 55-inch 4K TV and vinyl flooring."*
- *"Calculate convention-center CWT drayage at McCormick Place Chicago vs. LVCC Las Vegas for an 850 lb crated booth."*
- *"Price a 10ft backlit SEG display wall, fitted table cover, podium hard-case wrap, and branded event totes with multi-item bundle savings."*
- *"Build a first-time exhibitor timeline and artwork deadline checklist for Natural Products Expo West in Anaheim."*

---

## License

MIT © [NXT Stage LLC](https://nxtstage.biz)
