---
name: trade-show-planner
description: >-
  Plan US trade show exhibitions, turnkey booth rentals or purchase-to-own
  hardware, custom print displays, 9 sqm shell-scheme kits, promotional event
  swag, convention-center CWT drayage, Freeman/GES package comparisons,
  show-management compliance diagrams, and live LTL freight BOLs using the NXT
  Stage MCP server. Use whenever the user asks about trade shows, event booths,
  convention centers, drayage, exhibit logistics, or event swag.
---

# NXT Stage Trade Show & Event Execution Workflow

Use the bundled `nxtstage_server` MCP tools (`https://nxtstage.biz/api/mcp`) to produce grounded, itemized trade show budgets, logistics plans, compliance diagrams, and live freight quotes without requiring API keys or sign-in.

## Tool Routing Guide

1. **Turnkey Booth Rentals & Purchase-to-Own (`10x10` to `20x30`):**
   - Call `estimate_booth` with the target `show` (or `city`), `footprint`, `mode` (`"rental"` or `"purchase"`), and optional `addons` (4K TVs, touchscreens, carpet/vinyl flooring, counters, furniture, retail shelving).
   - Call `match_freeman_ges_package` when comparing against official Freeman or GES contractor rental packages.
   - Call `compare_diy_banner_vs_turnkey_booth` when a team is weighing DIY portable displays against turnkey I&D labor + freight.
   - Call `generate_show_management_approval_diagram` when the exhibitor needs a dimension-annotated booth layout + NFPA-701 / EAC submission packet.

2. **Custom Print Displays, 9 sqm Shell-Scheme Kits & Branded Event Swag:**
   - Call `search_displays_and_swag` to search and price backlit SEG walls, 9 sqm shell-scheme graphic kits, podium counter wraps, retractable banners, table covers, floor decals, rigid signs, outdoor tents, and custom promotional swag/apparel (automatically calculates multi-item bundle savings).
   - Call `get_artwork_bleed_and_print_specs` for prepress bleed, DPI, CMYK/Pantone, and safe-zone templates.

3. **Convention-Center CWT Drayage, Deadlines & Live LTL Freight:**
   - Call `calculate_venue_drayage` to compute hundredweight (`CWT`) material-handling charges, Crated vs. Special Handling penalties, and Advance Warehouse vs. Direct-to-Show windows.
   - Call `check_show_deadlines` and `calculate_show_production_timeline` to back-calculate artwork cutoffs, fabrication windows, and carrier dispatch dates.
   - Call `quote_client_freight` for live US LTL freight rates, `book_client_freight` + `issue_carrier_bol` for carrier dispatch and Bill of Lading generation, and `track_shipment_trax` / `get_order_status` for live tracking.

4. **First-Time Exhibitor Plans, Custom 3D CAD & Booking:**
   - Call `build_first_time_exhibitor_plan` for an end-to-end checklist + itemized show budget.
   - Call `request_3d_cad_quote` or `submit_express_brief` when the exhibitor has custom architecture or bespoke brand requirements.
   - Call `preflight_booth_booking` before `book_order`, and always confirm billing/contact details with the user prior to calling any booking or brief-submission tool.

## Response Guidelines

- Present clear itemized totals separating **payable to NXT Stage** (booth hardware, graphics, round-trip freight, union setup/teardown labor) from **venue/organizer pass-through costs** (raw floor space, convention-center CWT drayage, electrical drops).
- Always include the returned clickable configure, CFO approval sheet, or tracking URLs from tool responses so the user can review or share them directly.
