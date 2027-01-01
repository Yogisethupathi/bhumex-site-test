import { useState, useEffect, useRef } from 'react';
import { createEngine, type Engine, type Frame } from './engine';
import { interaction, outlinePath } from './focus';
import { createMasterplan } from './masterplan';
import { sites } from './sites';
import { ModelLabel, layoutLabels, caption, markedPlots } from './PlotLabels';
import { woodland, developed, type Layers, type Camera } from './scene';
import { SiteMap, type MapView } from './MapDrawing';
import { savePNG } from './exportImage';
import Icon, { type IconName } from './Icon';
import BhumexLoader from '../common/BhumexLoader';
import './app.css';

const layerList: [keyof Layers, string, IconName][] = [
  ['trees', 'Trees', 'tree'],
  ['boundary', 'Boundaries', 'boundary'],
  ['building', 'Buildings', 'factory'],
  ['vehicles', 'Vehicles', 'truck'],
  ['labels', 'Plot labels', 'label'],
];

const cameras: [Camera, IconName][] = [
  ['3D view', 'cube'],
  ['Top view', 'top'],
  ['Road view', 'road'],
];

function Tool({
  name,
  icon,
  click,
  pressed,
}: {
  name: string;
  icon: IconName;
  click: () => void;
  pressed?: boolean;
}) {
  return (
    <button title={name} aria-label={name} aria-pressed={pressed} onClick={click}>
      <Icon name={icon} />
    </button>
  );
}

