# Kuadran Teknologi website

Corporate website for PT Mitra Kuadran Teknologi, a software company in Batam, Indonesia. The design is finished. The job in this repository is to build it as a production website that matches the design.

Talk to the user in Indonesian. Website copy is in English, with an Indonesian version behind the ID/EN switcher.

## Where the design is

- `design/pages/*.dc.html`: markup, copy and behavior of each page. `Main` is the home page. `Header` and `Footer` are shared. `DesignSystem` documents colors, type, components, interaction and responsive rules.
- `design/kuadran.css`: the complete stylesheet, all breakpoints included. Take values from here, never guess them from a picture.
- `design/screenshots/<Page>/<width>-NN.jpg`: each page at 1440, 768 and 390 px, cut from top to bottom. Use them to check your result.
- `design/assets/`: images, client logos, company logo, Three.js r160.
- Live canvas, if you can open it: https://claude.ai/artifact/KQ4SP4kG22VY5X1iYnXM5J

`design/` is in `.gitignore`: it exists only on the computer where the site was built, and a fresh clone does not have it. The site does not need it to build. Treat `design/` as read-only reference. Build outside it and copy the assets you need.

## How to read a .dc.html file

It is a design-canvas format, not a page to ship. Do not copy its runtime.

- The markup sits between `</helmet>` and `</x-dc>`.
- `{{ name }}` is a value returned by `renderVals()` in the `class Component` at the end of the file.
- `<sc-for list as>` is a loop, `<sc-if value>` a condition, `<dc-import name="Header">` a component.
- `state`, `setState`, `componentDidMount` and `componentWillUnmount` behave as in a React class component.
- `support.js` is the canvas runtime. It is not included and not needed.
- Page links: Main is `/`, About `/about`, Services `/services`, Projects `/projects`, ProjectDetail `/projects/siplapus-mobile` (template for every project), Contact `/contact`.

## Stack

Decided: Astro 7 with TypeScript, static output, plain CSS, plain TypeScript for interactive parts (no React). No admin panel. Hosting is not decided yet, so do not use features tied to one host; it is needed by step 4 for the contact form.

- `src/styles/kuadran.css` is an exact copy of `design/kuadran.css`. Additions go in `src/styles/site.css`.
- English is served at `/`, Indonesian at `/id`. Shared copy is in `src/i18n/ui.ts`, company details and URLs in `src/i18n/site.ts`.
- `launched` in `src/i18n/site.ts` is false until launch and keeps search engines away. The domain is `site` in `astro.config.mjs`.
- Internal links end in a slash (`/about/`), as static hosts serve them.
- A project gets its page and links once its case study is in `src/i18n/project-details.ts`, in both languages.
- `npm run dev`, `npm run build` (type check included), `npm run preview`.

## Design rules that must hold

- The logo always sits on a light background. Header and footer are white for this reason.
- Red `#BE3826` marks one main action per view. Charcoal is `#3B3B3B`, dark sections `#1E1E1E`.
- One typeface, Plus Jakarta Sans, 500 to 800. Self-host it.
- Square corners, 45 degree cuts. No gradients, no rounded cards, no drop shadows on cards.
- The red quarter of the diamond is always at the lower right.
- `kuadran.css` uses container queries on `.kt`. Keep them, or turn them into media queries with the same widths (1330, 1180, 860, 560).
- The header is always 72px high with a 44px logo, at every width, and only gains a thin line on scroll. The menu is centered on the page. It has no company profile link (that is in the footer), and shows a globe with the current language code instead of the ID/EN pair. The user chose this over the shrinking header in `DesignSystem`.
- Client logos are always in full color, not grey until hover as in the design. The user chose this.

## Interactive 3D hero

Source: `build(T)`, `choose()` and `componentDidMount()` in `design/pages/Main.dc.html`. Port it as it is, do not redraw it.

- Quadrants: 0 Mobile Apps, 1 Web Apps, 2 Desktop Apps, 3 Custom Apps. 3 is active at the start.
- Timing, chosen by the user: the closed logo rests for 1.5 seconds (`HOLD` in `src/scripts/hero-scene.js`), then opens. Pointing at it, tapping it or choosing an app opens it at once and faster.
- Opening: flat logo from above, tilt, split into four parts, miniatures grow. Hovering, tapping or focusing a quadrant or its button lifts it, separates its three layers and turns it red.
- Written for Three.js 0.160.0. Pin that version and load it lazily, only when the hero is visible.
- Must survive: stopping the render loop when idle, cleanup on unmount, a single static frame with reduced motion, and `hero-still-<active>.webp` when WebGL is missing or its context is lost.

`DesignSystem.dc.html` still describes an earlier hero motion ("Hero object"). For the hero, this section wins.

## Content still missing

Never invent these. Leave a visible placeholder while developing and list what is left at the end.

- App screenshots: every element with `data-picture-slot`. At the user's request these hold stand-in photos from Unsplash for now (`src/data/stock.ts`), which show the subject and never an app
- Everything in [square brackets], such as office hours and Siplapus Mobile details
- Office photo on the contact page (a photo of Barelang Bridge stands in), two customer testimonials
- Indonesian translation of the copy (draft it, then ask the user to review)
- The company profile PDF behind "Company profile"
- Where the contact form is sent

To confirm with the user before launch: WhatsApp number +62 812 3504 5466, the director's quote, figures taken from the 2021 company profile, and permission to show each client logo, above all the Riau Islands provincial emblem.

## Order of work

1. Agree on the stack and hosting. Scaffold, set up fonts and CSS, build Header and Footer.
2. Home page without 3D, using the still image. Compare with the screenshots at 1440, 768 and 390 px.
3. The 3D hero.
4. About, Services, Projects, project template, Contact with a working form.
5. ID/EN, page titles and descriptions, sitemap, accessibility and performance checks.

After each step run the site, look at it at the three widths, and fix differences before going on.
