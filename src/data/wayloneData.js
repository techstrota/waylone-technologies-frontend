export const COMPANY_INFO = {
  name: 'Waylone Technologies',
  tagline: 'Precision Electronics, PCB Engineering & UV LED Solutions',
  founded: '2020',
  phone: '+91 8866732130',
  email: 'sales@waylonetechnologies.com',
  address: '505, Shreeji Skyline, Vadodara, Gujarat, India',
  hours: '24 Hours Support',
  summary:
    'Founded in 2020 in Vadodara, Gujarat, Waylone Technologies is an electronics engineering partner and Light Emitting Diode & UV LED specialist delivering end-to-end schematic design, PCB fabrication, industrial automation panels, and custom UV systems.',
};

export const SERVICES_LIST = [
  {
    slug: 'ultraviolet',
    code: 'SRV-01',
    title: 'Ultraviolet (UV Exposure)',
    shortTitle: 'Ultraviolet',
    heroEyebrow: 'Custom UV LED & Exposure Systems',
    headline: 'Engineered UV wavelengths for curing, sterilization, horticulture & forensics.',
    summary:
      'As a specialized UV LED manufacturer and wholesaler, Waylone builds custom UVA, UVB, and UVC exposure systems tailored for healthcare, industrial curing, diagnostics, agriculture, and security.',
    accent: '#7C3AED',
    gradient: 'linear-gradient(135deg, #4C1D95 0%, #6D28D9 50%, #0EA5E9 100%)',
    stats: [
      { label: 'Wavelength Spectrum', value: '254–405 nm' },
      { label: 'Applications', value: '11+ Domains' },
      { label: 'Thermal Core', value: 'MPCB Aluminum' },
    ],
    pillars: [
      {
        title: 'UV Diagnostic & Inspection',
        detail: 'High-contrast 365–385 nm inspection optics for fluorescence microscopy, crack NDT, and conformal coating verification.',
      },
      {
        title: 'UV Healthcare & Sterilization',
        detail: 'Targeted 254–275 nm UVC germicidal chambers and sanitization units eliminating bacteria and viruses without chemicals.',
      },
      {
        title: 'UV Curing & UV Printing',
        detail: 'Instant-cure UVA LED bars for industrial inks, adhesives, coatings, 3D resins, and high-speed media printing lines.',
      },
      {
        title: 'UV Horticulture & Agriculture',
        detail: 'Controlled UVA/UVB spectrum emitters for greenhouses, indoor plantations, and crop resilience research.',
      },
      {
        title: 'UV Forensics & Currency Detection',
        detail: 'Precision-filtered 365 nm UV inspection hardware revealing security watermarks, counterfeit currency, and trace evidence.',
      },
      {
        title: 'UV Air Purification',
        detail: 'Continuous air-duct and standalone UVC purification modules neutralizing airborne pathogens and mold spores.',
      },
      {
        title: 'UV Arachnid & Pest Detection',
        detail: 'Portable high-visibility UV arrays tuned to fluoresce scorpions and agricultural pests in low-light environments.',
      },
      {
        title: 'UV Entertainment & Displays',
        detail: 'High-output 395–405 nm UV LED strips and architectural fixtures for events, museums, and vibrant fluorescent stages.',
      },
    ],
    quote:
      'From 265 nm UVC sterilization to 395 nm industrial curing, every Waylone UV array is radiometrically tuned for maximum output and longevity.',
    deliverables: ['Custom UV Wavelength Optics', 'MPCB Thermal LED Modules', 'Enclosure & Driver Integration'],
  },
  {
    slug: 'pcb-designing-fabrication',
    code: 'SRV-02',
    title: 'PCB Designing & Fabrication',
    shortTitle: 'PCB Design & Fab',
    heroEyebrow: 'High-Speed Multi-Layer Hardware',
    headline: 'Designs built for tomorrow—ready for 5G, AI, IoT & industrial scale.',
    summary:
      'We engineer high-performance printed circuit boards balancing signal integrity, thermal management, and cost-effective manufacturability—from rapid single prototypes to mass production.',
    accent: '#E07A22',
    gradient: 'linear-gradient(135deg, #9A3412 0%, #E07A22 60%, #F59E0B 100%)',
    stats: [
      { label: 'Readiness', value: '5G · AI · IoT' },
      { label: 'Substrates', value: 'FR4 · MPCB · Flex' },
      { label: 'Validation', value: 'Electrical & Thermal' },
    ],
    pillars: [
      {
        title: 'Designs Built for Tomorrow',
        detail: 'Future-proof multi-layer PCB architectures engineered for 5G, AI edge hardware, and industrial IoT.',
      },
      {
        title: 'Efficient Prototyping & Integration',
        detail: 'Streamlined prototype turnarounds allowing fast design validation and schedule-safe iterations.',
      },
      {
        title: 'Uncompromised Signal Integrity',
        detail: 'Controlled-impedance routing and EMI/EMC shielding for reliable high-speed data performance.',
      },
      {
        title: 'Next-Level Thermal Management',
        detail: 'Heavy-copper pours, thermal vias, and metal-core PCBs keeping high-power boards cool under load.',
      },
      {
        title: 'Premium Materials & Cost Efficiency',
        detail: 'From high-frequency laminates to flexible substrates—high performance without inflated unit costs.',
      },
      {
        title: 'Comprehensive Documentation & QA',
        detail: 'Complete schematics, Gerber files, BOMs, plus electrical, thermal, and mechanical testing on every batch.',
      },
    ],
    quote:
      'At Waylone Technologies, we don’t just create boards—we empower your innovations with high-performance, sustainable, and cost-effective PCB solutions.',
    deliverables: ['Gerber & Drill Files', 'Impedance & Thermal Reports', 'Prototype to Mass Fabrication'],
  },
  {
    slug: 'schematic-design',
    code: 'SRV-03',
    title: 'Schematic Design',
    shortTitle: 'Schematic Design',
    heroEyebrow: 'CAD & Simulation-Verified Blueprints',
    headline: 'Turning abstract concepts into clean, manufacturable electrical blueprints.',
    summary:
      'Schematic design is the DNA of every circuit. We craft simulation-verified, scalable schematics using modern CAD tools so your transition from circuit diagram to PCB layout is effortless.',
    accent: '#0284C7',
    gradient: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 60%, #38BDF8 100%)',
    stats: [
      { label: 'Workflow', value: 'CAD + SPICE Sim' },
      { label: 'Focus', value: 'DFM & Low ROI Cost' },
      { label: 'Architecture', value: 'Modular & Scalable' },
    ],
    pillars: [
      {
        title: 'Designs Built for Scalability',
        detail: 'Flexible modular circuit topologies that adapt as you scale from small batches to mass production.',
      },
      {
        title: 'Smart Design for Optimal Performance',
        detail: 'Early fault analysis, clean power sequencing, and noise immunity built directly into the circuit.',
      },
      {
        title: 'Fast-Paced Development',
        detail: 'Rapid schematic capture and iterative verification so you test and launch faster without cutting corners.',
      },
      {
        title: 'Seamless PCB Integration',
        detail: 'Netlists, pin assignments, and component footprints structured for frictionless PCB placement and routing.',
      },
      {
        title: 'Cost-Effective Component Strategy',
        detail: 'Early BOM optimization and multi-source part selection to reduce production costs and supply risk.',
      },
      {
        title: 'State-of-the-Art CAD & Documentation',
        detail: 'Meticulously annotated schematics ready for assembly houses, firmware teams, and future revisions.',
      },
    ],
    quote:
      'Every line and symbol carries purpose—distilling hardware complexity into crystal-clear electrical clarity.',
    deliverables: ['Annotated Multi-Sheet Schematics', 'SPICE Simulation Checks', 'Multi-Source DFM BOM'],
  },
  {
    slug: 'system-design',
    code: 'SRV-04',
    title: 'System Design',
    shortTitle: 'System Design',
    heroEyebrow: 'End-to-End Hardware & Protocol Architecture',
    headline: 'System design built to last—prioritizing reliability over flashy complexity.',
    summary:
      'We architect complete electronic systems where every hardware interface, power rail, and software protocol works together seamlessly with full lifecycle maintainability.',
    accent: '#4F46E5',
    gradient: 'linear-gradient(135deg, #1E1B4B 0%, #4F46E5 60%, #818CF8 100%)',
    stats: [
      { label: 'Scope', value: 'Hardware + Protocols' },
      { label: 'Priority', value: 'Long-Term Uptime' },
      { label: 'Testing', value: 'Real-World Load' },
    ],
    pillars: [
      {
        title: 'Disciplined System Architecture',
        detail: 'Clean, maintainable structures linking sensors, controllers, power stages, and communication buses.',
      },
      {
        title: 'Real-World Validation Protocols',
        detail: 'Every system design undergoes comprehensive testing under actual operating and environmental stresses.',
      },
      {
        title: 'Engineered for Serviceability',
        detail: 'Modular subsystems and diagnostic test points reduce total cost of ownership and simplify field upgrades.',
      },
      {
        title: 'Lifecycle Documentation',
        detail: 'Complete interface specifications, block diagrams, and wiring schedules keeping systems manageable for years.',
      },
    ],
    quote:
      'Superior system design isn’t about chasing buzzwords—it’s about creating architectures that work reliably day after day.',
    deliverables: ['System Block Architecture', 'Hardware-Software Interface Spec', 'Validation Test Matrix'],
  },
  {
    slug: 'product-engineering',
    code: 'SRV-05',
    title: 'Product Engineering',
    shortTitle: 'Product Engineering',
    heroEyebrow: 'Concept to Commercial Manufacturing',
    headline: 'Transforming bold hardware ideas into market-ready products.',
    summary:
      'We partner with innovators from industrial design and agile prototyping through DFM optimization, stress compliance testing, and post-launch engineering evolution.',
    accent: '#059669',
    gradient: 'linear-gradient(135deg, #064E3B 0%, #059669 60%, #34D399 100%)',
    stats: [
      { label: 'Lifecycle', value: 'Concept to Scale' },
      { label: 'Method', value: 'Agile Prototyping' },
      { label: 'Support', value: 'Post-Launch Updates' },
    ],
    pillars: [
      {
        title: 'Creative, Bespoke Engineering',
        detail: 'No one-size-fits-all templates—tailored electronics and enclosures aligned to your exact product goals.',
      },
      {
        title: 'Design with Purpose & Ergonomics',
        detail: 'Blending form, thermal endurance, and intuitive user interaction for industrial and consumer devices.',
      },
      {
        title: 'Agile Prototyping & Faster Launch',
        detail: 'Rapid physical iterations cut development timelines and catch costly mechanical/electrical clashes early.',
      },
      {
        title: 'Seamless Design-to-Production Flow',
        detail: 'DFM-ready assemblies built to drop smoothly into factory tooling and high-volume production lines.',
      },
      {
        title: 'Stress Testing & Quality Control',
        detail: 'Rigorous compliance, thermal, and endurance trials before any product reaches customers.',
      },
      {
        title: 'Post-Launch Support & Optimization',
        detail: 'Continuous BOM refinements, firmware improvements, and version upgrades across your product life.',
      },
    ],
    quote:
      'We are not just engineers—we are product partners committed to bringing your hardware to market faster, smarter, and stronger.',
    deliverables: ['Functional Hardware Prototypes', 'DFM & Enclosure CAD', 'Compliance & Production Transfer'],
  },
  {
    slug: 'automation-panel',
    code: 'SRV-06',
    title: 'Automation & Panel',
    shortTitle: 'Automation & Panel',
    heroEyebrow: 'PLC, HMI & Industrial Control Cabinets',
    headline: 'Scalable PLC control panels & data-driven industrial automation.',
    summary:
      'From pre-programmed units to fully bespoke industrial cabinets, Waylone builds rugged PLC/HMI/SCADA panels that integrate smoothly with existing plants and maximize uptime.',
    accent: '#D97706',
    gradient: 'linear-gradient(135deg, #78350F 0%, #D97706 60%, #FBBF24 100%)',
    stats: [
      { label: 'Controls', value: 'PLC · HMI · SCADA' },
      { label: 'Analytics', value: 'Predictive Monitoring' },
      { label: 'Enclosures', value: 'Rugged Industrial' },
    ],
    pillars: [
      {
        title: 'Customized Automation Panels',
        detail: 'Tailored PLC control cabinets built for manufacturing lines, energy grids, logistics, and cleanrooms.',
      },
      {
        title: 'Real-Time Data & Predictive Analytics',
        detail: 'Live sensor telemetry and predictive maintenance dashboards that reduce unplanned downtime.',
      },
      {
        title: 'Seamless Legacy Integration',
        detail: 'Engineered to connect cleanly with your existing machinery without disruptive factory overhauls.',
      },
      {
        title: 'Smart & Scalable Architecture',
        detail: 'Modular I/O and control logic that expands effortlessly from pilot cells to full factory lines.',
      },
      {
        title: 'Commissioning & Training Support',
        detail: 'End-to-end assistance from panel fabrication and wiring to on-site installation and operator training.',
      },
      {
        title: 'Rugged Reliability',
        detail: 'Industrial-grade switchgear, clean cable management, and thermal protection built for 24/7 duty.',
      },
    ],
    quote:
      'Unlock peak plant efficiency with automation panels built for precision control, safety, and long-term durability.',
    deliverables: ['Custom PLC/HMI Cabinets', 'Wiring Schematics & Logic', 'Commissioning & Operator Training'],
  },
];

