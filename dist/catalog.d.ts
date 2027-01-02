/**
 * Embedded MCP Server Surface Snapshot for Offline / Sandboxed Inspection & Fast Discovery
 * Synced directly from https://nxtstage.biz/api/mcp (19 tools, 8 resources, 4 prompts).
 * Zero runtime I/O, filesystem, or network side effects.
 */
export declare const EMBEDDED_INITIALIZE_RESULT: {
    readonly protocolVersion: "2025-06-18";
    readonly capabilities: {
        readonly tools: {
            readonly listChanged: false;
        };
        readonly resources: {
            readonly subscribe: false;
            readonly listChanged: false;
        };
        readonly prompts: {
            readonly listChanged: false;
        };
        readonly extensions: {
            readonly "io.modelcontextprotocol/ui": {
                readonly mimeTypes: readonly ["text/html;profile=mcp-app"];
            };
        };
    };
    readonly serverInfo: {
        readonly name: "nxtstage-mcp";
        readonly title: "NXT Stage — AI Trade Show Booth Planner, Event Booth Rental, Custom Exhibits & CWT Drayage";
        readonly version: "2.6.4";
        readonly websiteUrl: "https://nxtstage.biz/mcp";
        readonly icons: readonly [{
            readonly src: "https://nxtstage.biz/images/nxtstage-icon.svg";
            readonly mimeType: "image/svg+xml";
        }];
    };
    readonly instructions: "Read-only tools (estimate_booth, preflight_booth_booking, quote_client_freight, track_shipment_trax, generate_show_management_approval_diagram, build_first_time_exhibitor_plan, search_displays_and_swag, calculate_venue_drayage, check_show_deadlines, compare_diy_banner_vs_turnkey_booth, match_freeman_ges_package, get_artwork_bleed_and_print_specs, calculate_show_production_timeline, get_order_status) require zero user credentials and can be called immediately. Before calling book_order, always call preflight_booth_booking first, show the human buyer the exact itemized total, collect their real non-placeholder contactEmail + 10-digit US contactPhone, and pass bookingConfirmationToken + buyerConfirmedBooking: true.";
};
export declare const EMBEDDED_TOOLS: readonly [{
    readonly name: "estimate_booth";
    readonly title: "Estimate Turnkey Booth Rental or Purchase Cost";
    readonly description: "Calculate itemized NXT Stage trade show booth rental or 2.0x purchase-to-own pricing across modular inline, linear, and island booth models (including arched retail shelving booths), plus 4K TVs/touchscreens/furniture add-ons, round-trip freight from Oro Grande CA, union EAC setup/teardown labor, billable CWT weight, and 1-click /quote and /plan CFO links.";
    readonly annotations: {
        readonly title: "Estimate Turnkey Booth Rental or Purchase Cost";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly show: {
                readonly type: "string";
                readonly description: "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west, rsna-radiology-chicago, npe-plastics-show-orlando)";
            };
            readonly footprint: {
                readonly type: "string";
                readonly enum: readonly ["10x10", "10x20", "10x30", "20x20", "20x30"];
                readonly description: "Optional booth footprint filter";
            };
            readonly booth: {
                readonly type: "string";
                readonly description: "Optional exact booth slug (e.g. the-nxt-boutique-10x10, the-nxt-boutique-10x20, the-nxt-pro-10x20, the-nxt-pavilion-20x30)";
            };
            readonly city: {
                readonly type: "string";
                readonly description: "Optional US convention city or venue if show is omitted (e.g. Las Vegas, Anaheim, Chicago, Orlando, San Francisco)";
            };
            readonly mode: {
                readonly type: "string";
                readonly enum: readonly ["rental", "purchase"];
                readonly description: "Optional acquisition mode: \"rental\" (default) or \"purchase\" (2.0x purchase-to-own)";
            };
            readonly addons: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional add-on IDs (e.g. tv-43, tv-55, tv-65, tv-floor-stand, touchscreen-55, tablet-floor-stand, power-surge-kit, flooring-carpet, flooring-vinyl, furniture-barstools, furniture-cafe-set, furniture-lounge-sofa-set, extra-locking-counter, retail-shelving-bay, literature-floor-rack, shell-scheme-install, graphic-layout-setup, show-manual-concierge)";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly rfq_email: {
                readonly type: "string";
            };
            readonly markdown_summary: {
                readonly type: "string";
            };
            readonly available_addons: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
            readonly matched_show: {
                readonly type: "object";
            };
            readonly estimates: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly booth_slug: {
                            readonly type: "string";
                        };
                        readonly booth_name: {
                            readonly type: "string";
                        };
                        readonly footprint: {
                            readonly type: "string";
                        };
                        readonly image_url: {
                            readonly type: "string";
                        };
                        readonly product_url: {
                            readonly type: "string";
                        };
                        readonly turnkey_payable_to_nxt_stage_usd: {
                            readonly type: "number";
                        };
                        readonly crated_weight_lbs: {
                            readonly type: "number";
                        };
                        readonly billable_cwt: {
                            readonly type: "number";
                        };
                        readonly configure_url: {
                            readonly type: "string";
                        };
                        readonly cfo_sheet_url: {
                            readonly type: "string";
                        };
                        readonly approval_diagram_url: {
                            readonly type: "string";
                        };
                    };
                };
            };
        };
        readonly required: readonly ["rfq_email", "estimates"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "search_displays_and_swag";
    readonly title: "Search & Price Custom Displays, 9 sqm Shell-Scheme Kits & Event Swag";
    readonly description: "Search and price buy-and-keep trade show display, signage, and branded swag lines—including 9 sqm (95x234 cm) shell-scheme wall kits, counter wraps, LED backlit SEG walls, over-the-table clamp banner headers, anti-slip floor decals, rigid Foamboard/Gatorboard signs, retractable banners, table covers, tents, flags, and custom staff apparel/giveaways. Calculates exact 15% multi-item bundle discounts when 2+ items are selected.";
    readonly annotations: {
        readonly title: "Search & Price Custom Displays, Shell-Scheme Kits & Event Swag";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly query: {
                readonly type: "string";
                readonly description: "Keyword search (e.g. \"shell scheme\", \"gatorboard\", \"floor decal\", \"table header\", \"backlit SEG\", \"retractable\", \"tote\", \"tumbler\", \"polo\")";
            };
            readonly category: {
                readonly type: "string";
                readonly enum: readonly ["seg", "print", "table", "hardware", "lighting", "outdoor", "swag"];
                readonly description: "Optional category filter";
            };
            readonly supplyIds: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional exact supply IDs (or \"id::variantId\" tokens, e.g. [\"9sqm-shell-scheme-graphic-kit::seg-fabric-3wall\", \"shell-scheme-counter-wrap\"]) to compute exact 15% bundle pricing and total shipping weight";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly total_catalog_items: {
                readonly type: "number";
            };
            readonly matched_count: {
                readonly type: "number";
            };
            readonly bundle_discount_policy: {
                readonly type: "string";
            };
            readonly markdown_summary: {
                readonly type: "string";
            };
            readonly bundle_calculation: {
                readonly type: "object";
            };
            readonly items: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly id: {
                            readonly type: "string";
                        };
                        readonly name: {
                            readonly type: "string";
                        };
                        readonly starting_price_usd: {
                            readonly type: "number";
                        };
                        readonly bundled_15pct_off_from_usd: {
                            readonly type: "number";
                        };
                        readonly shipping_weight_lbs: {
                            readonly type: "number";
                        };
                        readonly image_url: {
                            readonly type: "string";
                        };
                        readonly product_url: {
                            readonly type: "string";
                        };
                    };
                };
            };
        };
        readonly required: readonly ["total_catalog_items", "matched_count", "items"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "calculate_venue_drayage";
    readonly title: "Calculate Convention Center CWT Drayage & Union Setup Rules";
    readonly description: "Calculate estimated Freeman/GES CWT material handling (drayage) fees (enforcing 200 lb / 2-CWT minimums), standard 500W electrical outlet costs, union labor strictness, exhibitor DIY hand-carry setup rules, and marshaling yard requirements across major US convention centers—plus lightweight 47-lb SIP panel drayage savings vs. heavy carpenter wood booths.";
    readonly annotations: {
        readonly title: "Calculate Convention Center CWT Drayage & Union Rules";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly venueOrCity: {
                readonly type: "string";
                readonly description: "Convention center slug, name, show name, or city (e.g. \"LVCC\", \"Las Vegas\", \"McCormick Place\", \"Anaheim\", \"Moscone\", \"OCCC Orlando\", \"Javits\")";
            };
            readonly weightLbs: {
                readonly type: "number";
                readonly description: "Total shipment weight in pounds (defaults to 510 lbs for a 10x10 SIP crate if omitted)";
            };
            readonly boothSlug: {
                readonly type: "string";
                readonly description: "Optional NXT Stage booth slug to auto-populate exact crated weight and compare vs. legacy wood crates";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly shipment_weight_lbs: {
                readonly type: "number";
            };
            readonly billable_cwt_100lb_units: {
                readonly type: "number";
            };
            readonly minimum_cwt_rule: {
                readonly type: "string";
            };
            readonly legacy_wood_booth_comparison_weight_lbs: {
                readonly type: "number";
            };
            readonly drayage_calculator_url: {
                readonly type: "string";
            };
            readonly venues: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["shipment_weight_lbs", "billable_cwt_100lb_units", "venues"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "check_show_deadlines";
    readonly title: "Check US Trade Show Dates, EAC Cutoffs & NFPA-701 Compliance";
    readonly description: "Search verified upcoming US trade shows by name, city, or industry and return official show dates, target move-in date, Freeman/GES Advance Warehouse window, 30-day EAC/COI cutoff date, CWT drayage rate, NFPA-701 certification status, and out-of-scope venue utility boundaries.";
    readonly annotations: {
        readonly title: "Check US Trade Show Dates, EAC Cutoffs & Compliance";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["query"];
        readonly properties: {
            readonly query: {
                readonly type: "string";
                readonly description: "Trade show name, slug, city, or industry keyword (e.g. \"CES\", \"Expo West\", \"Chicago medical\", \"plastics Orlando\")";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly query: {
                readonly type: "string";
            };
            readonly total_catalog_shows: {
                readonly type: "number";
            };
            readonly matched_count: {
                readonly type: "number";
            };
            readonly compliance_summary: {
                readonly type: "object";
            };
            readonly shows: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["query", "total_catalog_shows", "matched_count", "shows"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "compare_diy_banner_vs_turnkey_booth";
    readonly title: "Multi-Show Booth Architecture & Total Cost of Ownership (TCO) Calculator";
    readonly description: "Calculate itemized 3-tier multi-show CFO Total Cost of Ownership (TCO) across 1 to 12 US trade shows per year for: (1) portable fabric backdrop kits, (2) 2.25\" painted SIP and arched-shelving turnkey event booth rentals with union EAC setup and mounted 4K TVs, and (3) 2.0x modular SIP purchase-to-own exhibits.";
    readonly annotations: {
        readonly title: "Calculate Multi-Show Booth Rental vs. Purchase TCO";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly footprint: {
                readonly type: "string";
                readonly enum: readonly ["10x10", "10x20", "20x20", "20x30"];
                readonly description: "Target booth footprint (default \"10x20\")";
            };
            readonly showsPerYear: {
                readonly type: "number";
                readonly description: "Number of US trade shows per year (1–12, default 3) to compute break-even show # and cumulative TCO";
            };
            readonly showOrCity: {
                readonly type: "string";
                readonly description: "Optional target show slug, show name, or convention city (e.g. \"ces-las-vegas\", \"natural-products-expo-west\", \"Chicago\")";
            };
            readonly exhibitorType: {
                readonly type: "string";
                readonly enum: readonly ["enterprise-b2b", "retail-cpg-shelving", "overseas-fly-in", "startup-budget"];
                readonly description: "Optional exhibitor profile to check physical wall load, TV mounting, shelving, and union DIY eligibility";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly headline: {
                readonly type: "string";
            };
            readonly footprint: {
                readonly type: "string";
            };
            readonly shows_evaluated: {
                readonly type: "number";
            };
            readonly recommendation_summary: {
                readonly type: "string";
            };
            readonly tiers: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["headline", "footprint", "shows_evaluated", "tiers"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "match_freeman_ges_package";
    readonly title: "Map Show-Manual Booth Package or Display Spec to Modular Configuration";
    readonly description: "Map standard show-manual booth rental specifications, 9 sqm international shell-scheme booths, or portable banner and backlit SEG display dimensions to matching NXT Stage modular SIP turnkey event booth rentals and buy-and-keep display or shell-scheme kits with itemized line-item pricing.";
    readonly annotations: {
        readonly title: "Map Show-Manual Booth or Display Spec to Modular Configuration";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["competitorOrPackage"];
        readonly properties: {
            readonly competitorOrPackage: {
                readonly type: "string";
                readonly description: "Booth package or display specification (e.g. \"10x20 show-manual turnkey rental\", \"10x10 inline package\", \"9 sqm CES shell scheme\", \"10ft backlit SEG popup\", \"20x20 island exhibit spec\")";
            };
            readonly footprint: {
                readonly type: "string";
                readonly enum: readonly ["10x10", "10x20", "10x30", "20x20", "20x30"];
                readonly description: "Optional booth size filter";
            };
            readonly showOrCity: {
                readonly type: "string";
                readonly description: "Optional trade show or city for exact freight, EAC labor, and CWT drayage savings";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly headline: {
                readonly type: "string";
            };
            readonly shows_evaluated: {
                readonly type: "number";
            };
            readonly recommendation_summary: {
                readonly type: "string";
            };
            readonly tiers: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
            readonly matched_turnkey_booth: {
                readonly type: "object";
            };
            readonly matched_buy_and_keep_displays: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["headline", "tiers"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "get_artwork_bleed_and_print_specs";
    readonly title: "Get Prepress Artwork Dimensions, Bleed, Safe Zone, DPI & CMYK Specs";
    readonly description: "Return exact prepress print canvas specifications—finished trim size, perimeter bleed allowance, interior text/logo safe zone, target DPI at 100% scale, CMYK Coated GRACoL 2006 color profile, accepted PDF/X-4 vector formats, and NFPA-701 flame-certification details—for any NXT Stage booth, 9 sqm shell-scheme kit (95x234 cm), backlit SEG wall, over-table banner header, anti-slip floor decal, Gatorboard sign, or branded swag SKU.";
    readonly annotations: {
        readonly title: "Get Prepress Artwork Bleed, Safe Zone & DPI Specs";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly skuOrQuery: {
                readonly type: "string";
                readonly description: "Booth slug, supply ID, or product keyword (e.g. \"9sqm-shell-scheme-graphic-kit\", \"the-nxt-boutique-10x10\", \"over-table-banner-arch\", \"floor decal\", \"gatorboard\", \"10ft backlit\", \"retractable\")";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly matched_count: {
                readonly type: "number";
            };
            readonly color_profile: {
                readonly type: "string";
            };
            readonly accepted_formats: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly specs: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["matched_count", "specs"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "calculate_show_production_timeline";
    readonly title: "Calculate Backward Show Production, EAC COI, Print & 5-Day SoCal/Vegas Rush Schedule";
    readonly description: "Compute exact backward calendar dates and current ordering window status across US trade shows (or any YYYY-MM-DD move-in date): 72-hour 3D CAD proof delivery, T-30 Freeman/GES EAC & $2M/$5M COI insurance cutoff, T-21 custom SIP fabrication lock, T-14 nationwide print & $0-drayage crate consolidation cutoff, and NXT Stage's exclusive T-5 business-day SoCal/Las Vegas direct sprinter-van rush window.";
    readonly annotations: {
        readonly title: "Calculate Show Production, EAC & 5-Day Rush Schedule";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["showOrMoveInDate"];
        readonly properties: {
            readonly showOrMoveInDate: {
                readonly type: "string";
                readonly description: "Trade show slug/name (e.g. \"ces-las-vegas\", \"Expo West\") or target move-in date (YYYY-MM-DD)";
            };
            readonly scope: {
                readonly type: "string";
                readonly enum: readonly ["turnkey-sip-booth", "9sqm-shell-scheme", "portable-seg-and-print", "custom-island-millwork"];
                readonly description: "Project scope (default \"turnkey-sip-booth\")";
            };
        };
    };
    readonly outputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly show_name: {
                readonly type: "string";
            };
            readonly target_move_in_date: {
                readonly type: "string";
            };
            readonly days_until_move_in: {
                readonly type: "number";
            };
            readonly window_status: {
                readonly type: "string";
            };
            readonly socal_vegas_direct_van_eligible: {
                readonly type: "boolean";
            };
            readonly quote_url: {
                readonly type: "string";
            };
            readonly milestones: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                };
            };
        };
        readonly required: readonly ["show_name", "target_move_in_date", "window_status", "milestones"];
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "get_order_status";
    readonly title: "Check Booked Order Payment, Crate Weight & Freight Tracking";
    readonly description: "Check live payment status, crate dimensions (96\"x48\"x42\"), billable CWT weight, NFPA-701 certification, carrier freight tracking, and Proforma Invoice URL for an existing NXT-XXXXXX booking (requires matching contactEmail).";
    readonly annotations: {
        readonly title: "Check Booked Order Status & Proforma Invoice";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["referenceCode", "contactEmail"];
        readonly properties: {
            readonly referenceCode: {
                readonly type: "string";
                readonly description: "Order reference code (e.g. NXT-849201)";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Contact email used when booking";
            };
        };
    };
}, {
    readonly name: "preflight_booth_booking";
    readonly title: "Preflight 9-Gate Booth Booking & Lock 30-Min Confirmation Token";
    readonly description: "Run all 9 fail-closed autonomous booking gates in read-only dry-run mode (verifying SKU validity, US-only destination, production/transit lead-time floor, show-week fleet capacity, venue ceiling height, and union EAC rules) and return the exact itemized authoritative_total_usd plus a 30-minute HMAC booking_confirmation_token required by book_order.";
    readonly annotations: {
        readonly title: "Preflight 9-Gate Booth Booking ($0 Dry-Run)";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly show: {
                readonly type: "string";
                readonly description: "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west)";
            };
            readonly venueName: {
                readonly type: "string";
                readonly description: "US convention center / city if show is omitted";
            };
            readonly targetMoveIn: {
                readonly type: "string";
                readonly description: "Target move-in date (YYYY-MM-DD)";
            };
            readonly boothSlug: {
                readonly type: "string";
                readonly description: "Booth package slug (e.g. the-nxt-pro-10x20) or \"none\" for display-only";
            };
            readonly acquisitionMode: {
                readonly type: "string";
                readonly enum: readonly ["rental", "purchase"];
                readonly description: "\"rental\" (default) or \"purchase\"";
            };
            readonly shellScheme9sqm: {
                readonly type: "boolean";
                readonly description: "Include 9 sqm 3-wall shell-scheme graphic kit";
            };
            readonly supplyIds: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional display/swag SKU IDs";
            };
            readonly addons: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional add-on IDs (including graphic-layout-setup and show-manual-concierge)";
            };
            readonly includeShipping: {
                readonly type: "boolean";
                readonly description: "Include round-trip shipping (default true)";
            };
            readonly includeIdLabor: {
                readonly type: "boolean";
                readonly description: "Include EAC setup/teardown crew on crated SIP rentals (default true)";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Optional buyer email to pre-verify anti-placeholder gate";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Optional company name";
            };
            readonly contactPhone: {
                readonly type: "string";
                readonly description: "Optional 10-digit US phone";
            };
        };
    };
}, {
    readonly name: "book_order";
    readonly title: "Book Deterministic Booth, Shell-Scheme Kit or Display Order (9-Gate Protected)";
    readonly description: "Autonomously book a deterministic NXT Stage booth rental/purchase, 9 sqm shell-scheme graphic kit, TV/flooring/furniture/concierge add-ons, or custom display/swag order after running preflight_booth_booking and obtaining explicit buyer approval. Enforces all 9 fail-closed validation gates (real non-placeholder contactEmail + 10-digit US contactPhone, bookingConfirmationToken or exact expectedTotalUsd + buyerConfirmedBooking: true, lead-time floor, fleet capacity, ceiling/Gatorboard spec, and union EAC rules) and returns a 72-hour reserved NXT-XXXXXX order with Stripe Checkout URL and Commercial Proforma Invoice URL.";
    readonly annotations: {
        readonly title: "Book Booth or Display Order (Creates Live Invoice & Stripe Link)";
        readonly readOnlyHint: false;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: true;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["contactEmail", "companyName", "contactPhone", "buyerConfirmedBooking"];
        readonly properties: {
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Real buyer email address (placeholder domains blocked)";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Real exhibiting company or brand name";
            };
            readonly contactName: {
                readonly type: "string";
                readonly description: "Exhibitor contact full name";
            };
            readonly contactPhone: {
                readonly type: "string";
                readonly description: "10-digit US phone number for carrier dock & show check-in";
            };
            readonly show: {
                readonly type: "string";
                readonly description: "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west)";
            };
            readonly venueName: {
                readonly type: "string";
                readonly description: "Convention center / city if show is omitted";
            };
            readonly targetMoveIn: {
                readonly type: "string";
                readonly description: "Future target move-in date (YYYY-MM-DD)";
            };
            readonly boothNumber: {
                readonly type: "string";
                readonly description: "Assigned booth number or \"TBD\"";
            };
            readonly boothSlug: {
                readonly type: "string";
                readonly description: "Booth package slug (e.g. the-nxt-boutique-10x10, the-nxt-pro-10x20, the-nxt-pavilion-20x30) or \"none\" for shell-scheme / display-only orders";
            };
            readonly acquisitionMode: {
                readonly type: "string";
                readonly enum: readonly ["rental", "purchase"];
                readonly description: "\"rental\" (default) or \"purchase\" (2.0x purchase-to-own)";
            };
            readonly shellScheme9sqm: {
                readonly type: "boolean";
                readonly description: "Set true to include the 9 sqm (3m x 3m) 3-Wall Shell-Scheme Graphic Kit ($695 Fabric / $890 Gatorboard)";
            };
            readonly supplyIds: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional standalone display/shell-scheme/swag IDs (e.g. [\"9sqm-shell-scheme-graphic-kit\", \"shell-scheme-counter-wrap\"])";
            };
            readonly addons: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional add-on IDs (e.g. [\"tv-55\", \"flooring-carpet\", \"graphic-layout-setup\", \"show-manual-concierge\", \"shell-scheme-install\"])";
            };
            readonly includeShipping: {
                readonly type: "boolean";
                readonly description: "Include round-trip shipping (default true)";
            };
            readonly includeIdLabor: {
                readonly type: "boolean";
                readonly description: "Include EAC setup & teardown crew on SIP booths (default true)";
            };
            readonly bookingConfirmationToken: {
                readonly type: "string";
                readonly description: "30-minute HMAC confirmation token returned by preflight_booth_booking";
            };
            readonly expectedTotalUsd: {
                readonly type: "number";
                readonly description: "Exact buyer-approved USD total (alternative to bookingConfirmationToken)";
            };
            readonly buyerConfirmedBooking: {
                readonly type: "boolean";
                readonly description: "Must be true only after the human buyer explicitly confirms the itemized total";
            };
            readonly lateEacAcknowledged: {
                readonly type: "boolean";
                readonly description: "Set true when move-in is <30 days away and exhibitor confirmed EAC portal availability";
            };
            readonly notes: {
                readonly type: "string";
                readonly description: "Optional order or artwork notes";
            };
        };
    };
}, {
    readonly name: "quote_client_freight";
    readonly title: "Estimate Client Trade Show LTL Freight Rate (Auto NMFC Density Class)";
    readonly description: "Calculate read-only LTL pallet or crate shipping rate estimates for a client shipment between any 5-digit US ZIP code and any US trade show or convention center (outbound-to-show, return-from-show, or round-trip). Computes density (PCF) to determine minimum NMFC freight class, checks non-hazmat dry-freight eligibility, and returns a read-only FRT-XXXXXXXX rate reference.";
    readonly annotations: {
        readonly title: "Estimate Client Trade Show LTL Freight Rate";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["originZip"];
        readonly properties: {
            readonly originZip: {
                readonly type: "string";
                readonly description: "Client 5-digit US origin/return ZIP code (e.g. \"78701\")";
            };
            readonly show: {
                readonly type: "string";
                readonly description: "Target US trade show slug or name (e.g. \"ces-las-vegas\")";
            };
            readonly venueName: {
                readonly type: "string";
                readonly description: "Optional US convention center name if show is omitted";
            };
            readonly direction: {
                readonly type: "string";
                readonly enum: readonly ["round-trip", "outbound-to-show", "return-from-show"];
                readonly description: "Freight direction (default \"round-trip\")";
            };
            readonly deliveryTarget: {
                readonly type: "string";
                readonly enum: readonly ["advance-warehouse", "marshaling-yard"];
                readonly description: "\"advance-warehouse\" (recommended) or \"marshaling-yard\" (direct to show site)";
            };
            readonly unitTypeCode: {
                readonly type: "string";
                readonly enum: readonly ["PLT", "CRATE", "BOX"];
                readonly description: "Handling unit type (default \"PLT\")";
            };
            readonly quantity: {
                readonly type: "number";
                readonly description: "Number of pallets/crates (1–6)";
            };
            readonly lengthIn: {
                readonly type: "number";
                readonly description: "Unit length in inches (max 120)";
            };
            readonly widthIn: {
                readonly type: "number";
                readonly description: "Unit width in inches (max 96)";
            };
            readonly heightIn: {
                readonly type: "number";
                readonly description: "Unit height in inches (max 96)";
            };
            readonly totalWeightLbs: {
                readonly type: "number";
                readonly description: "Total gross weight in lbs across all units (max 10,000)";
            };
            readonly needsLiftgatePickup: {
                readonly type: "boolean";
                readonly description: "Set true if client warehouse lacks a 48-inch loading dock";
            };
        };
    };
}, {
    readonly name: "book_client_freight";
    readonly title: "Book Client Trade Show LTL Freight & Prepare Official VICS BOL";
    readonly description: "Book a locked 48-hour FRT-XXXXXXXX client freight quote (creating order NXT-FRT-XXXXXX). Requires upfront Stripe payment before carrier dispatch and returns the Stripe Checkout URL plus the printable 3-page VICS Uniform Straight Bill of Lading, 4-side Show Crate Stencils, and Teardown Outbound MHA Handoff Packet URL (/bol/NXT-FRT-XXXXXX).";
    readonly annotations: {
        readonly title: "Book Client LTL Freight & Prepare VICS BOL";
        readonly readOnlyHint: false;
        readonly destructiveHint: false;
        readonly idempotentHint: false;
        readonly openWorldHint: true;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["freightQuoteRef", "companyName", "contactName", "contactEmail", "contactPhone", "originAddress1", "boothNumber", "shipperAttestedWeightAndClass", "buyerConfirmedBooking"];
        readonly properties: {
            readonly freightQuoteRef: {
                readonly type: "string";
                readonly description: "48-hour quote ref (FRT-XXXXXXXX) from quote_client_freight";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Exhibiting company name";
            };
            readonly contactName: {
                readonly type: "string";
                readonly description: "Shipper dock contact name";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Verified shipper work email";
            };
            readonly contactPhone: {
                readonly type: "string";
                readonly description: "10-digit US shipper dock phone";
            };
            readonly originAddress1: {
                readonly type: "string";
                readonly description: "Exact pickup warehouse street address";
            };
            readonly advanceWarehouseAddress: {
                readonly type: "string";
                readonly description: "Optional Freeman/GES Advance Warehouse street address from Show Manual (can also be confirmed on BOL page)";
            };
            readonly boothNumber: {
                readonly type: "string";
                readonly description: "Assigned show booth number (mandatory, cannot be \"TBD\")";
            };
            readonly shipperAttestedWeightAndClass: {
                readonly type: "boolean";
                readonly description: "Must be true confirming accurate dimensions/weight and zero hazmat/reefer cargo";
            };
            readonly buyerConfirmedBooking: {
                readonly type: "boolean";
                readonly description: "Must be true after buyer approves the locked freight total";
            };
        };
    };
}, {
    readonly name: "issue_carrier_bol";
    readonly title: "Confirm Show Warehouse Address & Issue Active Barcoded Carrier BOL";
    readonly description: "For a paid (PAID_STRIPE) freight or booth shipment, save/update the exact pickup street address, Freeman/GES Advance Warehouse street address, and Assigned Booth #, dispatch the carrier tender via TQL, and return the active barcoded VICS Uniform Straight Bill of Lading number and printable /bol/NXT-... URL.";
    readonly annotations: {
        readonly title: "Issue Active Barcoded VICS Carrier BOL (Paid Orders)";
        readonly readOnlyHint: false;
        readonly destructiveHint: true;
        readonly idempotentHint: true;
        readonly openWorldHint: true;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["referenceCode", "contactEmail"];
        readonly properties: {
            readonly referenceCode: {
                readonly type: "string";
                readonly description: "Order reference (e.g. NXT-FRT-123456)";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Shipper email matching the booking";
            };
            readonly originAddress1: {
                readonly type: "string";
                readonly description: "Exact pickup warehouse street address";
            };
            readonly advanceWarehouseAddress: {
                readonly type: "string";
                readonly description: "Exact Freeman/GES Advance Warehouse street address from Show Kit";
            };
            readonly boothNumber: {
                readonly type: "string";
                readonly description: "Assigned Show Booth # (not TBD)";
            };
            readonly leg: {
                readonly type: "string";
                readonly enum: readonly ["outbound", "return"];
                readonly description: "Leg to dispatch (default \"outbound\")";
            };
        };
    };
}, {
    readonly name: "track_shipment_trax";
    readonly title: "Track Live TQL Trax Carrier Scans, PRO # & Official BOL";
    readonly description: "Retrieve live sanitized TQL Trax carrier tracking checkpoints, assigned PRO #, terminal scans, ETA, delivery/exception status, and the printable VICS Uniform Straight BOL link for any NXT-FRT-XXXXXX or NXT-XXXXXX shipment (verified by referenceCode + contactEmail).";
    readonly annotations: {
        readonly title: "Track Live TQL Trax Carrier Scans & PRO #";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["referenceCode", "contactEmail"];
        readonly properties: {
            readonly referenceCode: {
                readonly type: "string";
                readonly description: "Order reference (e.g. NXT-FRT-123456 or NXT-849201)";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Shipper / buyer email used on the order";
            };
        };
    };
}, {
    readonly name: "generate_show_management_approval_diagram";
    readonly title: "Generate Show-Management Dimensional & IAEE Sightline Pre-Approval Sheet";
    readonly description: "Generate exact architectural plan/elevation dimensions (ft/in and meters), IAEE 4-ft front sightline & 100% open-top fire-sprinkler compliance attestations, a 1-page printable PDF spec sheet URL (/first-time-exhibitor/diagram), and a copy-paste Show Management pre-approval email for any NXT Stage booth model prior to booking.";
    readonly annotations: {
        readonly title: "Generate Show-Management Dimensional & Sightline Spec Sheet";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly boothSlug: {
                readonly type: "string";
                readonly description: "Booth slug (e.g. the-nxt-base-10x10, the-nxt-boutique-10x10, the-nxt-island-20x20)";
            };
            readonly orientation: {
                readonly type: "string";
                readonly enum: readonly ["inline", "corner", "island"];
                readonly description: "Booth space orientation";
            };
            readonly show: {
                readonly type: "string";
                readonly description: "Optional target show slug or name (e.g. ces-las-vegas)";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Optional exhibiting company name for title block";
            };
            readonly boothNumber: {
                readonly type: "string";
                readonly description: "Optional assigned booth number for title block";
            };
        };
    };
    readonly _meta: {
        readonly ui: {
            readonly resourceUri: "ui://nxtstage/booth-explorer-v1.html";
            readonly visibility: readonly ["model", "app"];
        };
        readonly "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html";
        readonly "openai/widgetAccessible": true;
    };
}, {
    readonly name: "build_first_time_exhibitor_plan";
    readonly title: "Build First-Time Exhibitor 10-Form Responsibility Plan & Starter Kits";
    readonly description: "Decode all 10 confusing trade-show contractor forms and procedures for any US show (separating Exhibitor COI vs. Builder EAC COI, 500W Center-Backwall electrical trick avoiding $320 grid labor, Advance Warehouse vs. Direct labels, EMPTY stickers, and Teardown Outbound MHA vs. Carrier BOL), plus pre-filled NXT Stage LLC EAC portal details and 3 turnkey 10x10 starter kits.";
    readonly annotations: {
        readonly title: "Build First-Time Exhibitor 10-Form Plan & Starter Kits";
        readonly readOnlyHint: true;
        readonly destructiveHint: false;
        readonly idempotentHint: true;
        readonly openWorldHint: false;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly properties: {
            readonly show: {
                readonly type: "string";
                readonly description: "Target US trade show slug or city (e.g. ces-las-vegas, natural-products-expo-west)";
            };
            readonly setupMode: {
                readonly type: "string";
                readonly enum: readonly ["turnkey-eac-rental", "self-setup-diy", "9sqm-shell-scheme"];
                readonly description: "Setup mode (default \"turnkey-eac-rental\")";
            };
            readonly needsGraphicDesignHelp: {
                readonly type: "boolean";
                readonly description: "Set true to include Logo-to-Print Graphic Layout ($295 per 10x10)";
            };
        };
    };
}, {
    readonly name: "request_3d_cad_quote";
    readonly title: "Submit Custom 3D CAD Booth Quote Request";
    readonly description: "Submit a custom 3D CAD rendering and booth quote request to the NXT Stage engineering desk and return an NXT-XXXXXX tracking code. Only call when the user explicitly provides verified contact details and asks to submit a quote request.";
    readonly annotations: {
        readonly title: "Submit Custom 3D CAD Booth Quote Request";
        readonly readOnlyHint: false;
        readonly destructiveHint: false;
        readonly idempotentHint: false;
        readonly openWorldHint: true;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["contactName", "companyName", "contactEmail", "contactPhone", "venueName", "targetMoveIn"];
        readonly properties: {
            readonly contactName: {
                readonly type: "string";
                readonly description: "Exhibitor full name";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Company or brand name";
            };
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Work email address";
            };
            readonly contactPhone: {
                readonly type: "string";
                readonly description: "Direct phone number (at least 7 digits)";
            };
            readonly venueName: {
                readonly type: "string";
                readonly description: "Trade show and convention center name (e.g. \"CES 2027 — LVCC, Las Vegas\")";
            };
            readonly targetMoveIn: {
                readonly type: "string";
                readonly description: "Target move-in date (YYYY-MM-DD, e.g. \"2027-01-04\")";
            };
            readonly boothSlug: {
                readonly type: "string";
                readonly description: "Optional booth package slug (e.g. the-nxt-boutique-10x10, the-nxt-pavilion-20x30)";
            };
            readonly requestedBooth: {
                readonly type: "string";
                readonly description: "Booth package or custom footprint description";
            };
            readonly boothNumber: {
                readonly type: "string";
                readonly description: "Assigned booth number or \"TBD\"";
            };
            readonly includeTurnkeyLogistics: {
                readonly type: "boolean";
                readonly description: "Set true (default) to include round-trip freight + EAC setup/teardown crew in scope";
            };
            readonly additionalNotes: {
                readonly type: "string";
                readonly description: "Optional booth layout notes, TV count, open sides, or shelving/color preferences";
            };
        };
    };
}, {
    readonly name: "submit_express_brief";
    readonly title: "Submit Custom Architectural Concept or Multi-Render RFQ Brief";
    readonly description: "Submit a custom architectural booth brief or multi-render AI concept RFQ (up to 6 reference image/PDF URLs) when the buyer wants a bespoke build outside standard catalog SKUs.";
    readonly annotations: {
        readonly title: "Submit Custom Architectural Brief";
        readonly readOnlyHint: false;
        readonly destructiveHint: false;
        readonly idempotentHint: false;
        readonly openWorldHint: true;
    };
    readonly inputSchema: {
        readonly type: "object";
        readonly required: readonly ["contactEmail", "rawBrief"];
        readonly properties: {
            readonly contactEmail: {
                readonly type: "string";
                readonly description: "Exhibitor work email";
            };
            readonly companyName: {
                readonly type: "string";
                readonly description: "Company or brand name";
            };
            readonly scopeType: {
                readonly type: "string";
                readonly enum: readonly ["custom-ai-concept", "shell-scheme-graphics", "compare-stock-vs-custom"];
            };
            readonly rawBrief: {
                readonly type: "string";
                readonly description: "Show name, booth size, and custom design requirements";
            };
            readonly attachmentUrls: {
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
                readonly description: "Optional public URLs to up to 6 concept renders or floorplan PDFs";
            };
        };
    };
}];
export declare const EMBEDDED_RESOURCES: readonly [{
    readonly uri: "nxtstage://catalog/booths";
    readonly name: "nxtstage-booth-fleet";
    readonly title: "NXT Stage Modular Booth Fleet (Inline, Linear & Island Packages)";
    readonly description: "Complete JSON catalog of flat-rate rental and 2.0x purchase-to-own modular booth packages, crated weights, billable CWT, and wall specifications.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://catalog/displays-and-swag";
    readonly name: "nxtstage-displays-and-swag";
    readonly title: "NXT Stage Buy-and-Keep Displays, 9 sqm Shell-Scheme & Event Swag Catalog";
    readonly description: "All custom-printed SEG lightboxes, 9 sqm shell-scheme kits, over-table headers, anti-slip floor decals, rigid Gatorboard signs, banners, and branded event swag packs with variants and 15% bundle math.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://venues/drayage-and-union-rules";
    readonly name: "us-convention-center-drayage-rules";
    readonly title: "US Convention Center CWT Drayage Rates & Union Rules";
    readonly description: "Freeman/GES material handling rates per 100 lb CWT, 500W electrical costs, union locals, DIY hand-carry setup rules, and marshaling yard notes across major US halls.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://compliance/eac-nfpa701-scope";
    readonly name: "eac-nfpa701-compliance-and-scope";
    readonly title: "EAC Insurance, NFPA-701 Flame Certificates & Procurement Scope Boundary";
    readonly description: "Official verification of independent EAC status, $2M/$5M COI filing, NFPA-701 flame certificates, print cutoffs, payment methods, and out-of-scope venue exclusives.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://tradeshows/hall-specs-and-proof";
    readonly name: "us-tradeshow-hall-specs-and-proof";
    readonly title: "US Trade Show Hall Zones, Mandatory Host Fees & Verified 3D-vs-Live Case Studies";
    readonly description: "Ground-truth convention hall availability zones, organizer mandatory host fees, venue ceiling/DIY setup limits, and side-by-side 72-hour 3D CAD vs. delivered show-floor build proof.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://prepress/artwork-bleed-specs";
    readonly name: "nxtstage-prepress-artwork-bleed-specs";
    readonly title: "Prepress Print Canvas, Bleed, Safe-Zone, DPI & CMYK Specifications";
    readonly description: "Deterministic prepress artwork rules across modular SIP wall panels, 9 sqm (95x234 cm) shell-scheme infills, backlit SEG lightboxes, over-table headers, anti-slip floor decals, rigid Gatorboard signs, and event swag.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "nxtstage://guides/first-time-forms-and-glossary";
    readonly name: "first-time-exhibitor-forms-and-glossary";
    readonly title: "First-Time Exhibitor 10 Portal Forms Decoder, EAC Cheat-Card & 25-Term Glossary";
    readonly description: "Machine-readable walkthrough of all 10 Freeman/GES show forms (Exhibitor COI vs. EAC COI, 500W Center-Backwall electrical rule, Advance Warehouse vs. Direct, MHA vs. VICS BOL) plus 25 plain-English trade show terms.";
    readonly mimeType: "application/json";
}, {
    readonly uri: "ui://nxtstage/booth-explorer-v1.html";
    readonly name: "nxtstage-booth-explorer-ui";
    readonly title: "NXT Stage Interactive Booth, TCO, Display Bundle & Floor-Proof Explorer";
    readonly description: "Interactive MCP App visual card rendering 3D CAD vs. live show-floor proofs, 1.0x rental vs. 2.0x purchase toggles, 15% display bundle math, CWT drayage savings, and backward production schedules.";
    readonly mimeType: "text/html;profile=mcp-app";
    readonly _meta: {
        readonly ui: {
            readonly domain: "https://nxtstage.biz";
            readonly csp: {
                readonly connectDomains: readonly [];
                readonly resourceDomains: readonly ["https://nxtstage.biz"];
            };
            readonly prefersBorder: true;
        };
        readonly "openai/ui": {
            readonly availableDisplayModes: readonly ["inline"];
        };
        readonly "openai/widgetDomain": "https://nxtstage.biz";
        readonly "openai/widgetDescription": "Interactive 3D CAD & live show-floor booth cards, DIY-vs-turnkey TCO comparison, display bundle calculator, CWT drayage savings, and show production timelines.";
        readonly "openai/widgetPrefersBorder": true;
        readonly "openai/widgetCSP": {
            readonly connect_domains: readonly [];
            readonly resource_domains: readonly ["https://nxtstage.biz"];
            readonly redirect_domains: readonly ["https://nxtstage.biz"];
        };
    };
}];
export declare const EMBEDDED_PROMPTS: readonly [{
    readonly name: "plan-turnkey-booth-budget";
    readonly title: "Plan Turnkey US Trade Show Booth & Drayage Budget";
    readonly description: "Build an itemized CFO budget comparing rental vs. purchase-to-own booths, round-trip freight, EAC setup labor, and venue CWT drayage for a target US trade show.";
    readonly arguments: readonly [{
        readonly name: "show";
        readonly description: "Trade show name or city (e.g. CES Las Vegas, Expo West Anaheim)";
        readonly required: true;
    }, {
        readonly name: "footprint";
        readonly description: "Booth size: 10x10, 10x20, 10x30, 20x20, or 20x30";
        readonly required: true;
    }];
}, {
    readonly name: "quote-9sqm-shell-scheme";
    readonly title: "Quote 9 sqm (3m x 3m) Shell-Scheme Graphics & AV Upgrade";
    readonly description: "Itemize 3x 95x234 cm shell-scheme infill panels (Fabric/SEG vs. Rigid Gatorboard), reception counter wrap, 55\" 4K TV + floor stand, delivery, and local EAC installation.";
    readonly arguments: readonly [{
        readonly name: "show";
        readonly description: "Trade show name (e.g. CES 2027 Las Vegas)";
        readonly required: true;
    }];
}, {
    readonly name: "audit-drayage-and-freeman-savings";
    readonly title: "Compare Official Contractor Package vs. Factory-Direct EAC + CWT Drayage";
    readonly description: "Compare Freeman/GES turnkey rental pricing and heavy wood-crate drayage against NXT Stage flat-rate 47-lb SIP architecture.";
    readonly arguments: readonly [{
        readonly name: "venueOrShow";
        readonly description: "Convention center or trade show name";
        readonly required: true;
    }, {
        readonly name: "footprint";
        readonly description: "Booth footprint (10x10, 10x20, 20x20, 20x30)";
        readonly required: false;
    }];
}, {
    readonly name: "first-time-exhibitor-survival-plan";
    readonly title: "First-Time Trade Show Exhibitor 10-Form Survival Plan & Spec Sheet";
    readonly description: "Generate a complete first-time exhibitor checklist (3 portal forms you submit vs. 7 steps NXT Stage handles), Show-Management approval diagram, and 10x10 starter kit budget.";
    readonly arguments: readonly [{
        readonly name: "show";
        readonly description: "Target US trade show name (e.g. CES Las Vegas, Expo West)";
        readonly required: true;
    }];
}];
