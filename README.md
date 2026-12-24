# Backyard3D

**Try a different garden without losing the layout you like.** Start with one of four styles, then change the seating, plants or paving directly in the scene. Each choice updates the picture and the estimated cost together.

![Coastal garden with timber lounge chairs, a terracotta agave pot, stepping stones and a lawn](images/coastal.jpg)

**[Download the offline designer](https://github.com/Djordje3002/Backyard3D/raw/refs/heads/main/Backyard3D.html)** · [Compare styles](#four-starting-points) · [Run locally](#run-locally) · [How it works](#how-it-works)

Open the downloaded HTML file in Chrome. All images and controls are included, so the designer works without a network connection.

## Try a design

1. Pick **Coastal**. Click the **+** above the chairs and hover over **Dining set** to preview the new seating. Click it to keep it.
2. Open **Pathway** and switch from stepping stones to brick paving. The lawn, plants and dining set stay in place.
3. Click **Indicative estimate** for an itemised breakdown. Those two changes take the Coastal example from **$14,360 to $16,610 AUD**.
4. Select **Preview** to see the garden without controls. Use **Save design** to store your choices in this browser and download a JPEG or an itemised text file.

On a phone, tap an option to apply it and drag across the scene to see more of the garden. Undo and redo are available in the toolbar. A reset restores Coastal and can itself be undone.

## Four starting points

Each preset changes all six areas at once. Any part can be replaced afterwards. Select a picture to see the full scene.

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

The **28 choices** produce **10,000 combinations**. The four presets are examples within that set.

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

The garden uses a single fixed camera angle. The visual depth comes from AI-generated garden imagery composited on a 1,672 × 941 HTML canvas. You can change the design and pan a cropped view. The camera cannot rotate around the yard.

- **One base scene and 22 overlays.** Each original choice is already in the base scene. Alternative pieces are transparent WebP images cut to the edges of the patio, path, lawn and plants.
- **Six selections.** A design stores one option index for each area. To change one part, the renderer draws the base scene and the selected overlays in order. All artwork ships with the app.
- **Smooth previews.** When the pointer moves between options, the next transition starts from the visible frame. Leaving an option restores the last committed design. Reduced-motion preferences disable the fade.
- **Local state.** Save stores the latest selection under `grove-design` in browser storage when available. Downloads can be kept separately. Browser profiles, local files and different server addresses may have separate saved designs.

### Pricing and quote requests

The demo adds a fixed **$3,850 AUD** for site preparation and the patio base to the six option prices. The figures are examples for comparing choices. They do not account for site measurements, access or local labour rates.

**Request a quote** prepares an editable email draft or copies a project brief. The user adds a recipient and sends the email. The app has no automatic submission service.

### Customise the designer

| File | Where to make changes |
| --- | --- |
| [app.js](app.js) | Edit the `areas` list for names, prices, marker positions and thumbnail crops. Edit `styles` for presets and `foundation` for the base cost. |
| [parts.js](parts.js) | Match an option index to its WebP filename and position on the canvas. Index zero uses the original scene. |
| [images](images/) | Replace artwork, masks baked into overlays, preset thumbnails or gallery images. |
| [design.css](design.css) | Adjust layout, colours, responsive controls and motion. |
| [index.html](index.html) | Edit the toolbar, branding, labels and dialogs. |
| [serve.cjs](serve.cjs) | Configure the local HTTP server. |
| [standalone.cjs](standalone.cjs) and [verify.cjs](verify.cjs) | Package the offline page and check its behaviour. |

When adding a choice, append the option and its filename at the same index. Preserve the existing order to keep saved designs compatible. Match the dimensions in `parts.js`, rebuild the offline page and check the edges against neighbouring options.

### Testing

The test script enumerates all 10,000 selections, validates prices and overlay dimensions, checks embedded assets against the source files, and exercises the controls with simulated browser objects. It does not test visual alignment. For a visual check, try brick paving beside lawn and timber decking, then switch the foreground flowers while the path stays fixed.

| Keyboard shortcut | Action |
| --- | --- |
| Ctrl / ⌘ + Z | Undo |
| Ctrl / ⌘ + Shift + Z | Redo |
| Escape | Close a picker or leave preview |
| Tab, then Enter or Space | Focus and activate a control |
