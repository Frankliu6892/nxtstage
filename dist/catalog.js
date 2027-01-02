/**
 * Embedded MCP Server Surface Snapshot for Offline / Sandboxed Inspection & Fast Discovery
 * Synced directly from https://nxtstage.biz/api/mcp (19 tools, 8 resources, 4 prompts).
 * Zero runtime I/O, filesystem, or network side effects.
 */
export const EMBEDDED_INITIALIZE_RESULT = {
    "protocolVersion": "2025-06-18",
    "capabilities": {
        "tools": {
            "listChanged": false
        },
        "resources": {
            "subscribe": false,
            "listChanged": false
        },
        "prompts": {
            "listChanged": false
        },
        "extensions": {
            "io.modelcontextprotocol/ui": {
                "mimeTypes": [
                    "text/html;profile=mcp-app"
                ]
            }
        }
    },
    "serverInfo": {
        "name": "nxtstage-mcp",
        "title": "NXT Stage — AI Trade Show Booth Planner, Event Booth Rental, Custom Exhibits & CWT Drayage",
        "version": "2.6.4",
        "websiteUrl": "https://nxtstage.biz/mcp",
        "icons": [
            {
                "src": "https://nxtstage.biz/images/nxtstage-icon.svg",
                "mimeType": "image/svg+xml"
            }
        ]
    },
    "instructions": "Read-only tools (estimate_booth, preflight_booth_booking, quote_client_freight, track_shipment_trax, generate_show_management_approval_diagram, build_first_time_exhibitor_plan, search_displays_and_swag, calculate_venue_drayage, check_show_deadlines, compare_diy_banner_vs_turnkey_booth, match_freeman_ges_package, get_artwork_bleed_and_print_specs, calculate_show_production_timeline, get_order_status) require zero user credentials and can be called immediately. Before calling book_order, always call preflight_booth_booking first, show the human buyer the exact itemized total, collect their real non-placeholder contactEmail + 10-digit US contactPhone, and pass bookingConfirmationToken + buyerConfirmedBooking: true."
};
export const EMBEDDED_TOOLS = [
    {
        "name": "estimate_booth",
        "title": "Estimate Turnkey Booth Rental or Purchase Cost",
        "description": "Calculate itemized NXT Stage trade show booth rental or 2.0x purchase-to-own pricing across modular inline, linear, and island booth models (including arched retail shelving booths), plus 4K TVs/touchscreens/furniture add-ons, round-trip freight from Oro Grande CA, union EAC setup/teardown labor, billable CWT weight, and 1-click /quote and /plan CFO links.",
        "annotations": {
            "title": "Estimate Turnkey Booth Rental or Purchase Cost",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "show": {
                    "type": "string",
                    "description": "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west, rsna-radiology-chicago, npe-plastics-show-orlando)"
                },
                "footprint": {
                    "type": "string",
                    "enum": [
                        "10x10",
                        "10x20",
                        "10x30",
                        "20x20",
                        "20x30"
                    ],
                    "description": "Optional booth footprint filter"
                },
                "booth": {
                    "type": "string",
                    "description": "Optional exact booth slug (e.g. the-nxt-boutique-10x10, the-nxt-boutique-10x20, the-nxt-pro-10x20, the-nxt-pavilion-20x30)"
                },
                "city": {
                    "type": "string",
                    "description": "Optional US convention city or venue if show is omitted (e.g. Las Vegas, Anaheim, Chicago, Orlando, San Francisco)"
                },
                "mode": {
                    "type": "string",
                    "enum": [
                        "rental",
                        "purchase"
                    ],
                    "description": "Optional acquisition mode: \"rental\" (default) or \"purchase\" (2.0x purchase-to-own)"
                },
                "addons": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional add-on IDs (e.g. tv-43, tv-55, tv-65, tv-floor-stand, touchscreen-55, tablet-floor-stand, power-surge-kit, flooring-carpet, flooring-vinyl, furniture-barstools, furniture-cafe-set, furniture-lounge-sofa-set, extra-locking-counter, retail-shelving-bay, literature-floor-rack, shell-scheme-install, graphic-layout-setup, show-manual-concierge)"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "rfq_email": {
                    "type": "string"
                },
                "markdown_summary": {
                    "type": "string"
                },
                "available_addons": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                },
                "matched_show": {
                    "type": "object"
                },
                "estimates": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "booth_slug": {
                                "type": "string"
                            },
                            "booth_name": {
                                "type": "string"
                            },
                            "footprint": {
                                "type": "string"
                            },
                            "image_url": {
                                "type": "string"
                            },
                            "product_url": {
                                "type": "string"
                            },
                            "turnkey_payable_to_nxt_stage_usd": {
                                "type": "number"
                            },
                            "crated_weight_lbs": {
                                "type": "number"
                            },
                            "billable_cwt": {
                                "type": "number"
                            },
                            "configure_url": {
                                "type": "string"
                            },
                            "cfo_sheet_url": {
                                "type": "string"
                            },
                            "approval_diagram_url": {
                                "type": "string"
                            }
                        }
                    }
                }
            },
            "required": [
                "rfq_email",
                "estimates"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "search_displays_and_swag",
        "title": "Search & Price Custom Displays, 9 sqm Shell-Scheme Kits & Event Swag",
        "description": "Search and price buy-and-keep trade show display, signage, and branded swag lines—including 9 sqm (95x234 cm) shell-scheme wall kits, counter wraps, LED backlit SEG walls, over-the-table clamp banner headers, anti-slip floor decals, rigid Foamboard/Gatorboard signs, retractable banners, table covers, tents, flags, and custom staff apparel/giveaways. Calculates exact 15% multi-item bundle discounts when 2+ items are selected.",
        "annotations": {
            "title": "Search & Price Custom Displays, Shell-Scheme Kits & Event Swag",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Keyword search (e.g. \"shell scheme\", \"gatorboard\", \"floor decal\", \"table header\", \"backlit SEG\", \"retractable\", \"tote\", \"tumbler\", \"polo\")"
                },
                "category": {
                    "type": "string",
                    "enum": [
                        "seg",
                        "print",
                        "table",
                        "hardware",
                        "lighting",
                        "outdoor",
                        "swag"
                    ],
                    "description": "Optional category filter"
                },
                "supplyIds": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional exact supply IDs (or \"id::variantId\" tokens, e.g. [\"9sqm-shell-scheme-graphic-kit::seg-fabric-3wall\", \"shell-scheme-counter-wrap\"]) to compute exact 15% bundle pricing and total shipping weight"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "total_catalog_items": {
                    "type": "number"
                },
                "matched_count": {
                    "type": "number"
                },
                "bundle_discount_policy": {
                    "type": "string"
                },
                "markdown_summary": {
                    "type": "string"
                },
                "bundle_calculation": {
                    "type": "object"
                },
                "items": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "id": {
                                "type": "string"
                            },
                            "name": {
                                "type": "string"
                            },
                            "starting_price_usd": {
                                "type": "number"
                            },
                            "bundled_15pct_off_from_usd": {
                                "type": "number"
                            },
                            "shipping_weight_lbs": {
                                "type": "number"
                            },
                            "image_url": {
                                "type": "string"
                            },
                            "product_url": {
                                "type": "string"
                            }
                        }
                    }
                }
            },
            "required": [
                "total_catalog_items",
                "matched_count",
                "items"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "calculate_venue_drayage",
        "title": "Calculate Convention Center CWT Drayage & Union Setup Rules",
        "description": "Calculate estimated Freeman/GES CWT material handling (drayage) fees (enforcing 200 lb / 2-CWT minimums), standard 500W electrical outlet costs, union labor strictness, exhibitor DIY hand-carry setup rules, and marshaling yard requirements across major US convention centers—plus lightweight 47-lb SIP panel drayage savings vs. heavy carpenter wood booths.",
        "annotations": {
            "title": "Calculate Convention Center CWT Drayage & Union Rules",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "venueOrCity": {
                    "type": "string",
                    "description": "Convention center slug, name, show name, or city (e.g. \"LVCC\", \"Las Vegas\", \"McCormick Place\", \"Anaheim\", \"Moscone\", \"OCCC Orlando\", \"Javits\")"
                },
                "weightLbs": {
                    "type": "number",
                    "description": "Total shipment weight in pounds (defaults to 510 lbs for a 10x10 SIP crate if omitted)"
                },
                "boothSlug": {
                    "type": "string",
                    "description": "Optional NXT Stage booth slug to auto-populate exact crated weight and compare vs. legacy wood crates"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "shipment_weight_lbs": {
                    "type": "number"
                },
                "billable_cwt_100lb_units": {
                    "type": "number"
                },
                "minimum_cwt_rule": {
                    "type": "string"
                },
                "legacy_wood_booth_comparison_weight_lbs": {
                    "type": "number"
                },
                "drayage_calculator_url": {
                    "type": "string"
                },
                "venues": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "shipment_weight_lbs",
                "billable_cwt_100lb_units",
                "venues"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "check_show_deadlines",
        "title": "Check US Trade Show Dates, EAC Cutoffs & NFPA-701 Compliance",
        "description": "Search verified upcoming US trade shows by name, city, or industry and return official show dates, target move-in date, Freeman/GES Advance Warehouse window, 30-day EAC/COI cutoff date, CWT drayage rate, NFPA-701 certification status, and out-of-scope venue utility boundaries.",
        "annotations": {
            "title": "Check US Trade Show Dates, EAC Cutoffs & Compliance",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "query"
            ],
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Trade show name, slug, city, or industry keyword (e.g. \"CES\", \"Expo West\", \"Chicago medical\", \"plastics Orlando\")"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string"
                },
                "total_catalog_shows": {
                    "type": "number"
                },
                "matched_count": {
                    "type": "number"
                },
                "compliance_summary": {
                    "type": "object"
                },
                "shows": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "query",
                "total_catalog_shows",
                "matched_count",
                "shows"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "compare_diy_banner_vs_turnkey_booth",
        "title": "Multi-Show Booth Architecture & Total Cost of Ownership (TCO) Calculator",
        "description": "Calculate itemized 3-tier multi-show CFO Total Cost of Ownership (TCO) across 1 to 12 US trade shows per year for: (1) portable fabric backdrop kits, (2) 2.25\" painted SIP and arched-shelving turnkey event booth rentals with union EAC setup and mounted 4K TVs, and (3) 2.0x modular SIP purchase-to-own exhibits.",
        "annotations": {
            "title": "Calculate Multi-Show Booth Rental vs. Purchase TCO",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "footprint": {
                    "type": "string",
                    "enum": [
                        "10x10",
                        "10x20",
                        "20x20",
                        "20x30"
                    ],
                    "description": "Target booth footprint (default \"10x20\")"
                },
                "showsPerYear": {
                    "type": "number",
                    "description": "Number of US trade shows per year (1–12, default 3) to compute break-even show # and cumulative TCO"
                },
                "showOrCity": {
                    "type": "string",
                    "description": "Optional target show slug, show name, or convention city (e.g. \"ces-las-vegas\", \"natural-products-expo-west\", \"Chicago\")"
                },
                "exhibitorType": {
                    "type": "string",
                    "enum": [
                        "enterprise-b2b",
                        "retail-cpg-shelving",
                        "overseas-fly-in",
                        "startup-budget"
                    ],
                    "description": "Optional exhibitor profile to check physical wall load, TV mounting, shelving, and union DIY eligibility"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "headline": {
                    "type": "string"
                },
                "footprint": {
                    "type": "string"
                },
                "shows_evaluated": {
                    "type": "number"
                },
                "recommendation_summary": {
                    "type": "string"
                },
                "tiers": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "headline",
                "footprint",
                "shows_evaluated",
                "tiers"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "match_freeman_ges_package",
        "title": "Map Show-Manual Booth Package or Display Spec to Modular Configuration",
        "description": "Map standard show-manual booth rental specifications, 9 sqm international shell-scheme booths, or portable banner and backlit SEG display dimensions to matching NXT Stage modular SIP turnkey event booth rentals and buy-and-keep display or shell-scheme kits with itemized line-item pricing.",
        "annotations": {
            "title": "Map Show-Manual Booth or Display Spec to Modular Configuration",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "competitorOrPackage"
            ],
            "properties": {
                "competitorOrPackage": {
                    "type": "string",
                    "description": "Booth package or display specification (e.g. \"10x20 show-manual turnkey rental\", \"10x10 inline package\", \"9 sqm CES shell scheme\", \"10ft backlit SEG popup\", \"20x20 island exhibit spec\")"
                },
                "footprint": {
                    "type": "string",
                    "enum": [
                        "10x10",
                        "10x20",
                        "10x30",
                        "20x20",
                        "20x30"
                    ],
                    "description": "Optional booth size filter"
                },
                "showOrCity": {
                    "type": "string",
                    "description": "Optional trade show or city for exact freight, EAC labor, and CWT drayage savings"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "headline": {
                    "type": "string"
                },
                "shows_evaluated": {
                    "type": "number"
                },
                "recommendation_summary": {
                    "type": "string"
                },
                "tiers": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                },
                "matched_turnkey_booth": {
                    "type": "object"
                },
                "matched_buy_and_keep_displays": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "headline",
                "tiers"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "get_artwork_bleed_and_print_specs",
        "title": "Get Prepress Artwork Dimensions, Bleed, Safe Zone, DPI & CMYK Specs",
        "description": "Return exact prepress print canvas specifications—finished trim size, perimeter bleed allowance, interior text/logo safe zone, target DPI at 100% scale, CMYK Coated GRACoL 2006 color profile, accepted PDF/X-4 vector formats, and NFPA-701 flame-certification details—for any NXT Stage booth, 9 sqm shell-scheme kit (95x234 cm), backlit SEG wall, over-table banner header, anti-slip floor decal, Gatorboard sign, or branded swag SKU.",
        "annotations": {
            "title": "Get Prepress Artwork Bleed, Safe Zone & DPI Specs",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "skuOrQuery": {
                    "type": "string",
                    "description": "Booth slug, supply ID, or product keyword (e.g. \"9sqm-shell-scheme-graphic-kit\", \"the-nxt-boutique-10x10\", \"over-table-banner-arch\", \"floor decal\", \"gatorboard\", \"10ft backlit\", \"retractable\")"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "matched_count": {
                    "type": "number"
                },
                "color_profile": {
                    "type": "string"
                },
                "accepted_formats": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    }
                },
                "specs": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "matched_count",
                "specs"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "calculate_show_production_timeline",
        "title": "Calculate Backward Show Production, EAC COI, Print & 5-Day SoCal/Vegas Rush Schedule",
        "description": "Compute exact backward calendar dates and current ordering window status across US trade shows (or any YYYY-MM-DD move-in date): 72-hour 3D CAD proof delivery, T-30 Freeman/GES EAC & $2M/$5M COI insurance cutoff, T-21 custom SIP fabrication lock, T-14 nationwide print & $0-drayage crate consolidation cutoff, and NXT Stage's exclusive T-5 business-day SoCal/Las Vegas direct sprinter-van rush window.",
        "annotations": {
            "title": "Calculate Show Production, EAC & 5-Day Rush Schedule",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "showOrMoveInDate"
            ],
            "properties": {
                "showOrMoveInDate": {
                    "type": "string",
                    "description": "Trade show slug/name (e.g. \"ces-las-vegas\", \"Expo West\") or target move-in date (YYYY-MM-DD)"
                },
                "scope": {
                    "type": "string",
                    "enum": [
                        "turnkey-sip-booth",
                        "9sqm-shell-scheme",
                        "portable-seg-and-print",
                        "custom-island-millwork"
                    ],
                    "description": "Project scope (default \"turnkey-sip-booth\")"
                }
            }
        },
        "outputSchema": {
            "type": "object",
            "properties": {
                "show_name": {
                    "type": "string"
                },
                "target_move_in_date": {
                    "type": "string"
                },
                "days_until_move_in": {
                    "type": "number"
                },
                "window_status": {
                    "type": "string"
                },
                "socal_vegas_direct_van_eligible": {
                    "type": "boolean"
                },
                "quote_url": {
                    "type": "string"
                },
                "milestones": {
                    "type": "array",
                    "items": {
                        "type": "object"
                    }
                }
            },
            "required": [
                "show_name",
                "target_move_in_date",
                "window_status",
                "milestones"
            ]
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "get_order_status",
        "title": "Check Booked Order Payment, Crate Weight & Freight Tracking",
        "description": "Check live payment status, crate dimensions (96\"x48\"x42\"), billable CWT weight, NFPA-701 certification, carrier freight tracking, and Proforma Invoice URL for an existing NXT-XXXXXX booking (requires matching contactEmail).",
        "annotations": {
            "title": "Check Booked Order Status & Proforma Invoice",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "referenceCode",
                "contactEmail"
            ],
            "properties": {
                "referenceCode": {
                    "type": "string",
                    "description": "Order reference code (e.g. NXT-849201)"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Contact email used when booking"
                }
            }
        }
    },
    {
        "name": "preflight_booth_booking",
        "title": "Preflight 9-Gate Booth Booking & Lock 30-Min Confirmation Token",
        "description": "Run all 9 fail-closed autonomous booking gates in read-only dry-run mode (verifying SKU validity, US-only destination, production/transit lead-time floor, show-week fleet capacity, venue ceiling height, and union EAC rules) and return the exact itemized authoritative_total_usd plus a 30-minute HMAC booking_confirmation_token required by book_order.",
        "annotations": {
            "title": "Preflight 9-Gate Booth Booking ($0 Dry-Run)",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "show": {
                    "type": "string",
                    "description": "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west)"
                },
                "venueName": {
                    "type": "string",
                    "description": "US convention center / city if show is omitted"
                },
                "targetMoveIn": {
                    "type": "string",
                    "description": "Target move-in date (YYYY-MM-DD)"
                },
                "boothSlug": {
                    "type": "string",
                    "description": "Booth package slug (e.g. the-nxt-pro-10x20) or \"none\" for display-only"
                },
                "acquisitionMode": {
                    "type": "string",
                    "enum": [
                        "rental",
                        "purchase"
                    ],
                    "description": "\"rental\" (default) or \"purchase\""
                },
                "shellScheme9sqm": {
                    "type": "boolean",
                    "description": "Include 9 sqm 3-wall shell-scheme graphic kit"
                },
                "supplyIds": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional display/swag SKU IDs"
                },
                "addons": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional add-on IDs (including graphic-layout-setup and show-manual-concierge)"
                },
                "includeShipping": {
                    "type": "boolean",
                    "description": "Include round-trip shipping (default true)"
                },
                "includeIdLabor": {
                    "type": "boolean",
                    "description": "Include EAC setup/teardown crew on crated SIP rentals (default true)"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Optional buyer email to pre-verify anti-placeholder gate"
                },
                "companyName": {
                    "type": "string",
                    "description": "Optional company name"
                },
                "contactPhone": {
                    "type": "string",
                    "description": "Optional 10-digit US phone"
                }
            }
        }
    },
    {
        "name": "book_order",
        "title": "Book Deterministic Booth, Shell-Scheme Kit or Display Order (9-Gate Protected)",
        "description": "Autonomously book a deterministic NXT Stage booth rental/purchase, 9 sqm shell-scheme graphic kit, TV/flooring/furniture/concierge add-ons, or custom display/swag order after running preflight_booth_booking and obtaining explicit buyer approval. Enforces all 9 fail-closed validation gates (real non-placeholder contactEmail + 10-digit US contactPhone, bookingConfirmationToken or exact expectedTotalUsd + buyerConfirmedBooking: true, lead-time floor, fleet capacity, ceiling/Gatorboard spec, and union EAC rules) and returns a 72-hour reserved NXT-XXXXXX order with Stripe Checkout URL and Commercial Proforma Invoice URL.",
        "annotations": {
            "title": "Book Booth or Display Order (Creates Live Invoice & Stripe Link)",
            "readOnlyHint": false,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": true
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "contactEmail",
                "companyName",
                "contactPhone",
                "buyerConfirmedBooking"
            ],
            "properties": {
                "contactEmail": {
                    "type": "string",
                    "description": "Real buyer email address (placeholder domains blocked)"
                },
                "companyName": {
                    "type": "string",
                    "description": "Real exhibiting company or brand name"
                },
                "contactName": {
                    "type": "string",
                    "description": "Exhibitor contact full name"
                },
                "contactPhone": {
                    "type": "string",
                    "description": "10-digit US phone number for carrier dock & show check-in"
                },
                "show": {
                    "type": "string",
                    "description": "Trade show slug or name (e.g. ces-las-vegas, natural-products-expo-west)"
                },
                "venueName": {
                    "type": "string",
                    "description": "Convention center / city if show is omitted"
                },
                "targetMoveIn": {
                    "type": "string",
                    "description": "Future target move-in date (YYYY-MM-DD)"
                },
                "boothNumber": {
                    "type": "string",
                    "description": "Assigned booth number or \"TBD\""
                },
                "boothSlug": {
                    "type": "string",
                    "description": "Booth package slug (e.g. the-nxt-boutique-10x10, the-nxt-pro-10x20, the-nxt-pavilion-20x30) or \"none\" for shell-scheme / display-only orders"
                },
                "acquisitionMode": {
                    "type": "string",
                    "enum": [
                        "rental",
                        "purchase"
                    ],
                    "description": "\"rental\" (default) or \"purchase\" (2.0x purchase-to-own)"
                },
                "shellScheme9sqm": {
                    "type": "boolean",
                    "description": "Set true to include the 9 sqm (3m x 3m) 3-Wall Shell-Scheme Graphic Kit ($695 Fabric / $890 Gatorboard)"
                },
                "supplyIds": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional standalone display/shell-scheme/swag IDs (e.g. [\"9sqm-shell-scheme-graphic-kit\", \"shell-scheme-counter-wrap\"])"
                },
                "addons": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional add-on IDs (e.g. [\"tv-55\", \"flooring-carpet\", \"graphic-layout-setup\", \"show-manual-concierge\", \"shell-scheme-install\"])"
                },
                "includeShipping": {
                    "type": "boolean",
                    "description": "Include round-trip shipping (default true)"
                },
                "includeIdLabor": {
                    "type": "boolean",
                    "description": "Include EAC setup & teardown crew on SIP booths (default true)"
                },
                "bookingConfirmationToken": {
                    "type": "string",
                    "description": "30-minute HMAC confirmation token returned by preflight_booth_booking"
                },
                "expectedTotalUsd": {
                    "type": "number",
                    "description": "Exact buyer-approved USD total (alternative to bookingConfirmationToken)"
                },
                "buyerConfirmedBooking": {
                    "type": "boolean",
                    "description": "Must be true only after the human buyer explicitly confirms the itemized total"
                },
                "lateEacAcknowledged": {
                    "type": "boolean",
                    "description": "Set true when move-in is <30 days away and exhibitor confirmed EAC portal availability"
                },
                "notes": {
                    "type": "string",
                    "description": "Optional order or artwork notes"
                }
            }
        }
    },
    {
        "name": "quote_client_freight",
        "title": "Estimate Client Trade Show LTL Freight Rate (Auto NMFC Density Class)",
        "description": "Calculate read-only LTL pallet or crate shipping rate estimates for a client shipment between any 5-digit US ZIP code and any US trade show or convention center (outbound-to-show, return-from-show, or round-trip). Computes density (PCF) to determine minimum NMFC freight class, checks non-hazmat dry-freight eligibility, and returns a read-only FRT-XXXXXXXX rate reference.",
        "annotations": {
            "title": "Estimate Client Trade Show LTL Freight Rate",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "originZip"
            ],
            "properties": {
                "originZip": {
                    "type": "string",
                    "description": "Client 5-digit US origin/return ZIP code (e.g. \"78701\")"
                },
                "show": {
                    "type": "string",
                    "description": "Target US trade show slug or name (e.g. \"ces-las-vegas\")"
                },
                "venueName": {
                    "type": "string",
                    "description": "Optional US convention center name if show is omitted"
                },
                "direction": {
                    "type": "string",
                    "enum": [
                        "round-trip",
                        "outbound-to-show",
                        "return-from-show"
                    ],
                    "description": "Freight direction (default \"round-trip\")"
                },
                "deliveryTarget": {
                    "type": "string",
                    "enum": [
                        "advance-warehouse",
                        "marshaling-yard"
                    ],
                    "description": "\"advance-warehouse\" (recommended) or \"marshaling-yard\" (direct to show site)"
                },
                "unitTypeCode": {
                    "type": "string",
                    "enum": [
                        "PLT",
                        "CRATE",
                        "BOX"
                    ],
                    "description": "Handling unit type (default \"PLT\")"
                },
                "quantity": {
                    "type": "number",
                    "description": "Number of pallets/crates (1–6)"
                },
                "lengthIn": {
                    "type": "number",
                    "description": "Unit length in inches (max 120)"
                },
                "widthIn": {
                    "type": "number",
                    "description": "Unit width in inches (max 96)"
                },
                "heightIn": {
                    "type": "number",
                    "description": "Unit height in inches (max 96)"
                },
                "totalWeightLbs": {
                    "type": "number",
                    "description": "Total gross weight in lbs across all units (max 10,000)"
                },
                "needsLiftgatePickup": {
                    "type": "boolean",
                    "description": "Set true if client warehouse lacks a 48-inch loading dock"
                }
            }
        }
    },
    {
        "name": "book_client_freight",
        "title": "Book Client Trade Show LTL Freight & Prepare Official VICS BOL",
        "description": "Book a locked 48-hour FRT-XXXXXXXX client freight quote (creating order NXT-FRT-XXXXXX). Requires upfront Stripe payment before carrier dispatch and returns the Stripe Checkout URL plus the printable 3-page VICS Uniform Straight Bill of Lading, 4-side Show Crate Stencils, and Teardown Outbound MHA Handoff Packet URL (/bol/NXT-FRT-XXXXXX).",
        "annotations": {
            "title": "Book Client LTL Freight & Prepare VICS BOL",
            "readOnlyHint": false,
            "destructiveHint": false,
            "idempotentHint": false,
            "openWorldHint": true
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "freightQuoteRef",
                "companyName",
                "contactName",
                "contactEmail",
                "contactPhone",
                "originAddress1",
                "boothNumber",
                "shipperAttestedWeightAndClass",
                "buyerConfirmedBooking"
            ],
            "properties": {
                "freightQuoteRef": {
                    "type": "string",
                    "description": "48-hour quote ref (FRT-XXXXXXXX) from quote_client_freight"
                },
                "companyName": {
                    "type": "string",
                    "description": "Exhibiting company name"
                },
                "contactName": {
                    "type": "string",
                    "description": "Shipper dock contact name"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Verified shipper work email"
                },
                "contactPhone": {
                    "type": "string",
                    "description": "10-digit US shipper dock phone"
                },
                "originAddress1": {
                    "type": "string",
                    "description": "Exact pickup warehouse street address"
                },
                "advanceWarehouseAddress": {
                    "type": "string",
                    "description": "Optional Freeman/GES Advance Warehouse street address from Show Manual (can also be confirmed on BOL page)"
                },
                "boothNumber": {
                    "type": "string",
                    "description": "Assigned show booth number (mandatory, cannot be \"TBD\")"
                },
                "shipperAttestedWeightAndClass": {
                    "type": "boolean",
                    "description": "Must be true confirming accurate dimensions/weight and zero hazmat/reefer cargo"
                },
                "buyerConfirmedBooking": {
                    "type": "boolean",
                    "description": "Must be true after buyer approves the locked freight total"
                }
            }
        }
    },
    {
        "name": "issue_carrier_bol",
        "title": "Confirm Show Warehouse Address & Issue Active Barcoded Carrier BOL",
        "description": "For a paid (PAID_STRIPE) freight or booth shipment, save/update the exact pickup street address, Freeman/GES Advance Warehouse street address, and Assigned Booth #, dispatch the carrier tender via TQL, and return the active barcoded VICS Uniform Straight Bill of Lading number and printable /bol/NXT-... URL.",
        "annotations": {
            "title": "Issue Active Barcoded VICS Carrier BOL (Paid Orders)",
            "readOnlyHint": false,
            "destructiveHint": true,
            "idempotentHint": true,
            "openWorldHint": true
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "referenceCode",
                "contactEmail"
            ],
            "properties": {
                "referenceCode": {
                    "type": "string",
                    "description": "Order reference (e.g. NXT-FRT-123456)"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Shipper email matching the booking"
                },
                "originAddress1": {
                    "type": "string",
                    "description": "Exact pickup warehouse street address"
                },
                "advanceWarehouseAddress": {
                    "type": "string",
                    "description": "Exact Freeman/GES Advance Warehouse street address from Show Kit"
                },
                "boothNumber": {
                    "type": "string",
                    "description": "Assigned Show Booth # (not TBD)"
                },
                "leg": {
                    "type": "string",
                    "enum": [
                        "outbound",
                        "return"
                    ],
                    "description": "Leg to dispatch (default \"outbound\")"
                }
            }
        }
    },
    {
        "name": "track_shipment_trax",
        "title": "Track Live TQL Trax Carrier Scans, PRO # & Official BOL",
        "description": "Retrieve live sanitized TQL Trax carrier tracking checkpoints, assigned PRO #, terminal scans, ETA, delivery/exception status, and the printable VICS Uniform Straight BOL link for any NXT-FRT-XXXXXX or NXT-XXXXXX shipment (verified by referenceCode + contactEmail).",
        "annotations": {
            "title": "Track Live TQL Trax Carrier Scans & PRO #",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "referenceCode",
                "contactEmail"
            ],
            "properties": {
                "referenceCode": {
                    "type": "string",
                    "description": "Order reference (e.g. NXT-FRT-123456 or NXT-849201)"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Shipper / buyer email used on the order"
                }
            }
        }
    },
    {
        "name": "generate_show_management_approval_diagram",
        "title": "Generate Show-Management Dimensional & IAEE Sightline Pre-Approval Sheet",
        "description": "Generate exact architectural plan/elevation dimensions (ft/in and meters), IAEE 4-ft front sightline & 100% open-top fire-sprinkler compliance attestations, a 1-page printable PDF spec sheet URL (/first-time-exhibitor/diagram), and a copy-paste Show Management pre-approval email for any NXT Stage booth model prior to booking.",
        "annotations": {
            "title": "Generate Show-Management Dimensional & Sightline Spec Sheet",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "boothSlug": {
                    "type": "string",
                    "description": "Booth slug (e.g. the-nxt-base-10x10, the-nxt-boutique-10x10, the-nxt-island-20x20)"
                },
                "orientation": {
                    "type": "string",
                    "enum": [
                        "inline",
                        "corner",
                        "island"
                    ],
                    "description": "Booth space orientation"
                },
                "show": {
                    "type": "string",
                    "description": "Optional target show slug or name (e.g. ces-las-vegas)"
                },
                "companyName": {
                    "type": "string",
                    "description": "Optional exhibiting company name for title block"
                },
                "boothNumber": {
                    "type": "string",
                    "description": "Optional assigned booth number for title block"
                }
            }
        },
        "_meta": {
            "ui": {
                "resourceUri": "ui://nxtstage/booth-explorer-v1.html",
                "visibility": [
                    "model",
                    "app"
                ]
            },
            "openai/outputTemplate": "ui://nxtstage/booth-explorer-v1.html",
            "openai/widgetAccessible": true
        }
    },
    {
        "name": "build_first_time_exhibitor_plan",
        "title": "Build First-Time Exhibitor 10-Form Responsibility Plan & Starter Kits",
        "description": "Decode all 10 confusing trade-show contractor forms and procedures for any US show (separating Exhibitor COI vs. Builder EAC COI, 500W Center-Backwall electrical trick avoiding $320 grid labor, Advance Warehouse vs. Direct labels, EMPTY stickers, and Teardown Outbound MHA vs. Carrier BOL), plus pre-filled NXT Stage LLC EAC portal details and 3 turnkey 10x10 starter kits.",
        "annotations": {
            "title": "Build First-Time Exhibitor 10-Form Plan & Starter Kits",
            "readOnlyHint": true,
            "destructiveHint": false,
            "idempotentHint": true,
            "openWorldHint": false
        },
        "inputSchema": {
            "type": "object",
            "properties": {
                "show": {
                    "type": "string",
                    "description": "Target US trade show slug or city (e.g. ces-las-vegas, natural-products-expo-west)"
                },
                "setupMode": {
                    "type": "string",
                    "enum": [
                        "turnkey-eac-rental",
                        "self-setup-diy",
                        "9sqm-shell-scheme"
                    ],
                    "description": "Setup mode (default \"turnkey-eac-rental\")"
                },
                "needsGraphicDesignHelp": {
                    "type": "boolean",
                    "description": "Set true to include Logo-to-Print Graphic Layout ($295 per 10x10)"
                }
            }
        }
    },
    {
        "name": "request_3d_cad_quote",
        "title": "Submit Custom 3D CAD Booth Quote Request",
        "description": "Submit a custom 3D CAD rendering and booth quote request to the NXT Stage engineering desk and return an NXT-XXXXXX tracking code. Only call when the user explicitly provides verified contact details and asks to submit a quote request.",
        "annotations": {
            "title": "Submit Custom 3D CAD Booth Quote Request",
            "readOnlyHint": false,
            "destructiveHint": false,
            "idempotentHint": false,
            "openWorldHint": true
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "contactName",
                "companyName",
                "contactEmail",
                "contactPhone",
                "venueName",
                "targetMoveIn"
            ],
            "properties": {
                "contactName": {
                    "type": "string",
                    "description": "Exhibitor full name"
                },
                "companyName": {
                    "type": "string",
                    "description": "Company or brand name"
                },
                "contactEmail": {
                    "type": "string",
                    "description": "Work email address"
                },
                "contactPhone": {
                    "type": "string",
                    "description": "Direct phone number (at least 7 digits)"
                },
                "venueName": {
                    "type": "string",
                    "description": "Trade show and convention center name (e.g. \"CES 2027 — LVCC, Las Vegas\")"
                },
                "targetMoveIn": {
                    "type": "string",
                    "description": "Target move-in date (YYYY-MM-DD, e.g. \"2027-01-04\")"
                },
                "boothSlug": {
                    "type": "string",
                    "description": "Optional booth package slug (e.g. the-nxt-boutique-10x10, the-nxt-pavilion-20x30)"
                },
                "requestedBooth": {
                    "type": "string",
                    "description": "Booth package or custom footprint description"
                },
                "boothNumber": {
                    "type": "string",
                    "description": "Assigned booth number or \"TBD\""
                },
                "includeTurnkeyLogistics": {
                    "type": "boolean",
                    "description": "Set true (default) to include round-trip freight + EAC setup/teardown crew in scope"
                },
                "additionalNotes": {
                    "type": "string",
                    "description": "Optional booth layout notes, TV count, open sides, or shelving/color preferences"
                }
            }
        }
    },
    {
        "name": "submit_express_brief",
        "title": "Submit Custom Architectural Concept or Multi-Render RFQ Brief",
        "description": "Submit a custom architectural booth brief or multi-render AI concept RFQ (up to 6 reference image/PDF URLs) when the buyer wants a bespoke build outside standard catalog SKUs.",
        "annotations": {
            "title": "Submit Custom Architectural Brief",
            "readOnlyHint": false,
            "destructiveHint": false,
            "idempotentHint": false,
            "openWorldHint": true
        },
        "inputSchema": {
            "type": "object",
            "required": [
                "contactEmail",
                "rawBrief"
            ],
            "properties": {
                "contactEmail": {
                    "type": "string",
                    "description": "Exhibitor work email"
                },
                "companyName": {
                    "type": "string",
                    "description": "Company or brand name"
                },
                "scopeType": {
                    "type": "string",
                    "enum": [
                        "custom-ai-concept",
                        "shell-scheme-graphics",
                        "compare-stock-vs-custom"
                    ]
                },
                "rawBrief": {
                    "type": "string",
                    "description": "Show name, booth size, and custom design requirements"
                },
                "attachmentUrls": {
                    "type": "array",
                    "items": {
                        "type": "string"
                    },
                    "description": "Optional public URLs to up to 6 concept renders or floorplan PDFs"
                }
            }
        }
    }
];
export const EMBEDDED_RESOURCES = [
    {
        "uri": "nxtstage://catalog/booths",
        "name": "nxtstage-booth-fleet",
        "title": "NXT Stage Modular Booth Fleet (Inline, Linear & Island Packages)",
        "description": "Complete JSON catalog of flat-rate rental and 2.0x purchase-to-own modular booth packages, crated weights, billable CWT, and wall specifications.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://catalog/displays-and-swag",
        "name": "nxtstage-displays-and-swag",
        "title": "NXT Stage Buy-and-Keep Displays, 9 sqm Shell-Scheme & Event Swag Catalog",
        "description": "All custom-printed SEG lightboxes, 9 sqm shell-scheme kits, over-table headers, anti-slip floor decals, rigid Gatorboard signs, banners, and branded event swag packs with variants and 15% bundle math.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://venues/drayage-and-union-rules",
        "name": "us-convention-center-drayage-rules",
        "title": "US Convention Center CWT Drayage Rates & Union Rules",
        "description": "Freeman/GES material handling rates per 100 lb CWT, 500W electrical costs, union locals, DIY hand-carry setup rules, and marshaling yard notes across major US halls.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://compliance/eac-nfpa701-scope",
        "name": "eac-nfpa701-compliance-and-scope",
        "title": "EAC Insurance, NFPA-701 Flame Certificates & Procurement Scope Boundary",
        "description": "Official verification of independent EAC status, $2M/$5M COI filing, NFPA-701 flame certificates, print cutoffs, payment methods, and out-of-scope venue exclusives.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://tradeshows/hall-specs-and-proof",
        "name": "us-tradeshow-hall-specs-and-proof",
        "title": "US Trade Show Hall Zones, Mandatory Host Fees & Verified 3D-vs-Live Case Studies",
        "description": "Ground-truth convention hall availability zones, organizer mandatory host fees, venue ceiling/DIY setup limits, and side-by-side 72-hour 3D CAD vs. delivered show-floor build proof.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://prepress/artwork-bleed-specs",
        "name": "nxtstage-prepress-artwork-bleed-specs",
        "title": "Prepress Print Canvas, Bleed, Safe-Zone, DPI & CMYK Specifications",
        "description": "Deterministic prepress artwork rules across modular SIP wall panels, 9 sqm (95x234 cm) shell-scheme infills, backlit SEG lightboxes, over-table headers, anti-slip floor decals, rigid Gatorboard signs, and event swag.",
        "mimeType": "application/json"
    },
    {
        "uri": "nxtstage://guides/first-time-forms-and-glossary",
        "name": "first-time-exhibitor-forms-and-glossary",
        "title": "First-Time Exhibitor 10 Portal Forms Decoder, EAC Cheat-Card & 25-Term Glossary",
        "description": "Machine-readable walkthrough of all 10 Freeman/GES show forms (Exhibitor COI vs. EAC COI, 500W Center-Backwall electrical rule, Advance Warehouse vs. Direct, MHA vs. VICS BOL) plus 25 plain-English trade show terms.",
        "mimeType": "application/json"
    },
    {
        "uri": "ui://nxtstage/booth-explorer-v1.html",
        "name": "nxtstage-booth-explorer-ui",
        "title": "NXT Stage Interactive Booth, TCO, Display Bundle & Floor-Proof Explorer",
        "description": "Interactive MCP App visual card rendering 3D CAD vs. live show-floor proofs, 1.0x rental vs. 2.0x purchase toggles, 15% display bundle math, CWT drayage savings, and backward production schedules.",
        "mimeType": "text/html;profile=mcp-app",
        "_meta": {
            "ui": {
                "domain": "https://nxtstage.biz",
                "csp": {
                    "connectDomains": [],
                    "resourceDomains": [
                        "https://nxtstage.biz"
                    ]
                },
                "prefersBorder": true
            },
            "openai/ui": {
                "availableDisplayModes": [
                    "inline"
                ]
            },
            "openai/widgetDomain": "https://nxtstage.biz",
            "openai/widgetDescription": "Interactive 3D CAD & live show-floor booth cards, DIY-vs-turnkey TCO comparison, display bundle calculator, CWT drayage savings, and show production timelines.",
            "openai/widgetPrefersBorder": true,
            "openai/widgetCSP": {
                "connect_domains": [],
                "resource_domains": [
                    "https://nxtstage.biz"
                ],
                "redirect_domains": [
                    "https://nxtstage.biz"
                ]
            }
        }
    }
];
export const EMBEDDED_PROMPTS = [
    {
        "name": "plan-turnkey-booth-budget",
        "title": "Plan Turnkey US Trade Show Booth & Drayage Budget",
        "description": "Build an itemized CFO budget comparing rental vs. purchase-to-own booths, round-trip freight, EAC setup labor, and venue CWT drayage for a target US trade show.",
        "arguments": [
            {
                "name": "show",
                "description": "Trade show name or city (e.g. CES Las Vegas, Expo West Anaheim)",
                "required": true
            },
            {
                "name": "footprint",
                "description": "Booth size: 10x10, 10x20, 10x30, 20x20, or 20x30",
                "required": true
            }
        ]
    },
    {
        "name": "quote-9sqm-shell-scheme",
        "title": "Quote 9 sqm (3m x 3m) Shell-Scheme Graphics & AV Upgrade",
        "description": "Itemize 3x 95x234 cm shell-scheme infill panels (Fabric/SEG vs. Rigid Gatorboard), reception counter wrap, 55\" 4K TV + floor stand, delivery, and local EAC installation.",
        "arguments": [
            {
                "name": "show",
                "description": "Trade show name (e.g. CES 2027 Las Vegas)",
                "required": true
            }
        ]
    },
    {
        "name": "audit-drayage-and-freeman-savings",
        "title": "Compare Official Contractor Package vs. Factory-Direct EAC + CWT Drayage",
        "description": "Compare Freeman/GES turnkey rental pricing and heavy wood-crate drayage against NXT Stage flat-rate 47-lb SIP architecture.",
        "arguments": [
            {
                "name": "venueOrShow",
                "description": "Convention center or trade show name",
                "required": true
            },
            {
                "name": "footprint",
                "description": "Booth footprint (10x10, 10x20, 20x20, 20x30)",
                "required": false
            }
        ]
    },
    {
        "name": "first-time-exhibitor-survival-plan",
        "title": "First-Time Trade Show Exhibitor 10-Form Survival Plan & Spec Sheet",
        "description": "Generate a complete first-time exhibitor checklist (3 portal forms you submit vs. 7 steps NXT Stage handles), Show-Management approval diagram, and 10x10 starter kit budget.",
        "arguments": [
            {
                "name": "show",
                "description": "Target US trade show name (e.g. CES Las Vegas, Expo West)",
                "required": true
            }
        ]
    }
];
