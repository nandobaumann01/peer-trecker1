const { useState, useEffect, useCallback } = React;

const PEERS = {
  "Fasteners / Tools / Distribution": [
    { name: "Howmet Aerospace",   ticker: "NYSE: HWM",    nextEarnings: "Q1 · May 6",        query: "Howmet Aerospace investor relations earnings news" },
    { name: "LISI",               ticker: "EPA: FII",     nextEarnings: "H1 · Sep 2026",     query: "LISI Aerospace investor relations news" },
    { name: "Bossard",            ticker: "SIX: BOSN",    nextEarnings: "H1 · Aug 2026",     query: "Bossard Group aerospace investor relations news" },
    { name: "Snap-On",            ticker: "NYSE: SNA",    nextEarnings: "Q1 · Apr 17",       query: "Snap-On Tools investor relations news" },
    { name: "Diploma PLC",        ticker: "LON: DPLM",    nextEarnings: "H1 · May 2026",     query: "Diploma PLC aerospace investor relations news" },
    { name: "SFS Group",          ticker: "SIX: SFSN",    nextEarnings: "H1 · Aug 2026",     query: "SFS Group aerospace investor relations news" },
    { name: "Heico",              ticker: "NYSE: HEI",    nextEarnings: "Q2 · Jun 2026",     query: "Heico Corporation aerospace investor relations news" },
  ],
  "OEM": [
    { name: "Airbus",             ticker: "EPA: AIR",     nextEarnings: "Q1 · Apr 24",       query: "Airbus SE investor relations news orders deliveries" },
    { name: "Boeing",             ticker: "NYSE: BA",     nextEarnings: "Q1 · Apr 23",       query: "Boeing investor relations news orders deliveries" },
    { name: "Embraer",            ticker: "NYSE: ERJ",    nextEarnings: "Q1 · May 2026",     query: "Embraer investor relations news" },
    { name: "Melrose Industries", ticker: "LON: MRO",     nextEarnings: "H1 · Aug 2026",     query: "Melrose Industries GKN Aerospace investor relations news" },
    { name: "FACC",               ticker: "VIE: FACC",    nextEarnings: "FY · Jun 2026",     query: "FACC AG aerospace aerostructures investor relations news" },
  ],
  "Defence": [
    { name: "Rheinmetall",        ticker: "ETR: RHM",     nextEarnings: "Q1 · May 8",        query: "Rheinmetall investor relations defence news" },
    { name: "BAE Systems",        ticker: "LON: BA.",      nextEarnings: "IMS · May 2026",    query: "BAE Systems investor relations defence news" },
    { name: "Lockheed Martin",    ticker: "NYSE: LMT",    nextEarnings: "Q1 · Apr 22",       query: "Lockheed Martin investor relations news" },
    { name: "SAAB",               ticker: "STO: SAAB-B",  nextEarnings: "Q1 · Apr 25",       query: "SAAB AB defence aerospace investor relations news" },
    { name: "Dassault Aviation",  ticker: "EPA: AM",      nextEarnings: "H1 · Jul 2026",     query: "Dassault Aviation investor relations Rafale news" },
    { name: "Leonardo",           ticker: "BIT: LDO",     nextEarnings: "Q1 · May 2026",     query: "Leonardo SpA aerospace defence investor relations news" },
  ],
  "MRO": [
    { name: "MTU Aero Engines",   ticker: "ETR: MTX",     nextEarnings: "Q1 · May 2026",     query: "MTU Aero Engines investor relations news" },
    { name: "ST Engineering",     ticker: "SGX: S63",     nextEarnings: "Q1 · May 2026",     query: "ST Engineering aerospace MRO investor relations news" },
    { name: "Lufthansa",          ticker: "ETR: LHA",     nextEarnings: "Q1 · Apr 29",       query: "Lufthansa Technik MRO investor relations news" },
    { name: "SIA Engineering",    ticker: "SGX: S59",     nextEarnings: "FY · May 2026",     query: "SIA Engineering MRO investor relations news" },
  ],
  "Tier 1": [
    { name: "Safran",             ticker: "EPA: SAF",     nextEarnings: "Q1 rev · Apr 24",   query: "Safran SA aerospace investor relations news" },
    { name: "Thales",             ticker: "EPA: HO",      nextEarnings: "Q1 rev · Apr 2026", query: "Thales Group aerospace avionics investor relations news" },
    { name: "Senior PLC",         ticker: "LON: SNR",     nextEarnings: "H1 · Aug 2026",     query: "Senior PLC aerospace aerostructures investor relations news" },
    { name: "Latecoere",          ticker: "EPA: LAT",     nextEarnings: "FY · Apr 2026",     query: "Latecoere aerospace aerostructures investor relations news" },
    { name: "Figeac Aero",        ticker: "EPA: FGA",     nextEarnings: "FY · Sep 2026",     query: "Figeac Aero aerospace investor relations news" },
  ],
};

