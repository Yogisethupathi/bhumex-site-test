# BhumeX parcel viewer · React and TypeScript

This component renders the supplied parcel in a Three.js canvas. Open `standalone/BhumeX-Parcel-3D.html` to try the viewer without a build. The modular app and the single-file component show the same map.

## Progression and layers

**Progression** clears tree cover, the boundary and the plot marker, then reveals the industrial yard. The hall, tanks, pipes, towers and stacks rise in sequence. Three cars and two trucks enter from the existing roads. After about 6.4 seconds the vehicles stop and the viewer renders only on demand. Press Progression again to restore your prior layers. **Reset view** restores the opening view and default layers. With reduced motion enabled, the scene changes immediately.

In **Layers**, switch on **Building** for the plant alone. This turns off the trees to keep the footprint clear. **Vehicles** adds the plant if needed and plays the arrivals. Switch Vehicles off and back on to replay them. Turning Tree cover back on removes the industrial layers. The boundary and plot label can be controlled independently.

The nine-corner parcel was traced from the reference image. The facility, truck access and circulation are illustrative. Use surveyed drawings for site planning.

## Run the project

Use Node 22.12+ and npm. In the folder containing `package.json`, run the following commands.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. Run `npm run build` to type-check and bundle for production, then `npm run preview` to test that build. The generated `dist/` directory can be deployed on a static server.

## Install in an existing React app

Install Three.js and the matching types. The component expects React 18 or newer and the automatic JSX runtime.

```sh
npm install three@0.180.0
npm install -D @types/three@0.180.0
```

**Single file.** Copy `portable/BhumeXParcel.tsx` to `src/components/BhumeXParcel.tsx`. All three GLBs, the logo, the Manrope font and the component CSS are inside this file. You can import it directly. For a larger site, lazy-load the component so the embedded files download only when the user needs the map.

**Separate assets.** Copy the entire `src/components/BhumeXParcel/` directory into your source tree. Copy all three files in `public/models/` to your app's `public/models/` directory. This option lets the browser cache the WebGL renderer and models separately. The bare ground loads when tree cover is hidden. The industrial overlay loads on first use.

Both options support the same default import. Example in `src/App.tsx` for a scrolling property page follows.

```tsx
import BhumeXParcel from './components/BhumeXParcel'

export default function App() {
  return <BhumeXParcel name="Parcel 01" height="75svh" />
}
```

For a full-screen layout like the original viewer, set `height="100dvh" scrollSafe={false}`. The Vite demo uses these settings. For a scrolling page, keep the default scroll protection. Choose **Explore map** to enable wheel and touch navigation, then **Scroll page** to exit.

## Component options

| Prop | Type | Effect |
| --- | --- | --- |
| name | string | Sets the label and details heading. Defaults to Parcel 01. |
| height | CSSProperties['height'] | Accepts a number in pixels or a CSS height. Defaults to clamp(560px, 76svh, 980px). |
| className | string | Adds classes to the outer section. |
| scrollSafe | boolean | Defaults to true so page scrolling remains available. |
| onEnquire | () => void | Calls your form or modal handler from the details panel. Without a handler the button switches camera views. |
| src | string | URL for the wooded GLB. Defaults to /models/parcel.glb in the modular version. |
| bareSrc | string | URL for the tree-free model. Defaults to /models/parcel-lite.glb in the modular version. |
| industrySrc | string | URL for the plant and vehicles. Defaults to /models/industry.glb in the modular version. |

Use `onEnquire={openEnquiryForm}` with your existing handler. For Next.js pass callbacks from a client component. Supply your own model URLs when deploying the modular component under a subdirectory. Retain the mesh names and Parcel metadata when editing these GLBs. The models depict a traced nine-corner boundary with approximate trees and roads. They carry no surveyed dimensions.

## Editing and controls

- The React UI and prop types are in `src/components/BhumeXParcel/BhumeXParcel.tsx`. Camera presets, selection and renderer cleanup are in `scene.ts`. Styles are in `parcel.css`.
- Edit the tower geometry, vehicles and arrival paths in `tools/industry.mjs`. The GLB contains separate meshes for the vehicles and animation stages, with route points in the vehicle node metadata. The animation runs in `src/components/BhumeXParcel/scene.ts`. A plain GLB viewer shows the final positions.
- Run `npm run models` to regenerate the GLBs. Run `npm run validate` to validate all three GLBs and check traffic for collisions.
- After editing the source or models, run `npm run standalone` to regenerate both the portable component and the offline HTML. Run `npm run check` to type-check both versions.
- Drag to orbit. Shift-drag to pan. Scroll or pinch to zoom. In top view drag to pan. Select the parcel or its marker for site details.
- With the canvas focused, use arrow keys, Shift + arrows, + and −, Home or Enter. Escape dismisses the open panel. Reduced motion is supported.
- The wooded parcel has 7,303 triangles. The bare parcel has 673 triangles. The industrial overlay adds 8,561 triangles in 12 batches, including five separately animated vehicles. The developed scene hides all tree geometry.
- The viewer uses WebGL 2. A static outline is shown when the renderer or main model is unavailable. Keep the included dependency and font licences when redistributing.