export const INDUSTRIES_LIST = [
  {
    slug: 'electronics',
    code: 'IND-01',
    title: 'Electronics',
    headline: 'Cutting-edge electronics built for performance, scale & ROI.',
    summary:
      'Whether building sleek consumer hardware or rugged industrial powerhouses, Waylone delivers end-to-end electronics engineering—from rapid prototypes to certified mass production.',
    accent: '#E07A22',
    pillars: [
      { title: 'Electronics that Empower Your Vision', detail: 'Custom digital, analog, and power electronics tailored to differentiate your product.' },
      { title: 'Built for Performance & Efficiency', detail: 'Optimized power management and signal integrity that lower maintenance and boost uptime.' },
      { title: 'Scale Faster, Grow Smarter', detail: 'Flexible architectures transitioning smoothly from initial pilot boards to high-volume runs.' },
      { title: 'Compliance & Lifelong Support', detail: 'Full certification readiness, troubleshooting, and component lifecycle upgrades.' },
    ],
    highlights: ['Power & Signal Design', 'Compliance Verification', 'BOM ROI Optimization'],
  },
  {
    slug: 'industrial-automation',
    code: 'IND-02',
    title: 'Industrial Automation',
    headline: 'Smart, connected factory lines engineered for maximum throughput.',
    summary:
      'We design and integrate PLC/HMI/SCADA systems, automated material handling, and machine-vision quality inspection to eliminate bottlenecks and improve workplace safety.',
    accent: '#0EA5E9',
    pillars: [
      { title: 'End-to-End Automation Solutions', detail: 'Process analysis, control architecture, PLC programming, and full mechanical integration.' },
      { title: 'Advanced Control Systems', detail: 'Robust PLC, HMI, SCADA, and DCS setups giving operators complete line visibility.' },
      { title: 'Vision Systems & Quality Control', detail: 'Automated optical inspection and defect detection ensuring every unit meets spec.' },
      { title: 'Safety, Ergonomics & Energy Efficiency', detail: 'Automating hazardous repetitive tasks while lowering energy waste across shifts.' },
    ],
    highlights: ['PLC / HMI / SCADA / DCS', 'Optical Vision QC', 'Predictive Maintenance'],
  },
  {
    slug: 'healthcare',
    code: 'IND-03',
    title: 'Healthcare',
    headline: 'Precision MedTech electronics, diagnostics & sterile UV systems.',
    summary:
      'Waylone empowers healthcare innovators with medical device prototyping, patient monitoring hardware, EHR-connected systems, and hospital-grade UVC sterilization technologies.',
    accent: '#10B981',
    pillars: [
      { title: 'Life-Saving Medical Device Prototyping', detail: 'Accelerated design and validation for diagnostic and patient monitoring instruments.' },
      { title: 'Hospital-Grade UVC Disinfection', detail: 'Chemical-free UV sterilization and air purification systems protecting clinical spaces.' },
      { title: 'Compliance & Safety Rigor', detail: 'Strict adherence to medical safety protocols and regulatory documentation standards.' },
      { title: 'Scalable Connected Care', detail: 'Reliable data-driven hardware ready to integrate into modern clinical workflows.' },
    ],
    highlights: ['MedTech Prototyping', 'UVC Sterilization', 'Regulatory Safety Focus'],
  },
  {
    slug: 'process-industry',
    code: 'IND-04',
    title: 'Process Industry',
    headline: 'Continuous process optimization with zero-disruption retrofits.',
    summary:
      'We help continuous manufacturing plants minimize energy waste, modernize legacy control rooms, and sustain peak output with custom process controls and telemetry.',
    accent: '#F59E0B',
    pillars: [
      { title: 'Process Efficiency & Lean ROI', detail: 'Streamlined automated workflows that cut downtime, scrap, and energy consumption.' },
      { title: 'Effortless Legacy Retrofits', detail: 'Modern controls engineered to plug into existing plant infrastructure without costly tear-downs.' },
      { title: 'Optimization at Every Stage', detail: 'Continuous refinement from pilot concept and instrumentation to 24/7 plant operation.' },
      { title: 'Sustainable Engineering', detail: 'Lower-emission, energy-smart process designs aligned with modern sustainability goals.' },
    ],
    highlights: ['Legacy Plant Retrofits', 'Energy Optimization', '24/7 Process Telemetry'],
  },
  {
    slug: 'semiconductors',
    code: 'IND-05',
    title: 'Semiconductors',
    headline: 'Precision instrumentation & control from wafer fab to test.',
    summary:
      'In semiconductor environments there is zero margin for error. Waylone delivers high-precision test electronics, cleanroom automation support, and UV exposure subsystems.',
    accent: '#6366F1',
    pillars: [
      { title: 'Precision & Reliability in Every Layer', detail: 'Meticulous process control and test fixtures built for exacting semiconductor tolerances.' },
      { title: 'Photolithography & UV Subsystems', detail: 'Stable, calibrated UV light sources and precision driver electronics for wafer workflows.' },
      { title: 'Scalable Pilot-to-Volume Tooling', detail: 'Consistent, repeatable hardware supporting transition from R&D fabs to mass assembly.' },
      { title: 'Standards & Yield Focus', detail: 'Instrumentation engineered to boost line uptime, reduce waste, and protect batch yields.' },
    ],
    highlights: ['Test & Burn-In Hardware', 'Calibrated UV Optics', 'Cleanroom Automation'],
  },
  {
    slug: 'pharma-industry',
    code: 'IND-06',
    title: 'Pharma Industry',
    headline: 'Compliant, traceable automation & cleanroom UV solutions.',
    summary:
      'From pre-clinical formulation equipment to full-scale packaging lines, Waylone supports pharmaceutical manufacturers with FDA/EU-aligned automation and UV sanitization.',
    accent: '#14B8A6',
    pillars: [
      { title: 'Regulatory Excellence (FDA / EU)', detail: 'Controls and documentation structured to pass stringent pharmaceutical audits cleanly.' },
      { title: 'Precision Batch Consistency', detail: 'Automated dosing, environmental telemetry, and SCADA logging across production stages.' },
      { title: 'Cleanroom UV Sanitization', detail: 'Targeted UVC surface and air decontamination protecting sterile manufacturing zones.' },
      { title: 'End-to-End Packaging Line Support', detail: 'High-speed sensors, vision verification, and automated sorting for compliant packaging.' },
    ],
    highlights: ['FDA / EU Audit Ready', 'Cleanroom UV Systems', 'Batch Traceability'],
  },
  {
    slug: 'chemical-industry',
    code: 'IND-07',
    title: 'Chemical Industry',
    headline: 'Rugged, data-driven process engineering for harsh environments.',
    summary:
      'Waylone builds dependable automation panels, sensor feedback loops, and pilot-to-commercial control systems tailored for demanding chemical processing plants.',
    accent: '#EC4899',
    pillars: [
      { title: 'Precision Reaction & Quality Control', detail: 'Tight instrumentation and real-time monitoring ensuring consistent chemical output.' },
      { title: 'Pilot Testing to Commercial Scale', detail: 'Flexible control architectures scaling safely from lab synthesis to full plant production.' },
      { title: 'Regulatory & Plant Safety', detail: 'Safety-first panel engineering meeting rigorous chemical industry compliance standards.' },
      { title: 'Data-Driven Process Tuning', detail: 'Analytics-backed process optimization boosting reaction efficiency and plant yield.' },
    ],
    highlights: ['Harsh-Environment Panels', 'Pilot-to-Plant Scaling', 'Safety & Compliance'],
  },
  {
    slug: 'media-printing',
    code: 'IND-08',
    title: 'Media & Printing',
    headline: 'High-speed UV LED curing, functional print & security verification.',
    summary:
      'We serve commercial printers and industrial functional-print leaders with instant UV curing systems, conductive ink/membrane electronics, and anti-counterfeit UV security.',
    accent: '#8B5CF6',
    pillars: [
      { title: 'Instant UV LED Curing', detail: 'Cool-running, high-intensity UV curing arrays for digital, offset, and large-format presses.' },
      { title: 'Industrial Functional Printing', detail: 'Precision support for membrane switches, conductive inks, RFID tags, and UID labels.' },
      { title: 'Security & Anti-Counterfeit UV', detail: 'Invisible UV marks, microtext verification, and tamper-evident print technologies.' },
      { title: 'Color Consistency & Speed', detail: 'Calibrated curing and high-throughput control keeping deadlines sharp without sacrificing quality.' },
    ],
    highlights: ['High-Speed UV Curing', 'Membrane & Conductive Print', 'Anti-Counterfeit UV'],
  },
];