const SAMPLE_DATA = {
  "NYSE: HWM": {
    highlights: [
      { headline: "Q1 2026 earnings beat consensus", detail: "Revenue of $1.9B (+12% YoY) driven by strong fastener demand from commercial aero ramp. Raised FY26 guidance. Huck brand seeing record orders from European OEMs.", date: "2026-03-28", relevance: "high" },
      { headline: "New long-term supply agreement with Airbus", detail: "Multi-year contract extension for Hi-Lok and Huck fasteners across A320/A350 programs. Price escalation clauses tied to titanium indices.", date: "2026-03-15", relevance: "high" },
      { headline: "Capacity expansion in Tucson facility", detail: "$120M investment to add new forging lines for aerospace fasteners. Expected online Q3 2027.", date: "2026-02-20", relevance: "medium" },
    ],
    summary: "Strong momentum across aerospace fasteners with Huck brand demand particularly relevant to Hausmann.",
  },
  "EPA: FII": {
    highlights: [
      { headline: "FY2025 results: Aerospace division +18%", detail: "LISI Aerospace revenue reached EUR 1.2B. Fastener segment outperformed driven by narrowbody production ramp. Margin expansion to 14.2% EBIT.", date: "2026-03-12", relevance: "high" },
      { headline: "Acquisition of German specialty fastener maker", detail: "Bolt-on acquisition of a Bavarian titanium fastener specialist for EUR 45M. Adds capabilities in next-gen engine mount fasteners.", date: "2026-02-28", relevance: "high" },
      { headline: "New plant in India for aerospace fasteners", detail: "Greenfield investment near Bangalore to serve growing Asian OEM and MRO demand. Operational by H2 2027.", date: "2026-01-18", relevance: "medium" },
    ],
    summary: "LISI's aggressive fastener expansion mirrors Hausmann's growth market — useful comp for pricing and demand signals.",
  },
  "SIX: BOSN": {
    highlights: [
      { headline: "FY2025 revenue CHF 1.04B, +9% organic", detail: "Aerospace and industrial fastener distribution segment grew ahead of group average. Swiss OEM and MRO customer base expanding.", date: "2026-03-18", relevance: "high" },
      { headline: "SmartBin IoT replenishment rolled out to 3 new sites", detail: "Vendor-managed inventory system expanded at two aerospace Tier 1 facilities in Germany and one in France. Directly comparable to Hausmann's value-add offering.", date: "2026-02-10", relevance: "high" },
      { headline: "Dividend increased to CHF 6.50/share", detail: "Reflects continued cash generation. Balance sheet conservative with net debt/EBITDA below 1x.", date: "2026-03-20", relevance: "low" },
    ],
    summary: "Bossard is the closest listed comp to Hausmann — fastener distribution with VMI/IoT overlay. Strong demand signal.",
  },
  "NYSE: SNA": {
    highlights: [
      { headline: "Q4 2025 Tools Group revenue +6%", detail: "Aerospace and aviation aftermarket tools demand outpacing automotive. Commercial MRO segment cited as key growth driver.", date: "2026-02-06", relevance: "medium" },
      { headline: "New aerospace torque tool line launched", detail: "Dedicated aerospace-grade digital torque wrench range released. Targets MRO technicians at commercial carriers and OEM assembly lines.", date: "2026-01-22", relevance: "high" },
      { headline: "Share buyback extended by $500M", detail: "Reflects strong FCF generation and confidence in tool demand outlook.", date: "2026-03-01", relevance: "low" },
    ],
    summary: "Snap-On's aerospace tool demand trends are a useful proxy for MRO tooling spend relevant to Hausmann's consumable sales.",
  },
  "LON: DPLM": {
    highlights: [
      { headline: "H1 FY2026 organic growth +11%, Clarendon outperforms", detail: "Clarendon (aerospace fastener distribution) delivered double-digit organic growth for the third consecutive half. Strong demand from UK and European MRO customers.", date: "2026-03-25", relevance: "high" },
      { headline: "Peerless Aerospace integration complete", detail: "Acquired US aerospace distributor fully integrated. Cross-selling between Clarendon and Peerless customer bases underway.", date: "2026-02-14", relevance: "high" },
      { headline: "Upgraded to Buy by Morgan Stanley and Berenberg", detail: "Aerospace distribution margin expansion cited as underappreciated catalyst.", date: "2026-03-10", relevance: "low" },
    ],
    summary: "Diploma's Clarendon business is the most direct listed comp to Hausmann — strong growth confirms segment attractiveness.",
  },
  "SIX: SFSN": {
    highlights: [
      { headline: "FY2025 aerospace division revenue +14%", detail: "SFS Aerospace benefited from A320/A350 ramp and defence demand. Precision fasteners for structural assemblies saw strong volumes.", date: "2026-03-06", relevance: "high" },
      { headline: "Hoffmann Group distribution agreement extended to 2029", detail: "Aerospace tooling distribution covering DACH region. Relevant overlap with Hausmann product range.", date: "2026-02-18", relevance: "high" },
      { headline: "New precision fastener plant in Rorschach", detail: "CHF 80M investment in Swiss precision manufacturing for next-gen engine and aerostructure programs.", date: "2026-01-28", relevance: "medium" },
    ],
    summary: "SFS's aerospace fastener growth and Hoffmann distribution tie-up are direct comps for Hausmann's German market.",
  },
  "NYSE: HEI": {
    highlights: [
      { headline: "Q1 FY2026 net sales +17%, Flight Support +19%", detail: "Aerospace tools and consumables business growing within Flight Support Group. Parts distribution and repair segment outperforms.", date: "2026-02-25", relevance: "medium" },
      { headline: "Acquisition of European aerospace consumables distributor", detail: "EUR 95M acquisition of a Netherlands-based aerospace consumables distributor. Directly strengthens European MRO supply chain presence.", date: "2026-03-15", relevance: "high" },
      { headline: "Electronic Technologies Group awarded avionics repair contract", detail: "Multi-year contract with a major European carrier. Growing European aftermarket exposure.", date: "2026-02-05", relevance: "low" },
    ],
    summary: "Heico's European expansion into aerospace consumable distribution is the most direct competitive signal for Hausmann.",
  },
  "EPA: AIR": {
    highlights: [
      { headline: "March deliveries: 68 aircraft", detail: "Q1 total of 186 deliveries (+8% YoY). A320neo family at rate 58/month, targeting 75 by mid-2027. A350 at rate 9/month.", date: "2026-04-03", relevance: "high" },
      { headline: "Rate 75 readiness review passed", detail: "A320 supply chain declared ready for rate 75. Key bottleneck remains engine deliveries from CFM/P&W. Tooling demand at FALs increasing.", date: "2026-03-20", relevance: "high" },
      { headline: "Iberia FAL expansion confirmed", detail: "Second A321 FAL in Seville to begin operations in 2028. Significant tooling procurement expected.", date: "2026-03-05", relevance: "high" },
    ],
    summary: "Airbus production ramp and Iberia FAL expansion directly drive tooling and consumable demand for Hausmann's OEM customer base.",
  },
  "NYSE: BA": {
    highlights: [
      { headline: "737 MAX production at 33/month, targeting 38", detail: "Steady recovery from quality-related slowdowns. Targeting 38/month by year-end pending FAA sign-off.", date: "2026-03-25", relevance: "medium" },
      { headline: "777X certification now expected H1 2027", detail: "Further delay reduces near-term widebody tooling demand uplift. Additional airframe modifications required.", date: "2026-02-22", relevance: "low" },
      { headline: "Defence backlog grows to $66B", detail: "Strong government orders partially offsetting commercial headwinds. KC-46 and T-7A milestones achieved.", date: "2026-03-10", relevance: "low" },
    ],
    summary: "Boeing recovery is slower and more US-centric than Airbus — limited direct relevance for Hausmann's European business.",
  },
  "NYSE: ERJ": {
    highlights: [
      { headline: "FY2025 deliveries: 206 aircraft, guidance raised", detail: "Record deliveries across commercial and executive jet divisions. FY2026 guidance of 210-220 units.", date: "2026-03-05", relevance: "medium" },
      { headline: "New MRO centre in Portugal with TAP", detail: "Dedicated E2 MRO facility in Lisbon. Tooling and consumable procurement cycle to begin H2 2026.", date: "2026-01-30", relevance: "medium" },
      { headline: "Eve Air Mobility eVTOL assembly started", detail: "First production-intent aircraft underway. Several European aerospace component suppliers involved.", date: "2026-02-20", relevance: "low" },
    ],
    summary: "Embraer's European MRO expansion is a secondary demand signal; primary OEM relevance limited given LATAM/US focus.",
  },
  "LON: MRO": {
    highlights: [
      { headline: "GKN Aerospace FY2025 revenue +22% to GBP 4.1B", detail: "Strong growth across aerostructures, engine systems, and additive manufacturing. Major beneficiary of A320 and defence ramp.", date: "2026-03-12", relevance: "high" },
      { headline: "Wing programme awarded for next-gen narrowbody", detail: "Selected as wing structure supplier for an undisclosed next-generation narrowbody. Significant tooling investment planned.", date: "2026-02-25", relevance: "high" },
      { headline: "Powder metallurgy plant expansion in Birmingham", detail: "GBP 150M investment in engine component capacity. Increases demand for precision tooling and specialty consumables.", date: "2026-01-15", relevance: "medium" },
    ],
    summary: "Melrose/GKN Aerospace is a major Tier 1 aerostructures player with growing tooling and consumable procurement — high relevance for Hausmann.",
  },
  "VIE: FACC": {
    highlights: [
      { headline: "FY2025 revenue EUR 895M, +13% YoY", detail: "Strong demand for nacelles, thrust reversers, and interior components. A320neo and A220 programs driving volume growth.", date: "2026-03-20", relevance: "medium" },
      { headline: "Long-term Airbus supply agreement extended to 2032", detail: "Multi-program contract covering A320/A321 nacelle components. Revenue visibility significantly improved.", date: "2026-01-28", relevance: "high" },
      { headline: "New composite plant in Ried — EUR 60M", detail: "Expanding CFRP manufacturing capacity. Increases specialised tooling demand for composite processing.", date: "2026-02-10", relevance: "medium" },
    ],
    summary: "FACC's composites growth and Airbus contract extension signal sustained OEM aerostructure demand in Central Europe.",
  },
  "ETR: RHM": {
    highlights: [
      { headline: "Record order backlog of EUR 55B", detail: "European rearmament driving unprecedented demand. Revenue guidance raised to EUR 12B for FY26.", date: "2026-03-30", relevance: "medium" },
      { headline: "Eurofighter upgrade contract EUR 1.2B", detail: "Radar and avionics upgrades on German/Spanish Eurofighter fleet. Multi-year tooling and MRO implications for military air bases.", date: "2026-02-10", relevance: "high" },
      { headline: "New munitions factory in Lithuania — EUR 500M", detail: "Part of European defence industrial ramp. Defence procurement spend accelerating across the continent.", date: "2026-03-15", relevance: "low" },
    ],
    summary: "European defence ramp drives increased MRO tooling demand at military air bases — a growing segment for Hausmann.",
  },
  "LON: BA.": {
    highlights: [
      { headline: "FY2025 order intake GBP 37.7B, backlog record GBP 78B", detail: "Strong demand across air, maritime and land defence. Typhoon and F-35 support contracts extended.", date: "2026-02-20", relevance: "medium" },
      { headline: "Typhoon sustainment contract from Saudi Arabia", detail: "Multi-year MRO contract covering tooling, consumables, and technical support. Significant aftermarket spend implications.", date: "2026-03-08", relevance: "high" },
      { headline: "US Army SHORAD air defence contract won", detail: "Diversified revenue base reduces reliance on European budgets alone.", date: "2026-01-22", relevance: "low" },
    ],
    summary: "BAE's Typhoon and F-35 sustainment drive long-cycle MRO tooling procurement relevant to Hausmann's defence aftermarket ambitions.",
  },
  "NYSE: LMT": {
    highlights: [
      { headline: "Q4 2025 revenue $18.7B, F-35 deliveries on track", detail: "147 F-35 deliveries in 2025. 2026 guidance of 156 jets. Sustainment revenues growing as global F-35 fleet ages.", date: "2026-01-28", relevance: "low" },
      { headline: "Sikorsky CH-53K selected by Germany", detail: "Heavy lift helicopter replacement contract. MRO and tooling procurement tied to European-based aircraft.", date: "2026-02-15", relevance: "medium" },
      { headline: "Space segment cost overruns on next-gen interceptor", detail: "Non-core relative to aerospace MRO tooling market. Schedule delays announced.", date: "2026-03-05", relevance: "low" },
    ],
    summary: "Lockheed's European F-35 and helicopter fleet growth creates secondary MRO tooling demand; less direct than European primes.",
  },
  "STO: SAAB-B": {
    highlights: [
      { headline: "FY2025 order intake SEK 97B, +38% YoY", detail: "European rearmament driving record bookings across Gripen, air defence, and surveillance. Backlog covers 4+ years of revenue.", date: "2026-02-14", relevance: "medium" },
      { headline: "Gripen E production rate increasing at Linköping", detail: "Expanded tooling capacity required for accelerated deliveries to Sweden and Brazil. Aftermarket growth embedded in support contracts.", date: "2026-03-01", relevance: "high" },
      { headline: "New electronic warfare R&D centre in Järfälla", detail: "SEK 2B investment. Growing share of software-defined systems increases precision calibration tooling demand.", date: "2026-01-20", relevance: "medium" },
    ],
    summary: "SAAB's production ramp signals increasing MRO tooling demand at Scandinavian military facilities.",
  },
  "EPA: AM": {
    highlights: [
      { headline: "FY2025 Rafale deliveries: 42 aircraft — record", detail: "Record export deliveries across Greece, UAE, Indonesia, and France. Production rate increase to 4/month planned for 2027.", date: "2026-03-10", relevance: "medium" },
      { headline: "Rafale F5 standard confirmed — EUR 5B MoD contract", detail: "Next-generation Rafale with new radar and stealth upgrades. Long-duration support contracts embedded.", date: "2026-02-18", relevance: "medium" },
      { headline: "Falcon 10X first delivery expected H2 2026", detail: "New ultra-long-range business jet entering service. Multiple European Tier 2 aerostructure suppliers involved.", date: "2026-01-25", relevance: "low" },
    ],
    summary: "Dassault's Rafale production ramp creates MRO tooling demand at French military and export customer bases.",
  },
  "BIT: LDO": {
    highlights: [
      { headline: "FY2025 revenues EUR 17.8B, +11% — defence leads", detail: "Helicopters, electronics, and cybersecurity all grew double-digit. Order backlog at EUR 43B.", date: "2026-03-14", relevance: "medium" },
      { headline: "AW249 attack helicopter enters Italian Army service", detail: "First deliveries mark start of multi-decade sustainment. MRO tooling and consumable contracts embedded in support agreement.", date: "2026-02-28", relevance: "high" },
      { headline: "JV with Airbus on European Medium Helicopter programme", detail: "Combined procurement of manufacturing and MRO tooling expected across the programme lifetime.", date: "2026-01-30", relevance: "high" },
    ],
    summary: "Leonardo's helicopter programmes and European defence growth drive MRO tooling demand across Italian and export military bases.",
  },
  "ETR: MTX": {
    highlights: [
      { headline: "GTF MRO capacity doubled at Hannover", detail: "Major expansion of geared turbofan overhaul capacity. New shop expected to handle 300+ engines/year by 2028. Direct tooling procurement cycle beginning.", date: "2026-03-22", relevance: "high" },
      { headline: "FY2025 revenue +15% to EUR 7.8B", detail: "MRO segment drove growth with commercial aftermarket demand exceeding expectations. Order backlog at all-time high EUR 27B.", date: "2026-02-28", relevance: "medium" },
      { headline: "New MRO JV in Poland with LOT", detail: "Central European engine overhaul hub — new tooling procurement market opening up for regional distributors.", date: "2026-02-05", relevance: "high" },
    ],
    summary: "MTU's MRO expansion in Germany and Poland are direct addressable markets for Hausmann's tooling distribution.",
  },
  "SGX: S63": {
    highlights: [
      { headline: "FY2025 revenue SGD 11.4B, Aerospace MRO +17%", detail: "Commercial aircraft MRO demand robust driven by Asian carrier fleet growth. Tooling and consumables procurement expanding.", date: "2026-02-26", relevance: "medium" },
      { headline: "New A320neo MRO centre in Toulouse with Airbus", detail: "European footprint expansion adds to Hausmann's potential customer base in France.", date: "2026-03-12", relevance: "high" },
      { headline: "EUR 180M defence electronics contract with European NATO member", detail: "Aerospace electronics MRO growing alongside defence work.", date: "2026-01-18", relevance: "low" },
    ],
    summary: "ST Engineering's Toulouse MRO expansion adds a new European aerospace customer for consumable and tooling distribution.",
  },
  "ETR: LHA": {
    highlights: [
      { headline: "Lufthansa Technik revenue EUR 5.2B in 2025, +18%", detail: "Component services and base maintenance grew fastest. New long-term contracts with Ryanair and Turkish Airlines signed.", date: "2026-03-07", relevance: "high" },
      { headline: "Hamburg MRO campus expansion EUR 300M", detail: "New widebody hangar and component overhaul centre under construction. Opening Q1 2028. Tooling procurement already underway.", date: "2026-02-22", relevance: "high" },
      { headline: "Airline group Q1 impacted by fuel costs", detail: "Technik division unaffected — structural demand for MRO services remains strong.", date: "2026-04-01", relevance: "low" },
    ],
    summary: "Lufthansa Technik's Hamburg expansion is one of the largest near-term MRO tooling procurement opportunities in Hausmann's home market.",
  },
  "SGX: S59": {
    highlights: [
      { headline: "H1 FY2026 revenue SGD 612M, +9%", detail: "Line maintenance and engine overhaul segments led growth. Singapore Changi utilisation at 94%.", date: "2026-02-14", relevance: "low" },
      { headline: "A350 heavy maintenance approval obtained", detail: "SIA Engineering now certified for A350 heavy checks. Dedicated tooling kit procurement of ~SGD 15M planned.", date: "2026-03-01", relevance: "medium" },
      { headline: "Trent XWB overhaul JV with Rolls-Royce", detail: "50/50 JV for Asia-Pacific engine MRO. First engine intake expected 2027.", date: "2026-01-25", relevance: "low" },
    ],
    summary: "SIA Engineering is primarily APAC-focused; useful MRO market size and pricing benchmark rather than direct comp.",
  },
  "EPA: SAF": {
    highlights: [
      { headline: "LEAP engine delivery target raised to 2,200", detail: "Supply chain stabilising. Increased tooling requirements at CFM assembly sites in Villaroche and Evendale.", date: "2026-03-18", relevance: "high" },
      { headline: "Landing gear MRO network expansion", detail: "New facility in Singapore and expansion in Molsheim, France. Significant tooling procurement cycle expected over 2026-2028.", date: "2026-02-25", relevance: "high" },
      { headline: "Cabin division retained after strategic review", detail: "Confirms investment in cabin tooling and assembly equipment continues.", date: "2026-01-30", relevance: "low" },
    ],
    summary: "Safran's engine ramp and MRO expansion create direct tooling demand in Hausmann's home geography.",
  },
  "EPA: HO": {
    highlights: [
      { headline: "FY2025 order intake EUR 31B, backlog EUR 52B", detail: "Defence & Security and Aerospace divisions both grew double-digit. AESA radar and avionics upgrades driving long-cycle procurement.", date: "2026-02-26", relevance: "medium" },
      { headline: "FlytX avionics suite wins 3 new European airline customers", detail: "Modern avionics platform selected by three European short-haul carriers. MRO tooling programmes attached to each contract.", date: "2026-03-18", relevance: "high" },
      { headline: "EUR 400M R&D investment in quantum sensing for defence", detail: "Long-term technology bet; near-term impact limited.", date: "2026-01-20", relevance: "low" },
    ],
    summary: "Thales' avionics growth drives MRO tooling demand at airline and military MRO facilities across Europe.",
  },
  "LON: SNR": {
    highlights: [
      { headline: "FY2025 revenue GBP 1.06B, Aerospace +16%", detail: "Fluid systems, actuation, and aerostructure divisions all grew. A320 and defence ramp cited as primary drivers.", date: "2026-03-06", relevance: "high" },
      { headline: "New A220 wing component contract with Airbus Mirabel", detail: "Long-term supply for A220 wing fixed leading edge. Assembly and tooling investment of GBP 25M planned.", date: "2026-02-12", relevance: "high" },
      { headline: "Non-core US industrial business divested for GBP 85M", detail: "Confirms pure-play aerospace positioning. Proceeds reinvested into aerospace capacity.", date: "2026-01-28", relevance: "medium" },
    ],
    summary: "Senior PLC is a pure-play European aerospace Tier 1 with growing demand for precision tooling across its aerostructure facilities.",
  },
  "EPA: LAT": {
    highlights: [
      { headline: "FY2025 revenue EUR 416M, +8% — turnaround on track", detail: "Aerostructures and electrical systems both grew. EBITDA margin improved to 9.2% from 6.8%. Debt refinancing completed Q4 2025.", date: "2026-03-25", relevance: "medium" },
      { headline: "New fuselage panel contract for A320 family", detail: "Long-term supply for aft fuselage panels. Annual volumes increasing with Airbus ramp. Tooling investment of EUR 18M underway.", date: "2026-02-08", relevance: "high" },
      { headline: "Electrical wiring harness business sold to Safran for EUR 105M", detail: "Allows focus on aerostructures and improves capital allocation.", date: "2026-01-14", relevance: "medium" },
    ],
    summary: "Latecoere's aerostructure recovery and Airbus fuselage ramp are indirect demand signals for structural assembly tooling.",
  },
  "EPA: FGA": {
    highlights: [
      { headline: "H1 FY2025/26 revenue EUR 218M, +11%", detail: "Structural component volumes increasing with A320 and A350 ramp. Lot Acceptance Tooling renewals contributing to revenues.", date: "2026-02-18", relevance: "high" },
      { headline: "New titanium machining centre in Figeac — EUR 30M", detail: "5-axis titanium machining expansion. Requires high-spec cutting tools and consumables — direct procurement category for Hausmann.", date: "2026-03-04", relevance: "high" },
      { headline: "Debt covenant waiver obtained for 12 months", detail: "Leverage remains elevated post-COVID. Balance sheet risk to monitor; does not impact operational demand signals.", date: "2026-01-30", relevance: "low" },
    ],
    summary: "Figeac Aero's titanium machining expansion is a direct signal for cutting tool and consumable demand in the French aerospace supply chain.",
  },
};

