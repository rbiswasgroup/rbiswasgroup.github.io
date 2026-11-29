/* ==========================================================================
   SOFTWARE, BOOKS, TUTORIALS, TEACHING
   status for books: "Published" | "In press" | "In preparation"
   ========================================================================== */
window.SOFTWARE = [
  { name: "ReSrijan", logo: "assets/img/resrijan",
    summary: "Recovers the data behind published scientific figures. Give it a figure from a paper (PDF, EPS, SVG or a bitmap image) and it finds the panels, reads the axes, extracts each data series, flags anything that looks misread, and writes CSV files, an overlay report and a clean redrawn figure in a journal's style. It also builds publication-ready figures from your own data, and everything runs locally.",
    uses: ["Vector and bitmap figures", "Data extraction", "Journal-style redraws", "pip install resrijan"],
    license: "AGPL-3.0", repo: "https://github.com/rbiswasgroup/resrijan", released: 2026 },
  { name: "First_Shell_SDF",
    summary: "Computes the first-shell spatial distribution function (SDF) of any selected atom from a GROMACS trajectory, so that the 3D arrangement of the first solvation shell can be visualised and compared across systems.",
    uses: ["GROMACS trajectories", "Solvation structure", "Open source"],
    repo: "https://github.com/rbiswasgroup/first_shell_sdf", released: 2025 }
];

window.BOOKS = [
  { title: "FORTRAN Programming: From Fundamentals to Scientific Computing",
    authors: "Rajib Biswas", status: "In preparation",
    summary: "A first course in modern Fortran for students of chemistry, physics and mathematics, starting from zero programming experience and building up to numerical methods used in scientific computing. A Bengali edition is planned.",
    link: "" }
];

/* Add tutorials here as they are written. Each one can point to a page,
   a PDF in assets/docs/, a Jupyter notebook or a GitHub repository. */
window.TUTORIALS = [];

window.LEARNING_LINKS = [
  { title: "Notes on scientific software and Linux", by: "Rajib Biswas (blog)", url: "http://linuxrajib.blogspot.com/" },
  { title: "GROMACS tutorials", by: "Justin Lemkul", url: "http://www.mdtutorials.com" },
  { title: "Example codes for Computer Simulation of Liquids", by: "Allen and Tildesley", url: "https://github.com/Allen-Tildesley/examples" },
  { title: "Fortran tutorials", by: "fortran-lang.org", url: "https://fortran-lang.org/learn/" },
  { title: "Fortran 90 codes for An Introduction to Computational Physics", by: "Tao Pang", url: "http://www.physics.unlv.edu/~pang/cp_f90.html" },
  { title: "Python tutorial", by: "learnpython.org", url: "https://www.learnpython.org/" }
];

window.COURSES = [
  { code: "CY511M", title: "Computer Programming and Numerical Methods in Chemistry", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY511M.pdf" },
  { code: "CY611L", title: "Classical Molecular Simulation Methods and Applications", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY611L.pdf" },
  { code: "CY507L", title: "Principles of Spectroscopy", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY507L.pdf" },
  { code: "CY504L", title: "Thermodynamics and Chemical Kinetics", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY504L.pdf" },
  { code: "CY516L", title: "Computational Methods in Materials Science", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY516L.pdf" },
  { code: "CY515L", title: "Introduction to Polymer Science", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY515L.pdf" },
  { code: "CY101L", title: "Physical and Theoretical Chemistry", level: "UG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY101L.pdf" },
  { code: "CY102L", title: "Organic and Inorganic Chemistry", level: "UG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY102L.pdf" },
  { code: "CY103P", title: "Chemistry Laboratory", level: "UG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/CY/CY103P.pdf" },
  { code: "ID501L", title: "Mathematical Methods for Basic Sciences I", level: "PG", syllabus: "https://files.iittp.ac.in/pdfs/syllabus/2022_NewCourses/ID/ID501L.pdf" },
  { code: "CHM411", title: "Symmetry and Spectroscopy (guest faculty, IISER Tirupati)", level: "UG", syllabus: "" }
];

window.TOOLS = [
  { group: "Simulation engines", items: [["GROMACS","https://www.gromacs.org/"],["LAMMPS","https://www.lammps.org/"],["NAMD","https://www.ks.uiuc.edu/Research/namd/"],["CHARMM","https://www.charmm.org/"],["CP2K","https://www.cp2k.org/"]] },
  { group: "Force fields and topologies", items: [["LigParGen","https://traken.chem.yale.edu/ligpargen/"],["CGenFF","https://app.cgenff.com/"],["ATB","https://atb.uq.edu.au/"],["TraPPE","http://trappe.oit.umn.edu/"]] },
  { group: "Visualisation and plotting", items: [["ReSrijan","https://github.com/rbiswasgroup/resrijan","Our preferred plotting tool"],["VMD","https://www.ks.uiuc.edu/Research/vmd/"],["OVITO","https://www.ovito.org/"],["SAMSON","https://www.samson-connect.net/"],["Grace","https://plasma-gate.weizmann.ac.il/Grace/"]] }
];