export const PRODUCTS_CATALOG = [
  {
    id: 'prod-uv-arrays',
    category: 'UV LED Systems',
    name: 'Custom UV LED Arrays & Bars',
    specs: '265 nm – 405 nm · MPCB Core',
    description: 'High-radiance custom UV modules engineered for industrial ink curing, sterilization chambers, and horticulture.',
  },
  {
    id: 'prod-uv-discrete',
    category: 'UV LED Systems',
    name: '5mm UV LEDs, Strips & UVC Tubes',
    specs: 'UVA / UVC · Wholesale & OEM',
    description: 'Reliable discrete ultraviolet diodes, flexible UV LED strips, and germicidal UVC tubes ready for bulk supply.',
  },
  {
    id: 'prod-mpcb',
    category: 'LED & PCB Assemblies',
    name: 'MPCB LED PCBs & Star LEDs',
    specs: 'Aluminum Core · RGB & High-Power',
    description: 'Thermally conductive metal-core PCBs and Star LED assemblies engineered for optimal heat dissipation.',
  },
  {
    id: 'prod-switches',
    category: 'HMI & Keypads',
    name: 'Membrane, Tactile & Silicone Keypads',
    specs: 'Custom Overlays · IP-Rated',
    description: 'Durable industrial tactile switches, graphic membrane panels, and custom-molded silicone rubber keypads.',
  },
  {
    id: 'prod-passives',
    category: 'Electronic Components',
    name: 'Resistors, Ceramic Capacitors & Trimpots',
    specs: 'Industrial Tolerance · Bulk Supply',
    description: 'Wholesale passive components including precision resistors, ceramic disc capacitors, and trimming potentiometers.',
  },
  {
    id: 'prod-cables',
    category: 'Cables & Enclosures',
    name: 'Industrial Cables & PLC Cabinets',
    specs: 'D-Sub · Shielded Harnesses · Custom Panels',
    description: 'Custom cable assemblies, DB-series harnesses, and pre-wired PLC/HMI automation enclosures.',
  },
];

