<h1 align="center">Backyard3D</h1>

<p align="center">Design seven outdoor spaces and try 28 ready-made styles. Change one feature at a time and see the estimated cost update as you go.</p>

<p align="center"><a href="https://djordje3002.github.io/Backyard3D/"><strong>Open the designer ↗</strong></a> &nbsp; · &nbsp; Canvas 2D · WebP layers · Offline support</p>

| [Pool terrace](https://djordje3002.github.io/Backyard3D/#pool) | [Rooftop terrace](https://djordje3002.github.io/Backyard3D/#rooftop) | [Cedar spa](https://djordje3002.github.io/Backyard3D/#spa) |
| --- | --- | --- |
| [![Pool with a limestone waterfall](images/pool-style-0.webp)](https://djordje3002.github.io/Backyard3D/#pool) | [![Skyline lounge with a fire table](images/rooftop-style-0.webp)](https://djordje3002.github.io/Backyard3D/#rooftop) | [![Garden sauna and hot tub](images/spa-style-0.webp)](https://djordje3002.github.io/Backyard3D/#spa) |
| Mix water finishes, waterfall designs, spa tiles, parasols, sunbeds, cabana seating and decking. | Pair a lounge with a fire table, then pick a tree, bar stools and pendant lights. | Choose a sauna finish, shower, hot tub, seating, pathway and planting. |
| **16,384** combinations | **1,024** combinations | **4,096** combinations |

Use the arrow next to the Grove logo to switch spaces. Each link opens a specific setting. Your selection of materials stays in your browser. [See the new artwork and generation prompts](SCENES.md).

| Backyard | Front driveway |
| --- | --- |
| [![Backyard](images/backyard-cover.webp)](https://djordje3002.github.io/Backyard3D/#grove) | [![Front driveway](images/driveway-style-0.webp)](https://djordje3002.github.io/Backyard3D/#driveway) |
| Change eight areas, including the path, patio, tree and hanging decor. | Choose paving, a parked car or an empty drive, edge lights, a lawn treatment and a front door. Cars are for scale and add no cost. |
| **Woodland lounge** | **Outdoor kitchen** |
| [![Woodland seating at dusk](images/firepit-style-0.webp)](https://djordje3002.github.io/Backyard3D/#firepit) | [![Outdoor kitchen under a timber pergola](images/kitchen-style-0.webp)](https://djordje3002.github.io/Backyard3D/#kitchen) |
| Choose overhead lights, cushions, a fire pit or coffee table, ground cover and a path. | Try pergola finishes, furniture, cooking equipment, planting and ground cover. |

[Try a design](#try-a-design) · [Rendering](#how-it-works) · [Tests](#testing) · [Run locally](#run-locally)

## Seven spaces, separate histories

Swap a garden path, make a change in the driveway, then return to the backyard and undo. Each space keeps its own history. Fixed-view artwork and transparent WebP layers let one part change without shifting the rest.

[The test suite](verify.cjs) checks pricing and assets across **184,576 configurations**, including 160,000 backyards. Visual alignment is checked separately.

The driveway, woodland lounge, rooftop and outdoor kitchen each have five features with four options apiece, giving 1,024 combinations per space. Use **Save design** in each space you want to keep between visits.

**[Download the offline designer](https://github.com/Djordje3002/Backyard3D/raw/refs/heads/main/Backyard3D.html)** · [Compare styles](#four-starting-points) · [Run locally](#run-locally) · [How it works](#how-it-works)

Open the downloaded HTML file in Chrome. All images and controls are included, so the designer works without a network connection.

## Try a design

1. Choose **Backyard**, then pick **Coastal**. Click the **+** above the chairs and hover over **Dining set** to preview the new seating. Click it to keep it.
2. Open **Pathway** and switch from stepping stones to brick paving. The lawn, plants and dining set stay in place.
3. Click **Indicative estimate** for an itemised breakdown. Those two changes take the Coastal example from **$14,360 to $16,610 AUD**.
4. Select **Preview** to see the garden without controls. Use **Save design** to store your choices in this browser and download a JPEG or an itemised text file.

On a phone, tap an option to apply it and drag across the scene to see more of the garden. Undo and redo are available in the toolbar. A reset restores the current yard’s first style and can itself be undone.

## Four starting points

In the backyard, each preset resets all eight areas at once. Any part can be replaced afterwards. Select a picture to see the full scene.

| Coastal · $14,360 AUD | Native · $17,950 AUD |
| --- | --- |
| [![Lawn, stepping stones and daisies](images/coastal.jpg)](images/coastal.jpg) | [![Timber dining set with a fountain, red brick path and gravel](images/native.jpg)](images/native.jpg) |
| Two lounge chairs face a lawn framed by daisies and salvia. | A brick path leads past feather grasses to a dining table and fountain. |
| **Cottage · $16,000 AUD** | **Modern · $25,770 AUD** |
| [![A teak bench, flowering garden and lemon tree](images/cottage.jpg)](images/cottage.jpg) | [![Outdoor sofa and fire bowl beside travertine and sculpted greenery](images/modern.jpg)](images/modern.jpg) |
| A lemon tree and teak bench sit between pink cottage flowers and white hydrangeas. | A fire bowl anchors the lounge, with cobblestones, travertine and clipped boxwood. |

## What you can change

| Area | Options |
| --- | --- |
| Patio | Lounge chairs, dining set, fire pit lounge, open patio, teak bench |
| Garden feature | Agave pot, fountain, bird bath, no feature, lemon tree |
| Border | Mixed greenery, native grasses, clipped boxwood, hydrangeas, pink azaleas |
| Ground cover | Natural lawn, limestone gravel, travertine, timber decking |
| Pathway | Stepping stones, brick paving, golden gravel, cobblestones |
| Planting | Daisies and salvia, feather grasses, agave garden, cottage flowers, lush ferns |

The backyard’s **36 choices** produce **160,000 combinations**. The four presets are examples within that set.

## Run locally

Use Node.js 18 or newer. There are no third-party packages to install.

```sh
git clone https://github.com/Djordje3002/Backyard3D.git
cd Backyard3D
npm start
```

Open the address printed in the terminal, normally **http://127.0.0.1:5173/**. The server listens only on your machine. If the port is busy it chooses another one. On macOS it tries to open Chrome automatically. Leave the terminal running and press **Ctrl+C** to stop.

| Command | Result |
| --- | --- |
| `npm start` | Serve the editable site on localhost |
| `npm run build` | Rebuild the portable `Backyard3D.html` from source |
| `npm test` | Build the portable page and run the automated checks |

For static hosting, deploy `index.html`, `design.css`, `app.js`, `parts.js` and the `images/` directory together. No backend or API key is required.

## How it works

The renderer composites AI-generated garden imagery on a 1,672 × 941 canvas. A fixed viewpoint keeps overlays aligned and lets the app reuse each part across many designs. On narrow screens you can pan the crop. The camera angle stays fixed.

- **Seven base scenes with transparent WebP overlays.** Each feature is drawn over the matching scene. The car and fire bowl sit in front of the paving and cushions.
- **Selections by yard.** A design stores one option index for each area. To change one part, the renderer draws the base scene and the selected overlays in order. All artwork ships with the app.
- **Smooth previews.** When the pointer moves between options, the next transition starts from the visible frame. Leaving an option restores the last committed design. The pool animates a narrow strip of reflected light, keeping the steps and spillways fixed. Reduced-motion preferences disable both effects.
- **Local state.** Save stores the latest selection per yard under `grove-design` (original) or a yard-specific suffix, and the last saved yard under `grove-yard` in browser storage when available. Downloads can be kept separately. Browser profiles, local files and different server addresses may have separate saved designs.

### Pricing and quote requests

Each space has its own base cost. The original backyard adds a fixed **$3,850 AUD** for site preparation and the patio base to the eight option prices. The figures are examples for comparing choices. They do not account for site measurements, access or local labour rates.

**Request a quote** prepares an editable email draft or copies a project brief. The user adds a recipient and sends the email. The app has no automatic submission service.

### Customise the designer

| File | Where to make changes |
| --- | --- |
| [app.js](app.js) | Edit `gardenAreas` and `yards` for names, prices, marker positions and thumbnail crops. Edit `gardenStyles` or each yard’s `styles` for presets and `foundation` for the base cost. |
| [parts.js](parts.js) | Edit the three new scenes in `newSpaces`. Match an option index to its WebP filename and position on the canvas. A null entry leaves the base visible. |
| [images](images/) | Replace artwork, masks baked into overlays, preset thumbnails or gallery images. |
| [design.css](design.css) | Adjust layout, colours, responsive controls and motion. |
| [index.html](index.html) | Edit the toolbar, branding, labels and dialogs. |
| [serve.cjs](serve.cjs) | Configure the local HTTP server. |
| [standalone.cjs](standalone.cjs) and [verify.cjs](verify.cjs) | Package the offline page and check its behaviour. |

When adding a choice, append the option and its filename at the same index. Preserve the existing order to keep saved designs compatible. Match the dimensions in `parts.js`, rebuild the offline page and check the edges against neighbouring options.

### Testing

The test script enumerates all 184,576 selections, validates prices and overlay dimensions, checks embedded assets against the source files, and exercises the controls with simulated browser objects. It does not test visual alignment. For a visual check, try brick paving beside lawn and timber decking, then switch the foreground flowers while the path stays fixed.

| Keyboard shortcut | Action |
| --- | --- |
| Ctrl / ⌘ + Z | Undo |
| Ctrl / ⌘ + Shift + Z | Redo |
| Escape | Close a picker or leave preview |
| Tab, then Enter or Space | Focus and activate a control |

[Open the designer ↗](https://djordje3002.github.io/Backyard3D/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