const CATEGORY_COLORS = {
  "Fasteners / Tools / Distribution": "#D4763A",
  "OEM":      "#2B6CB0",
  "Defence":  "#7C3F3F",
  "MRO":      "#2D8659",
  "Tier 1":   "#7C5CBF",
};

const CATEGORY_ICONS = {
  "Fasteners / Tools / Distribution": "⚙️",
  "OEM":      "✈️",
  "Defence":  "🛡️",
  "MRO":      "🔧",
  "Tier 1":   "🏭",
};

function daysAgo(iso) {
  if (!iso) return null;
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (diff === 0) return "today";
  if (diff === 1) return "1d ago";
  return `${diff}d ago`;
}

function YTDBadge({ value, loading }) {
  if (loading) return (
    <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", padding: "2px 7px", borderRadius: "4px", color: "#3A5A7A", background: "#0A1A2A", animation: "pulse 1.2s infinite" }}>
      ··· YTD
    </span>
  );
  if (!value) return null;
  const positive = value.startsWith("+");
  const negative = value.startsWith("-");
  return (
    <span style={{
      fontFamily: "IBM Plex Mono", fontSize: "10px", fontWeight: 600,
      padding: "2px 7px", borderRadius: "4px",
      color:      positive ? "#4CAF82" : negative ? "#CF6679" : "#888",
      background: positive ? "#4CAF8218" : negative ? "#CF667918" : "#ffffff08",
    }}>{value} YTD</span>
  );
}

