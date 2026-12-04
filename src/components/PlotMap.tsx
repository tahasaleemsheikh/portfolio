import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/*
 * A small housing society drawn in Three.js: a grid of plots split by roads, each plot
 * extruded by its development class (Low / Medium / High). A nod to Terralyt.
 * Drag to turn it (mouse), hover or tap a plot to read it.
 */

type Cls = 'Low' | 'Medium' | 'High'
type Plot = { x: number; z: number; h: number; cls: Cls; label: string; delay: number }
type Tip = { x: number; y: number; plot: Plot } | null

const COLS = 15
const ROWS = 11
const BLOCKS = 'ABCDEFGHIJKL'

// Deterministic pseudo-random, so the map is the same on every visit
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function buildPlots(): Plot[] {
  const plots: Plot[] = []
  let n = 0
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c % 4 === 3 || r % 4 === 3) continue // roads
      const i = r * COLS + c
      if (rnd(i + 7) < 0.09) continue // park or empty lot
      const v = rnd(i)
      // Denser near the gate (one corner), thinning out towards the edges
      const d = Math.hypot(c - 1, r - 1) / Math.hypot(COLS, ROWS)
      const score = v * 0.55 + (1 - d) * 0.6
      const cls: Cls = score > 0.86 ? 'High' : score > 0.58 ? 'Medium' : 'Low'
      const h = cls === 'High' ? 1.5 + v * 1.7 : cls === 'Medium' ? 0.75 + v * 0.6 : 0.16 + v * 0.28
      const block = BLOCKS[Math.floor(c / 4) + 4 * Math.floor(r / 4)]
      n++
      plots.push({
        x: c - (COLS - 1) / 2,
        z: r - (ROWS - 1) / 2,
        h,
        cls,
        label: `Plot ${String(n).padStart(3, '0')} · Block ${block}`,
        delay: 0.25 + (c + r) * 0.045,
      })
    }
  }
  return plots
}

const PLOTS = buildPlots()
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3)

function palette() {
  const s = getComputedStyle(document.documentElement)
  const v = (name: string, fallback: string) => new THREE.Color(s.getPropertyValue(name).trim() || fallback)
  const ink = v('--ink', '#141413')
  const paper = v('--paper', '#f1efe9')
  const accent = v('--accent', '#e2471b')
  return {
    Low: paper.clone().lerp(ink, 0.1),
    Medium: paper.clone().lerp(ink, 0.3),
    High: accent,
    hover: ink,
    line: paper.clone().lerp(ink, 0.45),
  }
}

export default function PlotMap() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<Tip>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    const canvas = renderer.domElement
    canvas.style.display = 'block'
    canvas.style.touchAction = 'pan-y'
    canvas.style.cursor = 'grab'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
    camera.position.set(20, 15, 20)
    camera.lookAt(0, 0.6, 0)

    const world = new THREE.Group()
    scene.add(world)

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9a958c, 1.7))
    const sun = new THREE.DirectionalLight(0xffffff, 2.4)
    sun.position.set(-9, 22, 12)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.radius = 4
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 70 })
    scene.add(sun)

    // Ground only receives shadow, so the page's paper shows through
    const groundGeo = new THREE.PlaneGeometry(COLS + 4, ROWS + 4)
    const groundMat = new THREE.ShadowMaterial({ opacity: 0.14 })
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    world.add(ground)

    // Society boundary
    const edgeGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(COLS + 0.8, ROWS + 0.8))
    const edgeMat = new THREE.LineBasicMaterial()
    const edge = new THREE.LineSegments(edgeGeo, edgeMat)
    edge.rotation.x = -Math.PI / 2
    edge.position.y = 0.005
    world.add(edge)

    // Plots, one instance each
    const boxGeo = new THREE.BoxGeometry(0.8, 1, 0.8)
    boxGeo.translate(0, 0.5, 0)
    const boxMat = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 })
    const mesh = new THREE.InstancedMesh(boxGeo, boxMat, PLOTS.length)
    mesh.castShadow = true
    mesh.receiveShadow = true
    // Heights animate, so give it a fixed, generous bound for culling and picking
    mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20)
    world.add(mesh)

    let colors = palette()
    let hovered = -1
    const paint = () => {
      PLOTS.forEach((p, i) => mesh.setColorAt(i, i === hovered ? colors.hover : colors[p.cls]))
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      edgeMat.color.copy(colors.line)
    }
    paint()

    const lift = new Float32Array(PLOTS.length)
    const dummy = new THREE.Object3D()

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      const aspect = w / h
      const halfH = Math.max(5.6, 10.2 / aspect)
      camera.left = -halfH * aspect
      camera.right = halfH * aspect
      camera.top = halfH
      camera.bottom = -halfH
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    // Interaction
    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    let rot = -0.35
    let dragging = false
    let lastX = 0
    let moved = 0

    const pick = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      const hit = ray.intersectObject(mesh)[0]
      const id = hit?.instanceId ?? -1
      if (id !== hovered) {
        hovered = id
        paint()
      }
      setTip(id >= 0 ? { x: e.clientX - rect.left, y: e.clientY - rect.top, plot: PLOTS[id] } : null)
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return pick(e)
      dragging = true
      moved = 0
      lastX = e.clientX
      canvas.style.cursor = 'grabbing'
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX
        lastX = e.clientX
        moved += Math.abs(dx)
        rot += dx * 0.008
        if (moved > 3) setTip(null)
        return
      }
      if (e.pointerType === 'mouse') pick(e)
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      canvas.style.cursor = 'grab'
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
    }
    const onLeave = () => {
      if (dragging) return
      hovered = -1
      paint()
      setTip(null)
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('pointerleave', onLeave)

    // Follow the site's light / dark theme
    const mo = new MutationObserver(() => {
      colors = palette()
      paint()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    // Only render while on screen
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(host)

    const start = performance.now()
    let last = start
    let raf = 0
    function frame(now: number) {
      raf = 0
      if (!visible) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = (now - start) / 1000

      if (!dragging && !reduce) rot += dt * 0.07
      world.rotation.y = rot

      for (let i = 0; i < PLOTS.length; i++) {
        const p = PLOTS[i]
        const grow = reduce ? 1 : easeOut((t - p.delay) / 1.1)
        lift[i] += ((i === hovered ? 0.6 : 0) - lift[i]) * Math.min(1, dt * 12)
        dummy.position.set(p.x, 0, p.z)
        dummy.scale.set(1, Math.max(0.001, p.h * grow + lift[i]), 1)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true

      renderer.render(scene, camera)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerleave', onLeave)
      boxGeo.dispose()
      boxMat.dispose()
      groundGeo.dispose()
      groundMat.dispose()
      edgeGeo.dispose()
      edgeMat.dispose()
      mesh.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }, [])

  if (failed) return null

  return (
    <div className="relative size-full">
      <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />

      {tip && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap border border-line bg-paper px-3 py-2 shadow-sm"
          style={{ left: tip.x, top: tip.y }}
        >
          <p className="label text-ink">{tip.plot.label}</p>
          <p className="mt-0.5 text-[13px]">
            Development: <span className={tip.plot.cls === 'High' ? 'text-accent' : ''}>{tip.plot.cls}</span>
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-4 left-0 flex items-center gap-4">
        {(['Low', 'Medium', 'High'] as const).map((c) => (
          <span key={c} className="label inline-flex items-center gap-1.5">
            <span
              className={`inline-block size-2.5 border border-line ${
                c === 'High' ? 'bg-accent' : c === 'Medium' ? 'bg-ink/30' : 'bg-ink/10'
              }`}
            />
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
