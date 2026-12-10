/* ==========================================================================
   GALLERY — albums, newest first.
   - Put new photos in assets/img/gallery/full/ (about 1400 px wide) and a
     smaller copy with the same name in assets/img/gallery/thumb/ (about 640 px).
   - Each photo is [file name, caption]. Leave the caption "" to use the album title.
   ========================================================================== */
window.ALBUMS = [
  { title: "The group", where: "IIT Tirupati", when: "", photos: [
    ["group-2026", "The group, November 2026"],
    ["h-group-current", "The group with Dr. Rajib Biswas"],
    ["h-group-sign", "The group at the IIT Tirupati sign"] ] },
  { title: "Guest lecture at Annamacharya University", where: "Annamacharya University, Rajampet", when: "1 December 2026", photos: [
    ["au-lecture", "Dr. Rajib Biswas delivering the guest lecture “Molecular Modelling and its Applications”"],
    ["au-felicitation", "Felicitation by the Department of Humanities and Sciences"],
    ["au-banner", "With faculty members of Annamacharya University"] ] },
  { title: "Frontiers in Computing in Chemistry 2026", where: "IISER Thiruvananthapuram", when: "2026", photos: [
    ["g00", ""] ] },
  { title: "MTCS-2026", where: "IIT Tirupati", when: "2026", photos: [
    ["g01", "MTCS-2026, IIT Tirupati"],
    ["g02", "Poster session at MTCS-2026"],
    ["g03", "With Debasish-da at MTCS-2026"] ] },
  { title: "Convocation", where: "IIT Tirupati, 7th Convocation", when: "July 2025", photos: [
    ["g12", "Congratulations, Dr. Albin Joy, on your graduation!"],
    ["g13", "Congratulations, Dr. Albin Joy, on your graduation!"],
    ["g14", "Congratulations, Rahul, on your graduation!"],
    ["g15", "Congratulations, Yash, on your graduation!"] ] },
  { title: "SMCB-2025", where: "TIFR Hyderabad", when: "2025", photos: [
    ["g04", "Pankaj receiving the Best Poster Award at SMCB-2025 from Prof. Biman Bagchi"],
    ["g05", "Prof. Jagannath Mondal was a wonderful host. Thanks for hosting us!"],
    ["g06", "SMCB-2025, TIFR Hyderabad"] ] },
  { title: "IHPC-2025", where: "Bose Institute, Kolkata", when: "2025", photos: [
    ["g07", ""], ["g08", ""], ["g09", ""], ["g10", ""], ["g11", ""] ] },
  { title: "Albin's Ph.D. thesis", where: "IIT Tirupati", when: "January 2025", photos: [
    ["g16", "With the group"],
    ["g17", "Proud moment: signing the second Ph.D. thesis from the group"],
    ["g18", "Proud moment: signing the second Ph.D. thesis from the group"],
    ["g19", "Albin's thesis defence"],
    ["g20", "Albin's thesis defence. Congratulations, Albin!"] ] },
  { title: "SMCB-2024", where: "Statistical Mechanics in Chemistry and Biology", when: "17–19 December 2024", photos: [
    ["g21", "SMCB-2024 valedictory session"],
    ["g53", "Albin receiving his award at SMCB-2024"],
    ["g54", "Pankaj receiving his award at SMCB-2024"],
    ["g55", "Dr. Rajib Biswas hosting the poster session at SMCB-2024"],
    ["g56", "Dr. Rajib Biswas in discussion with Prof. Biman Bagchi at SMCB-2024"],
    ["g22", ""], ["g23", ""], ["g24", ""], ["g25", ""], ["g26", ""] ] },
  { title: "Albin's synopsis", where: "IIT Tirupati", when: "August 2024", photos: [
    ["g27", "Synopsis done!"],
    ["g28", "Albin presenting his synopsis"] ] },
  { title: "MTCS-2024", where: "Modern Trends in Chemical Sciences, IIT Tirupati", when: "February 2024", photos: [
    ["g29", ""] ] },
  { title: "Promotion", where: "IIT Tirupati", when: "2024", photos: [
    ["g30", "Receiving the promotion offer letter with colleagues from the Director and the Dean of Faculty Affairs"] ] },
  { title: "Visit to Bankura University", where: "Bankura University", when: "January 2024", photos: [
    ["g31", "With students and faculty members of Bankura University"] ] },
  { title: "TCS-2023", where: "", when: "December 2023", photos: [
    ["g32", "Congratulations, Pankaj, on the ACS best poster award at TCS-2023!"] ] },
  { title: "Integrative multiscale modeling in biomolecular and soft matter systems", where: "IISc Bangalore", when: "November 2023", photos: [
    ["g33", ""] ] },
  { title: "Devendra's Ph.D. thesis", where: "IIT Tirupati", when: "September 2023", photos: [
    ["g35", "Proud moment: signing the first Ph.D. thesis from the group"],
    ["g34", ""],
    ["g36", ""], ["g37", ""], ["g38", ""], ["g39", ""], ["g40", ""], ["g41", ""],
    ["g42", "Congratulations, Dr. Devendra, the first Ph.D. graduate of the department and of the group"],
    ["g43", "With Devendra"] ] },
  { title: "Group life", where: "IIT Tirupati", when: "2023", photos: [
    ["g45", "The group in 2023"],
    ["g44", "Research proposal seminar by Albin, August 2023"],
    ["g46", "M.Sc. thesis presentation by Suman, May 2023"],
    ["g47", "National Science Day celebration, 2023"],
    ["g48", "With the pioneer M.Sc. batch (2020–2022) of IIT Tirupati"],
    ["x-group-seated", "Group photo on campus"] ] },
  { title: "Campus", where: "IIT Tirupati", when: "", photos: [
    ["g49", "IIT Tirupati campus, August 2023"],
    ["g50", "Administrative building, September 2023"],
    ["x-campus", "IIT Tirupati campus"],
    ["h-campus-lake", "The lake on campus"],
    ["m-campus-aerial", "Aerial view of the IIT Tirupati campus"],
    ["m-campus-building", "IIT Tirupati"],
    ["x-hills", "Monsoon over the hills around campus"],
    ["c26-lake-boat", "The lake, the hills and the administrative building after the rain"],
    ["c26-lake-mirror", "Monsoon clouds mirrored in the campus lake"],
    ["c26-fountain", "Fountain on the lake in front of the administrative building"],
    ["c26-hill", "Clouds settling on the hill beside campus"],
    ["c26-residences", "Campus residences beneath the hill"],
    ["c26-banyan-hill", "Banyan tree under a monsoon sky"],
    ["c26-banyan-path", "A garden path to the banyan tree"],
    ["c26-peacock-flower", "Peacock flowers along the road, hills in cloud"],
    ["c26-mist-road", "A campus road climbing into the mist"],
    ["c26-trees", "Young trees against the misty hills"],
    ["c26-speed", "Twenty km/h: life at a gentler pace"],
    ["c26-shiuli-carpet", "A morning carpet of fallen shiuli (night-flowering jasmine)"],
    ["c26-shiuli", "Shiuli in bloom"],
    ["c26-waterlily", "Water lily"],
    ["c26-bauhinia", "Orchid tree (Bauhinia) after the rain"],
    ["c26-oleander", "Oleander"],
    ["c26-moth", "A moth among the blossoms"],
    ["c26-snail", "A snail crossing the road"] ] },
  { title: "Group lunch at Minerva", where: "", when: "2021", photos: [
    ["g51", ""], ["g52", ""] ] }
];