const STALE_DAYS = 7;
const STOCK_STALE_HOURS = 24;

function isStale(fetchedAt) {
  if (!fetchedAt) return true;
  return (Date.now() - new Date(fetchedAt).getTime()) > STALE_DAYS * 86400000;
}
function isStockStale(ts) {
  if (!ts) return true;
  return (Date.now() - new Date(ts).getTime()) > STOCK_STALE_HOURS * 3600000;
}

// Fetch YTD for a small batch of companies in one API call
async function fetchStockBatch(companies) {
  const list = companies.map((c) => `${c.name} | ${c.ticker}`).join("\n");
  const res = await fetch("/api/claude", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ companies }),
});
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 800,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [{
        role: "user",
        content: `Search the web for the year-to-date 2026 stock performance (% change since Jan 1 2026) for these companies:

${list}

Respond ONLY with valid JSON, no markdown:
{"results":[{"ticker":"NYSE: HWM","ytd":"+8.4%"},{"ticker":"EPA: FII","ytd":"-2.1%"},...]}

Use the exact ticker strings as given. Set ytd to null if unavailable.`,
      }],
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const text = data.content?.map((b) => b.type === "text" ? b.text : "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  const map = {};
  (parsed.results || []).forEach((r) => { if (r.ticker && r.ytd) map[r.ticker] = r.ytd; });
  return map;
}