export default function BhumeXProgression({
  onBack,
  initialSiteIndex = 0,
}: {
  onBack?: () => void;
  initialSiteIndex?: number;
}) {
  const [index, setIndex] = useState(
    initialSiteIndex >= 0 && initialSiteIndex < sites.length ? initialSiteIndex : 0
  );
  const [model, setModel] = useState(true);
  const [id, setId] = useState(0);
  const [camera, setCamera] = useState<Camera>('3D view');
  const [modelLayers, setModelLayers] = useState(woodland);
  const [planLayers, setPlanLayers] = useState(developed);
  const layers = model ? modelLayers : planLayers;
  const setLayers = model ? setModelLayers : setPlanLayers;
  const allOn = layerList.every(([k]) => modelLayers[k]);
  const progressBar = useRef<HTMLSpanElement>(null);
  const [panel, setPanel] = useState(false);
  const [clean, setClean] = useState(false);
  const [error, setError] = useState('');
  const [fs, setFS] = useState(false);
  const [retry, setRetry] = useState(0);
  const [modelReady, setModelReady] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const site = sites[index];
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<SVGSVGElement>(null);
  const engine = useRef<Engine>();
  const dev = useRef<ReturnType<typeof createMasterplan>>();
  const flat = useRef<MapView>(null);
  const picker = useRef<ReturnType<typeof interaction>>();
  const frame = useRef<Frame>();
  const border = useRef<SVGPathElement>(null);
  const hover = useRef<SVGPathElement>(null);
  const shade = useRef<SVGPathElement>(null);
  const last = useRef({ layers, id, clean });
  last.current = { layers, id, clean };
  const details = useRef<HTMLDialogElement>(null);
  const selected = site.plots.filter((p) => p.id === id);
  const previousLayout = useRef('');
  const touch = useRef({ x: 0, y: 0, drag: false });

  function sync(f: Frame) {
    const el = canvas.current;
    if (!el) return;
    const { id: active, layers: config } = last.current;
    const w = f.width;
    const h = f.height;
    const plot = site.plots.find((p) => p.id === active);
    const prev = frame.current;
    frame.current = f;
    if (prev && (prev.yaw !== f.yaw || prev.tilt !== f.tilt || prev.zoom !== f.zoom)) clearHover();
    if (border.current && shade.current) {
      const d = plot ? outlinePath(f, plot.outline) : '';
      if (border.current.getAttribute('d') !== d || shade.current.dataset.size !== `${w}x${h}`) {
        border.current.setAttribute('d', d);
        shade.current.setAttribute('d', d ? `M0 0H${w}V${h}H0Z${d}` : '');
        shade.current.dataset.size = `${w}x${h}`;
      }
    }
    const progress = dev.current?.progress ?? 1;
    if (progressBar.current) {
      const bar = progressBar.current;
      const width = progress < 1 ? `scaleX(${progress.toFixed(4)})` : 'scaleX(0)';
      if (bar.style.transform !== width) bar.style.transform = width;
    }
    if (!pins.current || !config.labels) return;
    const opacity = (dev.current?.labelOpacity ?? 1).toFixed(3);
    if (pins.current.getAttribute('opacity') !== opacity) {
      pins.current.setAttribute('opacity', opacity);
      pins.current.style.visibility = opacity === '0.000' ? 'hidden' : 'visible';
    }
    const origin = f.project(0, 0, 0);
    const layoutKey = [
      index,
      active,
      w,
      h,
      f.yaw,
      f.tilt,
      f.zoom,
      origin.x,
      origin.y,
      config.building,
      last.current.clean,
    ].join('|');
    if (previousLayout.current === layoutKey && pins.current.firstElementChild?.hasAttribute('transform')) {
      return;
    }
    layoutLabels(pins.current, f, index, active, w, h, config.building, last.current.clean);
    previousLayout.current = layoutKey;
  }

  function clearHover() {
    if (hover.current?.hasAttribute('d')) hover.current.removeAttribute('d');
    if (canvas.current?.style.cursor) canvas.current.style.cursor = '';
  }

  function getHit(e: React.MouseEvent) {
    if (!picker.current || !frame.current || !canvas.current || clean) return 0;
    const r = canvas.current.getBoundingClientRect();
    return picker.current.pick(frame.current, e.clientX - r.left, e.clientY - r.top);
  }

  function preview(e: React.PointerEvent) {
    if (e.buttons || e.pointerType !== 'mouse') return;
    const hit = getHit(e);
    const plot = hit !== id && site.plots.find((p) => p.id === hit);
    if (!plot) {
      clearHover();
      return;
    }
    hover.current?.setAttribute('d', outlinePath(frame.current!, plot.outline));
    canvas.current!.style.cursor = 'pointer';
  }

  useEffect(() => {
    if (!model || !canvas.current) return;
    setError('');
    try {
      const d = createMasterplan(index);
      dev.current = d;
      d.setLayers(last.current.layers);
      const api = interaction(site, d.parts);
      picker.current = api;
      const e = createEngine(canvas.current, sync, (w, h) => {
        if (last.current.clean) return { side: 8, top: 8, bottom: 8 };
        if (h <= 530 && w > h) return { side: 46, top: 53, bottom: 53 };
        if (w <= 760) return { side: 3, top: 115, bottom: 80 };
        const gap = Math.min(36, Math.max(17, w * 0.0215)) + 52;
        return { side: gap, top: gap, bottom: gap };
      });
      engine.current = e;
      e.setParts(d.parts, d.update);
      e.focus(viewFor(api, camera, id));
      setModelReady(true);
      return () => {
        e.destroy();
        engine.current = undefined;
        dev.current = undefined;
        picker.current = undefined;
        frame.current = undefined;
      };
    } catch (e) {
      console.error(e);
      setError('Unable to render the model.');
    }
  }, [index, model, retry]);

  useEffect(() => {
    dev.current?.setLayers(layers);
    engine.current?.invalidate();
  }, [layers, id]);

  useEffect(() => {
    clearHover();
    engine.current?.resize();
  }, [clean]);

  useEffect(() => {
    const change = () => setFS(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);

  function viewFor(api: ReturnType<typeof interaction>, mode: Camera, lot: number, orientation?: Frame) {
    const v = api.view(index, mode, lot, orientation);
    const c = canvas.current;
    if (!orientation && mode === '3D view' && c && c.clientHeight > c.clientWidth * 1.45) {
      v.yaw = [76, 17, 78, -11][index];
      v.tilt = [53, 49, 52, 52][index];
    }
    return v;
  }

  function choose(i: number) {
    setModelLayers(woodland);
    setPlanLayers(developed);
    setIndex(i);
    setId(0);
    setCamera('3D view');
    setPanel(false);
    setError('');
  }

  function progression() {
    const scene = dev.current;
    if (!scene || !model || id) return;
    setPanel(false);
    clearHover();
    if (allOn) {
      scene.reset();
      setModelLayers(woodland);
    } else {
      scene.play();
      setModelLayers(developed);
    }
    engine.current?.invalidate();
  }

  function move(c: Camera, plot: number, keepOrientation = false) {
    setCamera(c);
    clearHover();
    const api = picker.current;
    if (api) engine.current?.focus(viewFor(api, c, plot, keepOrientation ? frame.current : undefined));
  }

  function select(i: number) {
    setId(i);
    setPanel(false);
    setError('');
    if (!model) {
      setModelLayers(woodland);
      setCamera('3D view');
      setModel(true);
      return;
    }
    move(camera, i, i !== 0);
  }

  function focusHub() {
    const hub = dev.current?.hub;
    if (!hub) return;
    setId(hub.parcel);
    setCamera('3D view');
    setPanel(false);
    clearHover();
    if (!layers.building) setLayers((l) => ({ ...l, building: true }));
    const points: number[] = [];
    for (const x of [hub.x - hub.w / 2, hub.x + hub.w / 2]) {
      for (const z of [hub.z - hub.d / 2, hub.z + hub.d / 2]) {
        points.push(x, 0, z, x, hub.height, z);
      }
    }
    engine.current?.focus({ yaw: 22, tilt: 29, zoom: 0.78, fit: new Float32Array(points) });
  }

  function reset() {
    if (model) move(camera, id);
    else flat.current?.reset();
  }

  function zoom(f: number) {
    if (model) engine.current?.zoomBy(f);
    else flat.current?.zoom(f);
  }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (details.current?.open || e.altKey || e.metaKey || e.ctrlKey || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'Escape') {
        if (clean) setClean(false);
        else if (panel) setPanel(false);
        else if (id) select(0);
      }
      if (e.key === 'Home' || e.key === '0') reset();
      if (e.key.toLowerCase() === 'h') setClean((c) => !c);
      if (e.target instanceof HTMLCanvasElement) return;
      if (e.key === '+' || e.key === '=') zoom(1.22);
      if (e.key === '-') zoom(1 / 1.22);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  async function download() {
    const name =
      ['Mannur', 'Valasaivettikadu', 'Varanavasi-Kunnavakkam', 'Melnallathur'][index] +
      (id && model ? '-' + id : '') +
      (model ? (layers.building ? '-3D' : '-Landscape') : '-Plan');
    try {
      await savePNG(name);
    } catch (e) {
      console.error(e);
      setError('Image export failed.');
      setTimeout(() => setError(''), 3000);
    }
  }

  return (
    <div
      className={`bx-prog ${clean ? 'clean ' : ''}${model ? 'model-mode' : 'plan-mode'}`}
      onPointerDown={(e) => {
        touch.current = { x: e.clientX, y: e.clientY, drag: !e.isPrimary };
        if (panel && !(e.target as Element).closest('.layer-tools')) setPanel(false);
      }}
      onPointerMove={(e) => {
        if (Math.hypot(e.clientX - touch.current.x, e.clientY - touch.current.y) > 5) touch.current.drag = true;
      }}
      onClickCapture={(e) => {
        if (clean) {
          if (!touch.current.drag) setClean(false);
          e.stopPropagation();
        }
      }}
    >
      <div className="grid" />
      <div className="contours" />
      {!loaderDone && <BhumexLoader contained active={!modelReady} onExited={() => setLoaderDone(true)} />}
      {model ? (
        <div className="model-space">
          <canvas
            ref={canvas}
            key={`${index}-${retry}`}
            tabIndex={0}
            onPointerMove={preview}
            onPointerDown={clearHover}
            onPointerLeave={clearHover}
            onClick={(e) => {
              if (touch.current.drag || clean) return;
              const hit = getHit(e);
              if (hit || id) select(hit);
            }}
            aria-label="Interactive site model. Tap a plot to focus it. Drag to orbit, pinch or scroll to zoom, Shift and drag to pan."
          />
          <svg aria-hidden="true" className="selection">
            <path ref={shade} fillRule="evenodd" fill="#07191c" opacity=".43" />
            <defs>
              <path ref={border} id="active-plot" />
            </defs>
            <use href="#active-plot" fill="none" strokeLinejoin="round" stroke="#ffad31" strokeWidth="5" />
            <use href="#active-plot" fill="none" strokeLinejoin="round" stroke="#fff8d2" strokeWidth="1.7" />
            <path ref={hover} className="preview-plot" fill="#fff6b71a" strokeLinejoin="round" stroke="#ffefd3" strokeWidth="2.1" />
          </svg>
          {layers.labels && (
            <svg className="pins" ref={pins} opacity={dev.current?.labelOpacity ?? 1} aria-label="Plot names and areas">
              {(id ? selected : markedPlots(index)).map((p) => (
                <ModelLabel key={p.id} index={index} plot={p} active={id !== 0} choose={select} />
              ))}
            </svg>
          )}
        </div>
      ) : (
        <SiteMap ref={flat} key={index} index={index} onOpen={select} labels={layers.labels} trees={layers.trees} lines={layers.boundary} />
      )}

      {!clean && (
        <>
          <header>
            <div className="header-left">
              {onBack && (
                <button type="button" className="back-land glass" onClick={onBack} aria-label="Back to Land">
                  <Icon name="arrowLeft" />
                  <span>Land</span>
                </button>
              )}
              <div className="place glass">
                <Icon name="pin" />
                <span>{site.name}</span>
                <Icon name="down" />
                <select
                  aria-label="Choose site"
                  value={index}
                  onChange={(e) => {
                    choose(+e.target.value);
                    e.target.blur();
                  }}
                >
                  {sites.map((s, i) => (
                    <option key={s.name} value={i}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <nav className="tabs glass" aria-label="Site view">
              <button
                aria-pressed={!model}
                onClick={() => {
                  setModel(false);
                  setPanel(false);
                  setError('');
                  flat.current?.reset();
                }}
              >
                <Icon name="plan" />
                Site plan
              </button>
              <button
                aria-pressed={model}
                onClick={() => {
                  if (!model) setModelLayers(woodland);
                  setModel(true);
                  setPanel(false);
                  setId(0);
                  move('3D view', 0);
                }}
              >
                <Icon name="cube" />
                3D model
              </button>
            </nav>

            <div className="actions glass">
              <Tool name="Download transparent PNG" icon="download" click={download} />
              <Tool
                name="Hide controls · H"
                icon="eyeOff"
                click={() => {
                  setPanel(false);
                  setClean(true);
                }}
              />
              {document.fullscreenEnabled && (
                <Tool
                  name={fs ? 'Exit full screen' : 'Full screen'}
                  icon={fs ? 'exit' : 'full'}
                  click={() => {
                    void (document.fullscreenElement
                      ? document.exitFullscreen()
                      : document.documentElement.requestFullscreen()
                    ).catch(() => setClean(true));
                  }}
                />
              )}
            </div>
          </header>

          <div className="tools glass">
            <Tool name="Zoom in" icon="plus" click={() => zoom(1.25)} />
            <Tool name="Zoom out" icon="minus" click={() => zoom(0.8)} />
            <span />
            <Tool name="Reset view" icon="focus" click={reset} />
            {model && <Tool name="Focus central building" icon="hub" click={focusHub} />}
          </div>

          <footer>
            <div className="layer-tools">
              {panel && (
                <section className="popup glass" id="menu">
                  <div className="title">
                    <h2>Layers</h2>
                    <Tool name="Close panel" icon="close" click={() => setPanel(false)} />
                  </div>
                  {layerList
                    .filter(([k]) => model || k === 'boundary' || k === 'trees' || k === 'labels')
                    .map(([k, t, icon]) => (
                      <button
                        key={k}
                        className="switch"
                        role="switch"
                        aria-checked={layers[k]}
                        onClick={() => setLayers((l) => ({ ...l, [k]: !l[k] }))}
                      >
                        <Icon name={icon} />
                        {t}
                        <span className="toggle" />
                      </button>
                    ))}
                </section>
              )}
              <button
                aria-label="Layers"
                className="layer-trigger glass"
                aria-expanded={panel}
                onClick={() => setPanel(!panel)}
              >
                <Icon name="layers" />
                <span>Layers</span>
              </button>
              {model && !id && (
                <button
                  type="button"
                  className={`progression glass${allOn ? ' complete' : ''}`}
                  title={allOn ? 'Restore the wooded landscape' : 'Animate the full development and turn on all five layers'}
                  onClick={progression}
                >
                  <Icon name={allOn ? 'reset' : 'play'} />
                  {allOn ? 'Reset to trees' : 'Final progression'}
                  <span aria-hidden="true" ref={progressBar} />
                </button>
              )}
            </div>

            {model && (
              <nav className="tabs glass camera" aria-label="Camera">
                {cameras.map(([c, icon]) => (
                  <button
                    key={c}
                    aria-label={c}
                    title={c}
                    aria-pressed={camera === c}
                    type="button"
                    onClick={() => {
                      setPanel(false);
                      move(c, id);
                    }}
                  >
                    <Icon name={icon} />
                    <span>{c}</span>
                  </button>
                ))}
              </nav>
            )}

            <div className="end">
              {model && (
                <div className={`place plot glass${id ? ' focused' : ''}`}>
                  {id > 0 ? (
                    <button title="Entire site" aria-label="Show entire site" onClick={() => select(0)}>
                      <Icon name="arrowLeft" />
                    </button>
                  ) : (
                    <Icon name="boundary" />
                  )}
                  <span title={id ? caption(selected[0]) : 'Entire site'}>{id ? caption(selected[0]) : 'Entire site'}</span>
                  <Icon name="down" />
                  <select
                    aria-label="Choose parcel"
                    value={id}
                    onChange={(e) => {
                      select(+e.target.value);
                      e.target.blur();
                    }}
                  >
                    <option value="0">Entire site</option>
                    {site.plots.map((p) => (
                      <option key={p.id} value={p.id}>
                        {caption(p)}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="glass info">
                <Tool name="Site information" icon="info" click={() => details.current?.showModal()} />
              </div>
            </div>
          </footer>
        </>
      )}

      {error && (
        <div className="error glass" role="alert">
          {error}
          {error.includes('render') && <button onClick={() => setRetry(retry + 1)}>Retry</button>}
        </div>
      )}

      <dialog
        ref={details}
        onClick={(e) => {
          if (e.target === e.currentTarget) details.current?.close();
        }}
      >
        <section>
          <div className="title">
            <h2>{site.name}</h2>
            <Tool name="Close information" icon="close" click={() => details.current?.close()} />
          </div>
          <p>{site.description}</p>
          <h3>{site.concept}</h3>
          <p>{site.area}. These illustrative layouts use traced boundaries. Check the original survey for measurements and land status.</p>
          {index === 1 && <p>Hatching identifies private land. The blue area is the pond.</p>}
          {index === 2 && (
            <p>
              Green, blue and yellow parcels remain undeveloped. Fine field lines are approximate. The blue parcel measures 0.28 acres. Yellow
              parcels total 3.35 acres and green parcels total 2.68 acres. The survey gives no individual sizes for those parcels or the two
              development zones. The internal roads are proposed.
            </p>
          )}
          {index === 3 && <p>The six labelled parcels total 64.11 acres. The plan lists 3.7 acres of roads and rounds the total to 68 acres.</p>}
          <h3>Map controls</h3>
          <p>
            Pick a parcel here or on the site plan to zoom to it in 3D. The gold outline marks your selection. Use Entire site or Escape to zoom back
            out. The building icon takes you to the central building.
          </p>
          <p>
            Each 3D site opens with trees and roads. Choose Final progression in Entire site to watch the campus take shape. Reset to trees lets you
            play it again. The site plan has separate layer controls.
          </p>
          <p>Drag to rotate, Shift-drag to pan, and pinch or scroll to zoom.</p>
          <p>
            Press H to hide the controls. Tap the map or press H again to restore them. Downloads keep the visible plot labels. Turn off Plot labels
            under Layers to export a clean map.
          </p>
          <small>{index === 0 ? 'Mannur plan and Google Maps imagery supplied by the project team.' : 'Based on the supplied survey plan.'}</small>
        </section>
      </dialog>
    </div>
  );
}
