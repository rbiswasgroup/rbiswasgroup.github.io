# COSMOS website

Static website for COSMOS: Computational Spectroscopy and Molecular Simulation,
the Rajib Biswas Group, Department of Chemistry, IIT Tirupati.
Plain HTML, CSS and JavaScript: no build step, no frameworks, no external requests
(fonts are self-hosted). Light and dark modes follow the visitor's system setting
and can be switched with the button in the header.

## Publish on GitHub Pages

1. Create a repository. For the address `https://rbiswasgroup.github.io/`, name the
   repository `rbiswasgroup.github.io` inside the `rbiswasgroup` organisation.
   (Any other repository name works too; the site will then live at
   `https://rbiswasgroup.github.io/<repository-name>/`.)
2. Upload the contents of this folder to the root of the repository
   (`index.html` must be at the top level).
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**,
   select `main` and `/ (root)`, and save. The site is live within a minute or two.
4. Optional: to use your own domain, add it under **Settings → Pages → Custom domain**.

To preview locally, run `python3 -m http.server` in this folder and open
<http://localhost:8000>.

## Updating content

Almost everything you will want to change lives in the `data/` folder. Each file
starts with a short comment explaining its format. Copy an existing entry, edit it,
commit, and the site updates.

| To change… | Edit |
|---|---|
| News and recent achievements (`highlight: true` puts an item on the home page) | `data/news.js` |
| Current members, alumni, collaborators, PI profile | `data/people.js` |
| Photo gallery albums | `data/gallery.js` |
| Year-in-review card on the home and gallery pages | `data/year.js` |
| Journal articles, preprints, theses | `data/publications.js` |
| Research areas, funding, computing resources | `data/research.js` |
| Software, books, tutorials, courses, useful tools | `data/resources.js` |
| Quotations shown on the home page | `data/quotes.js` |

Moving a student to alumni: delete their entry in `MEMBERS`, add a line to
`ALUMNI` (and to `FEATURED_ALUMNI` for a photo card).

Adding a tutorial: put the file in `assets/docs/` (or link a GitHub repository or
notebook) and add an entry to `TUTORIALS` in `data/resources.js`, e.g.

```js
{ title: "GROMACS for beginners", level: "Beginner", summary: "From a PDB file to a 10 ns run.", url: "assets/docs/gromacs-beginners.pdf" }
```

Photos: use square portraits around 480 × 480 px, saved as `.webp` or `.jpg`,
in `assets/img/people/`. Keep images under ~300 KB so pages stay fast.

The group name is set once at the top of `assets/js/site.js` (header and footer);
page titles are in each `.html` file.

Text that appears only once (page introductions, the Join us page, the contact
page) is written directly in the corresponding `.html` file.

## Structure

```
index.html  research.html  people.html  publications.html
resources.html  news.html  join.html  contact.html  404.html
data/            content (edit these)
assets/css/      site.css — colours for both themes are at the top
assets/js/       site.js (layout and rendering), spectrum.js (home-page figure)
assets/fonts/    Newsreader and Source Sans 3 (SIL Open Font License)
assets/img/      photos, research figures, favicon, social preview image
```

## Photos

Portraits live in `assets/img/people/` (square, about 480 px, .webp). Harshal
Chavan's entry shows initials because his Google Site photo is a group shot; add
`harshal.webp` and set `photo` in `data/people.js` when you have a portrait.

Gallery photos live in `assets/img/gallery/full/` (about 1400 px) with a smaller
copy of the same name in `assets/img/gallery/thumb/` (about 640 px). Albums and
captions are in `data/gallery.js`.

## Email addresses (spam protection)

Never type a full email address into any file. Write it as two parts, for example
`email: ["cy26d515", "iittp.ac.in"]` in `data/people.js`. The site shows it as
`cy26d515[at]iittp.ac.in` (or "Email"), and the page itself contains only an encoded
token: the working address is assembled only when a visitor clicks the link, so
address-harvesting bots that read the page, or even run its scripts, find nothing.