export const GALLERY_ITEMS = [
  { id: 'g1', title: 'Ultraviolet Systems', group: 'UV Tech', code: 'UV-01', tag: 'UVA / UVC', image: '/gallery/ultraviolet.jpg' },
  { id: 'g2', title: 'PCB Designing & Fabricating', group: 'Services', code: 'SRV-02', tag: 'Multi-Layer', image: '/gallery/pcb-design.jpg' },
  { id: 'g3', title: 'Schematic Designing', group: 'Services', code: 'SRV-03', tag: 'CAD & Sim' },
  { id: 'g4', title: 'System Designing', group: 'Services', code: 'SRV-04', tag: 'Architecture', image: '/gallery/system-design.jpg' },
  { id: 'g5', title: 'Product Engineering', group: 'Services', code: 'SRV-05', tag: 'DFM / Proto' },
  { id: 'g6', title: 'Automation & Panel', group: 'Services', code: 'SRV-06', tag: 'PLC / HMI' },
  { id: 'g7', title: 'Electronics', group: 'Industries', code: 'IND-01', tag: 'Embedded', image: '/gallery/electronics.jpg' },
  { id: 'g8', title: 'Industrial Automation', group: 'Industries', code: 'IND-02', tag: 'Robotics' },
  { id: 'g9', title: 'Healthcare', group: 'Industries', code: 'IND-03', tag: 'MedTech' },
  { id: 'g10', title: 'Process Industry', group: 'Industries', code: 'IND-04', tag: 'SCADA', image: '/gallery/process-industry.jpg' },
  { id: 'g11', title: 'Semiconductor', group: 'Industries', code: 'IND-05', tag: 'Precision' },
  { id: 'g12', title: 'Pharma Industry', group: 'Industries', code: 'IND-06', tag: 'Compliance' },
  { id: 'g13', title: 'Chemical Industry', group: 'Industries', code: 'IND-07', tag: 'Plant Control', image: '/gallery/chemical-industry.jpg' },
  { id: 'g14', title: 'Media & Printing', group: 'Industries', code: 'IND-08', tag: 'UV Curing' },
  { id: 'g15', title: 'Cables & Connectors', group: 'UV Tech', code: 'CMP-01', tag: 'Harnesses' },
  { id: 'g16', title: 'UV Plantation', group: 'UV Tech', code: 'UV-02', tag: 'Indoor Grow', image: '/gallery/uv-plantation.jpg' },
  { id: 'g17', title: 'UV Agriculture', group: 'UV Tech', code: 'UV-03', tag: 'Horticulture' },
  { id: 'g18', title: 'UV Arachnid Detection', group: 'UV Tech', code: 'UV-04', tag: '365 nm' },
];

export const CAREERS_OPENINGS = [
  {
    id: 'job-embedded',
    role: 'Embedded & Electronics Engineer',
    type: 'Full-Time · Vadodara',
    department: 'Hardware Engineering',
    summary: 'Lead schematic capture, multi-layer PCB routing, board bring-up, and EMI/EMC verification.',
  },
  {
    id: 'job-uv',
    role: 'Optical & UV LED Engineer',
    type: 'Full-Time · Vadodara',
    department: 'Photonics & UV',
    summary: 'Design custom UVA/UVB/UVC LED arrays, thermal MPCB modules, and radiometric test jigs.',
  },
  {
    id: 'job-automation',
    role: 'Industrial Automation & PLC Engineer',
    type: 'Full-Time · Vadodara',
    department: 'Automation Systems',
    summary: 'Architect PLC/HMI/SCADA control panels, industrial wiring schematics, and plant commissioning.',
  },
  {
    id: 'job-product',
    role: 'Mechanical & Product Design Intern / Engineer',
    type: 'Full-Time / Internship · Vadodara',
    department: 'Product Engineering',
    summary: 'Develop industrial enclosures, membrane switch overlays, and DFM-ready mechanical assemblies.',
  },
];
