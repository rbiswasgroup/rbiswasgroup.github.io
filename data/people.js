/* ==========================================================================
   PEOPLE
   - photo: path to a square image in assets/img/people/ (480x480 .webp is
     ideal). Leave "" to show initials instead.
   - To move someone to alumni: delete them from MEMBERS and add a line
     to ALUMNI (with the same photo path).
   ========================================================================== */
window.PI = {
  name: "Dr. Rajib Biswas",
  nameBn: "ড. রাজীব বিশ্বাস",
  roles: ["Associate Professor, Department of Chemistry", "Head of the Department (since 2025)"],
  institute: "Indian Institute of Technology Tirupati",
  photo: "assets/img/people/rajib.webp",
  email: ["rajib", "iittp.ac.in"],
  bio: "Rajib Biswas is a theoretical physical chemist. He received his Ph.D. from the Indian Institute of Science, Bangalore, working with Prof. Biman Bagchi on water dynamics in confinement, and was a postdoctoral scholar at the University of Chicago with Prof. Andrei Tokmakoff and Prof. Gregory A. Voth, where he developed spectroscopic models of the hydrated excess proton. He joined IIT Tirupati in 2017, where his group connects molecular simulation and theory with vibrational spectroscopy, biomolecular function and energy materials.",
  links: [
    { label: "Departmental page", url: "https://iittp.ac.in/dr-rajib-biswas" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=JN29Zl0AAAAJ&sortby=pubdate" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-9517-9485" },
    { label: "Web of Science", url: "https://publons.com/wos-op/researcher/2864660/rajib-biswas/" },
    { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=24479414900" },
    { label: "GitHub", url: "https://github.com/rbiswasgroup" }
  ],
  career: [
    { years: "2025–", what: "Head of the Department, Chemistry", where: "IIT Tirupati" },
    { years: "2024–", what: "Associate Professor", where: "IIT Tirupati" },
    { years: "2017–2023", what: "Assistant Professor", where: "IIT Tirupati" },
    { years: "2016–2017", what: "Research Associate (with Prof. Biman Bagchi)", where: "Indian Institute of Science, Bangalore" },
    { years: "2014–2016", what: "Postdoctoral Scholar (with Profs. Andrei Tokmakoff and Gregory A. Voth)", where: "The University of Chicago" },
    { years: "2013–2014", what: "Institute Research Associate", where: "Indian Institute of Science, Bangalore" }
  ],
  education: [
    { years: "2014", what: "Ph.D.", where: "Indian Institute of Science, Bangalore" },
    { years: "2008", what: "M.Sc.", where: "Indian Institute of Technology Madras" },
    { years: "2006", what: "B.Sc.", where: "The University of Burdwan" }
  ],
  recognition: [
    { years: "2023", what: "Early Career Advisory Board, Chemical Physics Impact" },
    { years: "2021", what: "Review Editor, Frontiers in Molecular Biosciences (Biological Modeling and Simulation)" },
    { years: "2014", what: "Best poster award, DCCBS-2014, IIT Kanpur" },
    { years: "2010", what: "Best oral presentation award, SSCU, Indian Institute of Science" },
    { years: "2008–2013", what: "CSIR Research Fellowship" },
    { years: "2006–2008", what: "Merit scholarship, IIT Madras" }
  ]
};

/* group: "phd" | "masters" | "postdoc" | "project" */
window.MEMBERS = [
  { name: "Pankaj Adhikary", group: "phd", since: 2022, photo: "assets/img/people/pankaj.webp",
    topic: "Theoretical spectroscopy of aqueous osmolytes",
    background: "M.Sc., University of Kalyani", honours: "PMRF Fellow, DST INSPIRE Fellow",
    email: ["cy22d506", "iittp.ac.in"],
    links: [ { label: "Website", url: "https://sites.google.com/view/pankajadhikary" },
             { label: "Scholar", url: "https://scholar.google.com/citations?user=cm9IjhkAAAAJ" },
             { label: "ORCID", url: "https://orcid.org/0000-0001-8429-3266" } ] },
  { name: "Hemahasan Sai Konda", group: "phd", since: 2023, photo: "assets/img/people/hemahasan.webp",
    topic: "Water purification with artificial bio-inspired membranes",
    background: "BS-MS, IISER Tirupati", honours: "",
    email: ["cy23d504", "iittp.ac.in"], links: [] },
  { name: "P. Vagdevi Sai", group: "phd", since: 2025, photo: "assets/img/people/vagdevi.webp",
    topic: "Protein structure and function under extreme conditions",
    background: "M.Sc. (Biochemistry), Central University of Punjab", honours: "",
    email: ["cy25d516", "iittp.ac.in"], links: [] },
  { name: "Kaibalya Moharana", group: "phd", since: 2025, photo: "assets/img/people/kaibalya.webp",
    topic: "Electrolytes for aqueous zinc-ion batteries",
    background: "M.Sc. (Chemistry), IIT Bhubaneswar", honours: "",
    email: ["cy26d008", "iittp.ac.in"], links: [] },
  { name: "S. Tharinidevi", group: "phd", since: 2026, photo: "assets/img/people/tharinidevi.webp",
    topic: "Electrolytes for aqueous zinc-ion batteries",
    background: "M.Sc. (Chemistry), VIT Vellore", honours: "",
    email: ["cy26d515", "iittp.ac.in"], links: [] },
  { name: "Shruti Goswami", group: "masters", since: 2026, photo: "assets/img/people/shruti.webp",
    topic: "Anti-cancer properties of small peptides",
    background: "M.Sc. Chemistry, IIT Tirupati", honours: "",
    email: ["cy25m015", "iittp.ac.in"], links: [] },
  { name: "Rahees Ali", group: "masters", since: 2026, photo: "assets/img/people/rahees.webp",
    topic: "Desalination through artificial water channels",
    background: "M.Sc. Chemistry, IIT Tirupati", honours: "",
    email: ["cy25m011", "iittp.ac.in"], links: [] }
];

/* All former members, newest first.
   photo: put the portrait in assets/img/people/ with exactly this file name.
   Until the file exists, initials are shown. */
window.ALUMNI = [
  { name: "Harshal Chavan", photo: "", role: "Intern (BS-MS, IISER Thiruvananthapuram)", year: 2026, work: "", now: "" },
  { name: "Dr. Albin Joy", photo: "assets/img/people/albin.webp", role: "Ph.D.", year: 2025, work: "Thermal stability and anti-cancer activity of azurin", now: "Postdoctoral Fellow, IIT Madras" },
  { name: "Rahul Katariya", photo: "assets/img/people/rahul.webp", role: "M.Sc., IIT Tirupati", year: 2025, work: "Calixarene nanostructures for water desalination", now: "" },
  { name: "Yash Kirti", photo: "assets/img/people/yash.webp", role: "M.Sc., IIT Tirupati", year: 2025, work: "Kosmotropic effect of TMAO under extreme conditions", now: "" },
  { name: "Kannan I. B.", photo: "assets/img/people/kannan.webp", role: "Intern (I.M.Sc., Central University of Tamil Nadu)", year: 2025, work: "", now: "" },
  { name: "Insan Khan", photo: "assets/img/people/insan.webp", role: "Intern (B.Sc., MIT-WPU Pune)", year: 2025, work: "", now: "" },
  { name: "Atulya Menon", photo: "assets/img/people/atulya.webp", role: "M.Sc., Jyoti Nivas College, Bengaluru", year: 2024, work: "Molecular dynamics of the blue copper protein azurin", now: "" },
  { name: "Arnab Sadhukhan", photo: "assets/img/people/arnab.webp", role: "M.Sc., IIT Tirupati", year: 2024, work: "Water desalination through PA[5]", now: "" },
  { name: "Preeti", photo: "assets/img/people/preeti.webp", role: "M.Sc., IIT Tirupati", year: 2024, work: "Structure and stability of rubredoxin", now: "Ph.D. student, IIT Delhi" },
  { name: "Dr. K. Devendra Reddy", photo: "assets/img/people/devendra.webp", role: "Ph.D.", year: 2023, work: "Hydrophobic and amphiphilic solutes in water", now: "Postdoctoral Fellow, IIT Madras" },
  { name: "Suman Adhikary", photo: "assets/img/people/suman.webp", role: "M.Sc., IIT Tirupati", year: 2023, work: "Artificial water channels for desalination", now: "Ph.D. student, Syracuse University" },
  { name: "Rudhiranjan Sahoo", photo: "assets/img/people/rudhiranjan.webp", role: "Intern (BS-MS, NISER Bhubaneswar)", year: 2023, work: "", now: "" },
  { name: "Sampriti Mukherjee", photo: "assets/img/people/sampriti.webp", role: "Intern (BS-MS, IISER Berhampur; SERB SSR)", year: 2023, work: "", now: "" },
  { name: "K. Hemahasan Sai", photo: "assets/img/people/hemahasan.webp", role: "MS thesis (BS-MS, IISER Tirupati)", year: 2022, work: "Carbon nanomaterials for water purification", now: "Ph.D. student in the group" },
  { name: "Arghadip Dey", photo: "assets/img/people/arghadip.webp", role: "Intern (M.Sc., IIT Kanpur)", year: 2022, work: "", now: "" },
  { name: "Aditi Maheshwari", photo: "assets/img/people/aditi.webp", role: "JRF (BS-MS, IISER Bhopal)", year: 2022, work: "", now: "" },
  { name: "Pankaj Adhikary", photo: "assets/img/people/pankaj-msc.webp", role: "M.Sc. thesis (University of Kalyani)", year: 2021, work: "CNT nanochannels for arsenic removal", now: "Ph.D. student in the group" },
  { name: "Abdul Aziz Mondal", photo: "assets/img/people/abdul.webp", role: "Intern (M.Sc., University of Calcutta)", year: 2021, work: "", now: "" },
  { name: "Sagnik Mukherjee", photo: "assets/img/people/sagnik.webp", role: "Intern (M.Sc., IIT Tirupati)", year: 2021, work: "", now: "" },
  { name: "Nikhil Ranjan Das", photo: "assets/img/people/nikhil.webp", role: "M.Tech. thesis (Amity University)", year: 2020, work: "Radioactive waste in water: simulation and spectroscopy", now: "" },
  { name: "Ranjitha R.", photo: "assets/img/people/ranjitha.webp", role: "Summer intern (BS-MS, IISER Tirupati)", year: 2019, work: "", now: "Ph.D. student, Johns Hopkins University" }
];

window.COLLABORATORS = [
  { name: "Anand Srivastava", where: "Molecular Biophysics Unit, Indian Institute of Science, Bengaluru", field: "Computational biophysics", photo: "assets/img/people/anand-srivastava.webp", url: "https://sites.google.com/view/srivastavalab" },
  { name: "Anup Ghosh", where: "Department of Chemical Sciences, Bose Institute, Kolkata", field: "Ultrafast infrared spectroscopy", photo: "assets/img/people/anup-ghosh.webp", url: "http://jcbose.ac.in/faculty-details/anup-ghosh" },
  { name: "Sayan Bagchi", where: "Physical and Materials Chemistry Division, CSIR-National Chemical Laboratory, Pune", field: "2D IR spectroscopy of complex electrolytes", photo: "assets/img/people/sayan-bagchi.webp", url: "http://academic.ncl.res.in/s.bagchi" },
  { name: "Sourav Chakraborty", where: "Department of Chemistry, Indian Institute of Technology Tirupati", field: "Supramolecular chemistry and mechanically interlocked molecules", photo: "assets/img/people/sourav-chakraborty.webp", url: "https://souravchakrabortylab.netlify.app" }
];

