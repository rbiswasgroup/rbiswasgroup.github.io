/* ==========================================================================
   YEAR IN REVIEW — the thank-you card on the home page and the gallery page.
   - The home page shows the summary and everyone's faces; the gallery page
     also shows the note for each person.
   - people / collaborators: "name" must match the name in data/people.js, so
     that the photo is found (initials are shown otherwise).
   - done: type is one of award | paper | grant | people | milestone |
     software | talk (sets the icon and colour).
   - For a new year, replace the contents. To take the card down, set
     window.YEAR_REVIEW = null;
   ========================================================================== */
window.YEAR_REVIEW = {
  year: 2026,
  title: "Thank you for a wonderful year",
  message: "Five papers, a best poster award, a new piece of software and three new colleagues. Behind each of them are long simulations, patient revisions and people who helped one another. To every member of the group and every collaborator: this year is yours, and we are proud of it.",
  next: "Here's to new questions and new discoveries together in 2027.",
  papersTitle: "Five papers published or accepted",
  papers: [
    { journal: "RSC Advances", state: "accepted", about: "A redox-active [2]rotaxane with viologen stoppers" },
    { journal: "ChemPhysChem", state: "accepted", about: "Water transport through functionalized graphene nanopores" },
    { journal: "J. Chem. Phys.", about: "Urea aggregation and force-field validation", url: "https://doi.org/10.1063/5.0311674" },
    { journal: "Phys. Chem. Chem. Phys.", about: "How the azurin-derived peptide p28 disrupts p53–HDM2", url: "https://doi.org/10.1039/D5CP02358K" },
    { journal: "Chem. Sci.", about: "Water and nanodomains in deep eutectic electrolytes", url: "https://doi.org/10.1039/D5SC06819C" }
  ],
  done: [
    { type: "award", title: "Wiley best poster award", text: "Hemahasan, at MTCS-2026" },
    { type: "software", title: "ReSrijan released", text: "Turns published figures back into data", url: "https://github.com/rbiswasgroup/resrijan" },
    { type: "talk", title: "Guest lecture on molecular modelling", text: "Rajib Biswas, at Annamacharya University, Rajampet" },
    { type: "people", title: "Three new members", text: "Rahees, Shruti and Tharinidevi" }
  ],
  people: [
    { name: "Pankaj Adhikary", note: "An author on three of this year's papers, leading the one on urea in J. Chem. Phys." },
    { name: "Hemahasan Sai Konda", note: "A first publication, in ChemPhysChem, and the Wiley best poster award at MTCS-2026." },
    { name: "P. Vagdevi Sai", note: "A first full year in the group, exploring proteins under extreme conditions." },
    { name: "Kaibalya Moharana", note: "A first full year in the group, working on electrolytes for zinc-ion batteries." },
    { name: "S. Tharinidevi", note: "Joined for a Ph.D. and took up aqueous zinc-ion battery electrolytes." },
    { name: "Shruti Goswami", note: "Joined for a Master's project on small peptides with anti-cancer properties." },
    { name: "Rahees Ali", note: "Joined for a Master's project on desalination through artificial water channels." },
    { name: "Harshal Chavan", note: "Spent an internship with us this year, from IISER Thiruvananthapuram." },
    { name: "Dr. Albin Joy", note: "Led the p28 paper in Phys. Chem. Chem. Phys.; now a postdoctoral fellow at IIT Madras." }
  ],
  collaborators: [
    { name: "Sayan Bagchi", note: "Our partner on deep eutectic electrolytes, and on this year's Chem. Sci. paper." },
    { name: "Anand Srivastava", note: "Co-author of the p28 paper in Phys. Chem. Chem. Phys." },
    { name: "Sourav Chakraborty", note: "Our partner at IIT Tirupati on the rotaxane paper in RSC Advances." },
    { name: "Anup Ghosh", note: "Our collaborator in ultrafast infrared spectroscopy." }
  ],
  coauthors: "Warm thanks also to our 2026 co-authors Kongki Gogoi, Pavan Kumar Matsa, Gowtami Allada, T. Chowdhury, A. Babu, S. Kurungot and S. Ravindranathan."
};
