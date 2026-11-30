/* ==========================================================================
   RESEARCH AREAS
   - id must match the "areas" tags used in publications.js; selected
     papers for each area are pulled from there automatically.
   ========================================================================== */
window.RESEARCH = [
  { id: "spectroscopy", title: "Computational vibrational spectroscopy",
    short: "Reading the hydrogen-bond network of water and solutions from their infrared and 2D IR spectra.",
    image: "assets/img/research/spectroscopy", alt: "Infrared spectrum of liquid water, low frequency on the left: libration near 650, bend at 1645, bend–libration combination near 2130 and O–H stretch near 3400 per cm, each shown with its molecular motion",
    body: [
      "Solutes reshape the hydrogen-bond network of water, changing both its length scales and its time scales. Because water's vibrational frequencies are exquisitely sensitive to the local solvation structure, ultrafast infrared spectroscopy is a natural probe of these changes.",
      "Interpreting the spectra is hard. A measured band is a superposition of many transient solvation structures, and strong anharmonic coupling mixes the character of different vibrational modes. We build spectroscopic models on top of molecular simulation, using frequency maps, normal-mode analysis and machine-learned potentials, to assign spectral features to specific molecular structures and dynamics and to compare quantitatively with experiment."
    ] },
  { id: "batteries", title: "Electrolytes for aqueous zinc-ion batteries",
    short: "Designing safer, cheaper battery electrolytes from the molecular level up.",
    image: "assets/img/research/batteries", alt: "Aqueous zinc-ion battery: a zinc metal anode, octahedral hexaaqua zinc(II) ions and chloride anions in the electrolyte, and zinc ions intercalating into a layered cathode", svg: "zinc",
    body: [
      "Aqueous zinc-ion batteries are a promising alternative to lithium-ion technology: safer, cheaper and more sustainable. Deep eutectic solvent electrolytes are especially attractive, but the lack of an atomistic picture of how they work limits rational design.",
      "We use ab initio and machine-learning-accelerated molecular dynamics to study ion transport, solvation dynamics and interfacial chemistry in these electrolytes, working closely with experimental collaborators to connect molecular insight with measured battery performance."
    ] },
  { id: "metalloproteins", title: "Structure, dynamics and function of metalloproteins",
    short: "How metal cofactors give proteins such as azurin their stability and biological activity.",
    image: "assets/img/research/metalloprotein", alt: "Azurin β-sandwich with the copper at one end; the inset shows the type-1 copper site with His46, His117 and Cys112 in the trigonal plane and Met121 and the Gly45 carbonyl on the axis",
    body: [
      "Nearly half of all proteins carry metal ions as cofactors. Metalloproteins drive photosynthesis, respiration, water oxidation and nitrogen fixation, and their malfunction or over-expression is linked to a range of diseases.",
      "Using extensive molecular simulation, we study how the metal centre and structural elements such as disulfide bridges control the stability, dynamics and function of these proteins, with the blue copper protein azurin as a model system."
    ] },
  { id: "peptides", title: "Peptide-based anti-cancer therapeutics",
    short: "Computational discovery of peptides that interrupt cancer-relevant protein–protein interactions.",
    image: "assets/img/research/peptide", alt: "The p53 helix places Phe19, Trp23 and Leu26 into the hydrophobic cleft of MDM2, while an amphipathic peptide approaches to compete for the same cleft",
    body: [
      "The azurin-derived peptide p28 can protect the tumour suppressor p53 from degradation. We use molecular simulation to understand how such small peptides disrupt the p53–HDM2 interaction, and to guide the design of peptide-based anti-cancer agents."
    ] },
  { id: "desalination", title: "Desalination through artificial water channels",
    short: "Bio-inspired channels and membranes for fast, selective water transport.",
    image: "assets/img/research/desalination", alt: "Pressure drives water in single file through carbon nanotube channels in a membrane, while hydrated sodium and chloride ions are rejected on the feed side",
    body: [
      "Scarcity of drinking water grows with urbanisation. Reverse osmosis dominates membrane desalination today, but new membrane technologies could be far more efficient.",
      "We use molecular simulation to study how biologically inspired artificial water channels, such as pillararenes, calixarenes and functionalised nanotubes, transport water and reject ions, and how the local electrical environment of the membrane controls that selectivity."
    ] },
  { id: "interfaces", title: "Water at surfaces and interfaces",
    short: "How confinement and surfaces change the structure and dynamics of water.",
    image: "assets/img/research/interfaces", alt: "Water at a solid wall and at the liquid–vapour interface: molecules form layers at the wall, matching the oscillating density profile that settles to the bulk value and falls to zero in the vapour", svg: "layers",
    body: [
      "The hydrogen-bond network of water rearranges on picosecond time scales and gives water many of its unusual properties. Near lipid bilayers, reverse micelles, proteins and DNA, surfaces and confinement disrupt this network and give rise to new behaviour.",
      "We combine computer simulation with phenomenological models to understand water at these interfaces."
    ] },
  { id: "ai", title: "Machine learning for molecular simulation",
    short: "Machine-learned potentials that bring ab initio accuracy to large, long simulations.",
    image: "assets/img/research/ai", alt: "Machine-learned potential: the environment of an atom within a cutoff radius is turned into a descriptor, a neural network predicts its energy, and forces follow from the energy surface", svg: "network",
    body: [
      "Machine-learned interatomic potentials let us run simulations with close to ab initio accuracy at a fraction of the cost. We develop and apply them across the group's projects, from battery electrolytes to many-mode vibrational spectroscopy of aqueous solutions."
    ] }
];

window.FUNDING = [
  { agency: "ANRF (ARG)", title: "Molecular-level design of next-generation deep eutectic electrolytes: a hydration-driven approach for enhanced energy storage and sustainable technologies", years: "2025–", role: "Co-PI (PI: Dr. Sayan Bagchi, CSIR-NCL)" },
  { agency: "DST-SERB", title: "Theoretical investigation of bio-inspired channel based membranes for water purification", years: "2022–2025", role: "" },
  { agency: "DST-SERB (CRG)", title: "Theoretical spectroscopic investigation of the microscopic origin of chaotropicity and kosmotropicity of osmolytes", years: "2021–2024", role: "" },
  { agency: "IIT Tirupati", title: "Probing chemical dynamics with computational spectroscopy (New Faculty Initiation and Seed Grants)", years: "2018–2022", role: "" }
];

window.COMPUTING = [
  { name: "Phoenix", what: "The group's own HPC cluster" },
  { name: "Lotus", what: "Institute HPC facility, IIT Tirupati" },
  { name: "PARAM Seva", what: "National Supercomputing Mission facility at IIT Hyderabad" },
  { name: "PARAM Rudra", what: "National Supercomputing Mission facility at C-DAC Bangalore" },
  { name: "PARAM Shakti", what: "National Supercomputing Mission facility at IIT Madras" }
];