// Fetch all stocks in batches of 6
async function fetchAllStockYTD() {
  const allCompanies = Object.values(PEERS).flat();
  const batchSize = 6;
  const result = {};
  for (let i = 0; i < allCompanies.length; i += batchSize) {
    const batch = allCompanies.slice(i, i + batchSize);
    try {
      const batchResult = await fetchStockBatch(batch);
      Object.assign(result, batchResult);
    } catch (e) { /* skip failed batch */ }
    if (i + batchSize < allCompanies.length) await new Promise((r) => setTimeout(r, 800));
  }
  return result;
}

async function callAPI(company) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ company }),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  return await res.json();
}


async function fetchNewsForCompany(company, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try { return await callAPI(company); }
    catch (e) {
      if (attempt === retries) throw e;
      await new Promise((r) => setTimeout(r, 3000 * (attempt + 1)));
    }
  }
}

export default function PeerTracker() {
  const [newsData, setNewsData]               = useState(SAMPLE_DATA);
  const [loading, setLoading]                 = useState({});
  const [stockLoading, setStockLoading]       = useState(false);
  const [stockStatus, setStockStatus]         = useState(""); // debug message
  const [activeCategory, setActiveCategory]   = useState(null);
  const [expandedCompany, setExpandedCompany] = useState(null);
  const [refreshingAll, setRefreshingAll]     = useState(false);
  const [autoProgress, setAutoProgress]       = useState(null);

  const applyStockYTD = useCallback((ytdMap) => {
    const entries = Object.entries(ytdMap).filter(([, v]) => v && v !== "null");
    if (entries.length === 0) { setStockStatus("⚠ No YTD values returned"); return; }
    setStockStatus(`✓ ${entries.length} YTD values loaded`);
    setNewsData((prev) => {
      const next = { ...prev, __stockFetchedAt__: new Date().toISOString() };
      entries.forEach(([ticker, ytd]) => {
        next[ticker] = { ...(next[ticker] || {}), stockYTD: ytd };
      });
      window.storage.set("peer-tracker-v4", JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const runStockFetch = useCallback(async () => {
    setStockLoading(true);
    setStockStatus("Fetching…");
    try {
      const ytdMap = await fetchAllStockYTD();
      applyStockYTD(ytdMap);
    } catch (e) {
      setStockStatus(`Error: ${e.message}`);
    }
    setStockLoading(false);
  }, [applyStockYTD]);

  useEffect(() => {
    (async () => {
      // 1. Load cached data
      let base = { ...SAMPLE_DATA };
      try {
        const stored = await window.storage.get("peer-tracker-v4");
        if (stored?.value) base = { ...SAMPLE_DATA, ...JSON.parse(stored.value) };
      } catch (e) {}
      setNewsData(base);

      // 2. Fetch real stock YTD prices
      if (isStockStale(base.__stockFetchedAt__)) await runStockFetch();
      else setStockStatus("✓ Stocks cached");

      // 3. Fetch news for stale companies
      const allCompanies = Object.values(PEERS).flat();
      const toFetch = allCompanies.filter((c) => isStale(base[c.ticker]?.fetchedAt));
      if (toFetch.length === 0) return;

      let done = 0;
      setAutoProgress(`0 / ${toFetch.length}`);
      for (const company of toFetch) {
        setLoading((p) => ({ ...p, [company.ticker]: true }));
        try {
          const result = await fetchNewsForCompany(company);
          setNewsData((prev) => {
            const existing = prev[company.ticker] || {};
            const next = { ...prev, [company.ticker]: { ...existing, ...result, fetchedAt: new Date().toISOString() } };
            window.storage.set("peer-tracker-v4", JSON.stringify(next)).catch(() => {});
            return next;
          });
        } catch (e) {}
        setLoading((p) => ({ ...p, [company.ticker]: false }));
        done++;
        setAutoProgress(done < toFetch.length ? `${done} / ${toFetch.length}` : null);
        await new Promise((r) => setTimeout(r, 1200));
      }
    })();
  }, [runStockFetch]);

  const fetchNews = useCallback(async (company) => {
    const key = company.ticker;
    setLoading((p) => ({ ...p, [key]: true }));
    try {
      const result = await fetchNewsForCompany(company);
      setNewsData((prev) => {
        const existing = prev[key] || {};
        const next = { ...prev, [key]: { ...existing, ...result, fetchedAt: new Date().toISOString() } };
        window.storage.set("peer-tracker-v4", JSON.stringify(next)).catch(() => {});
        return next;
      });
    } catch (e) {}
    setLoading((p) => ({ ...p, [key]: false }));
  }, []);

  const refreshAll = useCallback(async () => {
    setRefreshingAll(true);
    await runStockFetch();
    for (const company of Object.values(PEERS).flat()) {
      await fetchNews(company);
      await new Promise((r) => setTimeout(r, 1200));
    }
    setRefreshingAll(false);
  }, [fetchNews, runStockFetch]);

  const resetToSample = async () => {
    setNewsData(SAMPLE_DATA);
    setStockStatus("");
    window.storage.set("peer-tracker-v4", JSON.stringify(SAMPLE_DATA)).catch(() => {});
  };

  const categories         = Object.keys(PEERS);
  const filteredCategories = activeCategory ? [activeCategory] : categories;
  const totalCompanies     = Object.values(PEERS).flat().length;
  const liveCount          = Object.values(newsData).filter((d) => d?.fetchedAt && !isStale(d.fetchedAt)).length;
  const highRelCount       = Object.values(newsData).filter((d) => d?.highlights?.some((h) => h.relevance === "high")).length;
  const anyAutoLoading     = autoProgress !== null || stockLoading;
  const stockLiveCount     = Object.values(newsData).filter((d) => d?.stockYTD).length;

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', system-ui, sans-serif", background: "#0D0F12", color: "#E8E6E1", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>

      {/* Status banner */}
      {(anyAutoLoading || stockStatus) && (
        <div style={{ background: "#0A1A2A", borderBottom: "1px solid #1A3050", padding: "8px 32px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {(stockLoading || autoProgress) && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#3A7ABF", animation: "pulse 1.2s infinite", flexShrink: 0 }} />}
          {stockLoading && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#3A7ABF" }}>Fetching live YTD stock prices…</span>}
          {autoProgress && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#3A7ABF" }}>News: {autoProgress} updated</span>}
          {stockStatus && !stockLoading && (
            <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: stockStatus.startsWith("✓") ? "#2D8659" : "#8B4444" }}>{stockStatus}</span>
          )}
        </div>
      )}

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1E2128", padding: "28px 32px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
              <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", fontWeight: 500, color: "#D4763A", letterSpacing: "2px", textTransform: "uppercase" }}>Amboro Capital</span>
              <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#D4763A" }} />
              <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase" }}>Project Air</span>
            </div>
            <h1 style={{ fontSize: "26px", fontWeight: 300, margin: "8px 0 0", letterSpacing: "-0.3px", color: "#F5F3EF" }}>Peer News Tracker</h1>
            <p style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#444", margin: "6px 0 0" }}>
              {liveCount}/{totalCompanies} news live · {stockLiveCount}/{totalCompanies} YTD loaded · {highRelCount} high-relevance
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button onClick={resetToSample} style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", padding: "7px 14px", background: "transparent", border: "1px solid #2A2D35", color: "#777", borderRadius: "6px", cursor: "pointer" }}>Reset</button>
            <button onClick={runStockFetch} disabled={stockLoading || refreshingAll} style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", padding: "7px 14px", background: "transparent", border: `1px solid ${stockLoading ? "#1A2A3A" : "#2A4A6A"}`, color: stockLoading ? "#333" : "#3A7ABF", borderRadius: "6px", cursor: stockLoading ? "default" : "pointer" }}>
              {stockLoading ? "···" : "↻ Stocks"}
            </button>
            <button onClick={refreshAll} disabled={refreshingAll || anyAutoLoading} style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", fontWeight: 500, padding: "7px 18px", background: (refreshingAll || anyAutoLoading) ? "#1A1C22" : "#D4763A", border: "none", color: (refreshingAll || anyAutoLoading) ? "#555" : "#0D0F12", borderRadius: "6px", cursor: (refreshingAll || anyAutoLoading) ? "default" : "pointer", letterSpacing: "0.5px" }}>
              {refreshingAll ? "Refreshing…" : "↻ Refresh All"}
            </button>
          </div>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "20px", flexWrap: "wrap" }}>
          <button onClick={() => setActiveCategory(null)} style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", padding: "5px 14px", background: !activeCategory ? "#1E2128" : "transparent", border: `1px solid ${!activeCategory ? "#2A2D35" : "#1A1C22"}`, color: !activeCategory ? "#E8E6E1" : "#555", borderRadius: "20px", cursor: "pointer" }}>
            All ({totalCompanies})
          </button>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(activeCategory === cat ? null : cat)} style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", padding: "5px 14px", background: activeCategory === cat ? CATEGORY_COLORS[cat] + "18" : "transparent", border: `1px solid ${activeCategory === cat ? CATEGORY_COLORS[cat] + "44" : "#1A1C22"}`, color: activeCategory === cat ? CATEGORY_COLORS[cat] : "#555", borderRadius: "20px", cursor: "pointer" }}>
              {CATEGORY_ICONS[cat]} {cat} ({PEERS[cat].length})
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "24px 32px" }}>
        {filteredCategories.map((cat) => (
          <div key={cat} style={{ marginBottom: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
              <div style={{ width: "3px", height: "16px", background: CATEGORY_COLORS[cat], borderRadius: "2px" }} />
              <h2 style={{ fontSize: "12px", fontWeight: 600, margin: 0, color: "#777", letterSpacing: "1px", textTransform: "uppercase" }}>{cat}</h2>
            </div>

            {PEERS[cat].map((company) => {
              const key             = company.ticker;
              const data            = newsData[key];
              const isLoading       = loading[key];
              const isExpanded      = expandedCompany === key;
              const hasHighRel      = data?.highlights?.some((h) => h.relevance === "high");
              const displayEarnings = data?.nextEarnings || company.nextEarnings;
              const live            = data?.fetchedAt && !isStale(data.fetchedAt);

              return (
                <div key={key} style={{ background: isExpanded ? "#12141A" : "transparent", borderRadius: "8px", marginBottom: "1px" }}>
                  <div
                    onClick={() => setExpandedCompany(isExpanded ? null : key)}
                    onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.background = "#12141A"; }}
                    onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.background = "transparent"; }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 16px", cursor: "pointer", borderRadius: "8px", gap: "8px" }}
                  >
                    {/* Left */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, minWidth: 0, flexWrap: "wrap" }}>
                      <span style={{ fontSize: "14px", fontWeight: 500, color: "#F0EDE8", whiteSpace: "nowrap" }}>{company.name}</span>
                      <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", color: "#3A4050" }}>{company.ticker}</span>
                      {hasHighRel && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "9px", fontWeight: 600, padding: "2px 7px", background: "#D4763A20", color: "#D4763A", borderRadius: "10px", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>HIGH REL.</span>}
                      <YTDBadge value={data?.stockYTD} loading={stockLoading && !data?.stockYTD} />
                    </div>
                    {/* Right */}
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
                      {displayEarnings && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", color: "#3A5A7A", whiteSpace: "nowrap" }}>📅 {displayEarnings}</span>}
                      {data && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", color: live ? "#2A5A3A" : "#333" }}>{data.highlights?.length} items · {live ? daysAgo(data.fetchedAt) : "sample"}</span>}
                      <button
                        onClick={(e) => { e.stopPropagation(); fetchNews(company); }}
                        disabled={isLoading}
                        style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", padding: "4px 10px", background: "transparent", border: `1px solid ${isLoading ? "#1A1C22" : "#2A2D35"}`, color: isLoading ? "#3A7ABF" : "#666", borderRadius: "5px", cursor: isLoading ? "default" : "pointer", minWidth: "50px", textAlign: "center" }}
                      >{isLoading ? "···" : "↻"}</button>
                      <span style={{ fontSize: "11px", color: "#333", transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</span>
                    </div>
                  </div>

                  {isExpanded && data && (
                    <div style={{ padding: "4px 16px 18px 16px" }}>
                      <div style={{ background: "#181A20", borderRadius: "6px", padding: "10px 14px", marginBottom: "14px", borderLeft: `2px solid ${CATEGORY_COLORS[cat]}44` }}>
                        {data.summary && <p style={{ fontSize: "12px", color: "#999", margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>{data.summary}</p>}
                        <div style={{ display: "flex", gap: "20px", marginTop: data.summary ? "8px" : 0, flexWrap: "wrap" }}>
                          <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#444" }}>YTD: <YTDBadge value={data.stockYTD} loading={stockLoading && !data.stockYTD} /></span>
                          {displayEarnings && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "11px", color: "#444" }}>Next report: <span style={{ color: "#3A6B9A" }}>{displayEarnings}</span></span>}
                          {!live && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", color: "#2A4A2A" }}>sample data — click ↻ to fetch live</span>}
                        </div>
                      </div>
                      {data.highlights?.map((h, i) => (
                        <div key={i} style={{ display: "flex", gap: "10px", padding: "8px 0", borderTop: i > 0 ? "1px solid #181A20" : "none" }}>
                          <div style={{ width: "7px", height: "7px", borderRadius: "50%", marginTop: "5px", flexShrink: 0, background: h.relevance === "high" ? "#D4763A" : h.relevance === "medium" ? "#4A7A95" : "#2A2D35" }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap" }}>
                              <span style={{ fontSize: "13px", fontWeight: 500, color: "#DDD" }}>{h.headline}</span>
                              {h.date && <span style={{ fontFamily: "IBM Plex Mono", fontSize: "10px", color: "#444" }}>{h.date}</span>}
                              <span style={{ fontFamily: "IBM Plex Mono", fontSize: "9px", padding: "1px 6px", borderRadius: "3px", letterSpacing: "0.5px", color: h.relevance === "high" ? "#D4763A" : h.relevance === "medium" ? "#4A7A95" : "#444", background: h.relevance === "high" ? "#D4763A12" : h.relevance === "medium" ? "#4A7A9512" : "#ffffff06" }}>{h.relevance}</span>
                            </div>
                            <p style={{ fontSize: "12px", color: "#666", margin: "4px 0 0", lineHeight: 1.55 }}>{h.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
<script type="module" src="/peer_news_tracker-3.jsx"></script>
import React from "react";
import ReactDOM from "react-dom/client";
ReactDOM.createRoot(document.getElementById("root")).render(<PeerTracker />);
