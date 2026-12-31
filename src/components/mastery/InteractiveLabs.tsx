"use client";

import React, { useEffect, useRef, useState } from "react";
import { playVajraChime } from "@/lib/vajra/soundEngine";
import { ExtraPcmLabs, type ExtraLabId } from "@/components/mastery/ExtraPcmLabs";

export type LabId = "vec2d" | "vec3d" | "triangle" | "projectile" | "chem_gas" | ExtraLabId;

interface InteractiveLabsProps {
  defaultSubject: string;
  onLabExplored: (labId: LabId) => void;
}

export function InteractiveLabs({ defaultSubject, onLabExplored }: InteractiveLabsProps) {
  const initialLab: LabId =
    defaultSubject.toLowerCase().includes("phys")
      ? "projectile"
      : defaultSubject.toLowerCase().includes("chem")
      ? "chem_gas"
      : "vec2d";

  const [activeLab, setActiveLab] = useState<LabId>(initialLab);

  // 1. 2D Vector Lab state
  const [ax, setAx] = useState(3);
  const [ay, setAy] = useState(3);
  const [bx, setBx] = useState(4);
  const [by, setBy] = useState(1);
  const [showProj, setShowProj] = useState(true);
  const [showSum, setShowSum] = useState(true);
  const c2dRef = useRef<HTMLCanvasElement | null>(null);

  // 2. 3D Cross & Parallelepiped Lab state
  const [vA, setVA] = useState<[number, number, number]>([2, 0, 0]);
  const [vB, setVB] = useState<[number, number, number]>([0, 2, 0]);
  const [vC, setVC] = useState<[number, number, number]>([0, 0, 2]);
  const [rotY, setRotY] = useState(0.65);
  const [rotX, setRotX] = useState(0.42);
  const c3dRef = useRef<HTMLCanvasElement | null>(null);

  // 3. Triangle & Section Formula state
  const [mRatio, setMRatio] = useState(2);
  const [nRatio, setNRatio] = useState(1);
  const [externalDiv, setExternalDiv] = useState(false);
  const [triPts, setTriPts] = useState({ A: { x: 185, y: 48 }, B: { x: 75, y: 275 }, C: { x: 375, y: 275 } });
  const cTriRef = useRef<HTMLCanvasElement | null>(null);

  // 4. Physics Projectile Lab state
  const [uVel, setUVel] = useState(28);
  const [angleDeg, setAngleDeg] = useState(45);
  const [gravity, setGravity] = useState(9.8);
  const cProjRef = useRef<HTMLCanvasElement | null>(null);

  // 5. Chemistry Ideal Gas & pH Lab state
  const [moles, setMoles] = useState(1.0);
  const [tempK, setTempK] = useState(300);
  const [volL, setVolL] = useState(22.4);
  const [acidKaExp, setAcidKaExp] = useState(4.76);
  const [acidConc, setAcidConc] = useState(0.1);
  const cChemRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setActiveLab(initialLab);
  }, [initialLab]);

  useEffect(() => {
    onLabExplored(activeLab);
  }, [activeLab, onLabExplored]);

  // Draw Lab 1: 2D Vector Dot & Projection
  useEffect(() => {
    if (activeLab !== "vec2d") return;
    const canvas = c2dRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const cx = r.width / 2;
    const cy = r.height / 2;
    const sc = Math.min(r.width, r.height) / 12;
    const toX = (x: number) => cx + x * sc;
    const toY = (y: number) => cy - y * sc;

    ctx.clearRect(0, 0, r.width, r.height);
    ctx.strokeStyle = "rgba(148,163,184,0.18)";
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), r.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, toY(i)); ctx.lineTo(r.width, toY(i)); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(148,163,184,0.5)";
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(r.width, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, r.height); ctx.stroke();

    // Area parallelogram
    ctx.fillStyle = "rgba(56,189,248,0.12)";
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(ax), toY(ay));
    ctx.lineTo(toX(ax + bx), toY(ay + by));
    ctx.lineTo(toX(bx), toY(by));
    ctx.closePath();
    ctx.fill();

    const drawVec = (x2: number, y2: number, col: string, lbl: string, dash = false) => {
      ctx.save();
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
      if (dash) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(x2), toY(y2)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(toX(x2), toY(y2), 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "600 12px Inter, sans-serif";
      ctx.fillText(lbl, toX(x2) + 8, toY(y2) - 5);
      ctx.restore();
    };

    const dot = ax * bx + ay * by;
    const mb2 = bx * bx + by * by;
    if (showProj && mb2 > 0.01) {
      const k = dot / mb2;
      const px = k * bx;
      const py = k * by;
      ctx.save();
      ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(toX(ax), toY(ay)); ctx.lineTo(toX(px), toY(py)); ctx.stroke();
      ctx.restore();
      drawVec(px, py, "#f59e0b", "proj");
    }
    if (showSum) drawVec(ax + bx, ay + by, "#a855f7", "a+b", true);
    drawVec(ax, ay, "#38bdf8", "a");
    drawVec(bx, by, "#10b981", "b");
  }, [activeLab, ax, ay, bx, by, showProj, showSum]);

  // Draw Lab 2: 3D Cross & Parallelepiped
  useEffect(() => {
    if (activeLab !== "vec3d") return;
    const canvas = c3dRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const cx = r.width / 2;
    const cy = r.height / 2 + 16;
    const sc = 42;
    const proj = ([x, y, z]: [number, number, number]): [number, number] => {
      const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
      const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
      const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      return [cx + x1 * sc, cy - y2 * sc];
    };
    const add = (u: [number, number, number], v: [number, number, number]): [number, number, number] => [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
    const O: [number, number, number] = [0, 0, 0];
    const ab = add(vA, vB), ac = add(vA, vC), bc = add(vB, vC), abc = add(ab, vC);
    ctx.clearRect(0, 0, r.width, r.height);
    const faces: [number, number, number][][] = [[O, vA, ab, vB], [vC, ac, abc, bc], [O, vA, ac, vC], [vB, ab, abc, bc]];
    for (const f of faces) {
      ctx.fillStyle = "rgba(99,102,241,0.10)";
      ctx.strokeStyle = "rgba(129,140,248,0.38)";
      ctx.beginPath();
      f.forEach((p, idx) => { const [px, py] = proj(p); if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    const cross: [number, number, number] = [vA[1] * vB[2] - vA[2] * vB[1], vA[2] * vB[0] - vA[0] * vB[2], vA[0] * vB[1] - vA[1] * vB[0]];
    const vec = (v: [number, number, number], col: string, lbl: string) => {
      const [x0, y0] = proj(O), [x1, y1] = proj(v);
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.arc(x1, y1, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "600 12px Inter, sans-serif"; ctx.fillText(lbl, x1 + 6, y1 - 4);
    };
    vec(vA, "#38bdf8", "a");
    vec(vB, "#10b981", "b");
    vec(vC, "#f59e0b", "c");
    vec([cross[0] * 0.5, cross[1] * 0.5, cross[2] * 0.5], "#f43f5e", "a×b");
  }, [activeLab, vA, vB, vC, rotX, rotY]);

  // Draw Lab 3: Triangle & Section Formula
  useEffect(() => {
    if (activeLab !== "triangle") return;
    const canvas = cTriRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const { A, B, C } = triPts;
    ctx.clearRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(56,189,248,0.08)";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    const aLen = Math.hypot(B.x - C.x, B.y - C.y);
    const bLen = Math.hypot(A.x - C.x, A.y - C.y);
    const cLen = Math.hypot(A.x - B.x, A.y - B.y);
    const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
    const I = { x: (aLen * A.x + bLen * B.x + cLen * C.x) / (aLen + bLen + cLen), y: (aLen * A.y + bLen * B.y + cLen * C.y) / (aLen + bLen + cLen) };
    const denom = externalDiv ? mRatio - nRatio : mRatio + nRatio;
    const P = denom !== 0 ? { x: (mRatio * B.x + (externalDiv ? -nRatio : nRatio) * A.x) / denom, y: (mRatio * B.y + (externalDiv ? -nRatio : nRatio) * A.y) / denom } : null;
    const dotPt = (pt: { x: number; y: number }, col: string, lbl: string) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "600 11.5px Inter, sans-serif"; ctx.fillText(lbl, pt.x + 8, pt.y - 5);
    };
    dotPt(A, "#38bdf8", "A"); dotPt(B, "#38bdf8", "B"); dotPt(C, "#38bdf8", "C");
    dotPt(G, "#a855f7", "G (Centroid)"); dotPt(I, "#10b981", "I (Incenter)");
    if (P) dotPt(P, "#f59e0b", `P(${mRatio}:${nRatio})`);
  }, [activeLab, triPts, mRatio, nRatio, externalDiv]);

  // Draw Lab 4: Physics Projectile Trajectory
  useEffect(() => {
    if (activeLab !== "projectile") return;
    const canvas = cProjRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, r.width, r.height);
    const rad = (angleDeg * Math.PI) / 180;
    const ux = uVel * Math.cos(rad);
    const uy = uVel * Math.sin(rad);
    const T = (2 * uy) / gravity;
    const R = ux * T;
    const H = (uy * uy) / (2 * gravity);
    const padL = 36, padB = 34;
    const maxX = Math.max(120, R * 1.12);
    const maxY = Math.max(60, H * 1.25);
    const sx = (r.width - padL - 24) / maxX;
    const sy = (r.height - padB - 24) / maxY;
    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.beginPath();
    ctx.moveTo(padL, 16); ctx.lineTo(padL, r.height - padB); ctx.lineTo(r.width - 16, r.height - padB);
    ctx.stroke();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = (T * i) / 80;
      const x = ux * t;
      const y = uy * t - 0.5 * gravity * t * t;
      const px = padL + x * sx;
      const py = r.height - padB - y * sy;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // Peak marker
    const peakX = padL + (R / 2) * sx;
    const peakY = r.height - padB - H * sy;
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(peakX, peakY, 5, 0, Math.PI * 2); ctx.fill();
    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillText(`Hmax = ${H.toFixed(1)}m`, peakX + 8, peakY - 4);
    ctx.fillStyle = "#10b981";
    ctx.fillText(`Range = ${R.toFixed(1)}m`, padL + R * sx - 55, r.height - padB + 18);
  }, [activeLab, uVel, angleDeg, gravity]);

  // Draw Lab 5: Chemistry PV Isotherm Curve
  useEffect(() => {
    if (activeLab !== "chem_gas") return;
    const canvas = cChemRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, r.width, r.height);
    const Rgas = 0.0821;
    const padL = 42, padB = 34;
    const maxV = 50, maxP = 8;
    const sx = (r.width - padL - 20) / maxV;
    const sy = (r.height - padB - 20) / maxP;
    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.beginPath(); ctx.moveTo(padL, 16); ctx.lineTo(padL, r.height - padB); ctx.lineTo(r.width - 16, r.height - padB); ctx.stroke();
    ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.8;
    ctx.beginPath();
    let started = false;
    for (let v = 3; v <= maxV; v += 0.5) {
      const p = (moles * Rgas * tempK) / v;
      if (p > maxP) continue;
      const px = padL + v * sx;
      const py = r.height - padB - p * sy;
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    const curP = (moles * Rgas * tempK) / volL;
    if (curP <= maxP) {
      const cx = padL + volL * sx, cy = r.height - padB - curP * sy;
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = "600 11px Inter, sans-serif";
      ctx.fillText(`(${volL.toFixed(1)}L, ${curP.toFixed(2)} atm)`, cx + 8, cy - 6);
    }
  }, [activeLab, moles, tempK, volL]);

  const dot2d = ax * bx + ay * by;
  const ma2d = Math.hypot(ax, ay);
  const mb2d = Math.hypot(bx, by);
  const deg2d = ma2d * mb2d > 0.01 ? ((Math.acos(Math.max(-1, Math.min(1, dot2d / (ma2d * mb2d)))) * 180) / Math.PI).toFixed(1) : "0.0";
  const area2d = Math.abs(ax * by - ay * bx).toFixed(2);

  const cross3d = [vA[1] * vB[2] - vA[2] * vB[1], vA[2] * vB[0] - vA[0] * vB[2], vA[0] * vB[1] - vA[1] * vB[0]];
  const box3d = cross3d[0] * vC[0] + cross3d[1] * vC[1] + cross3d[2] * vC[2];

  const radP = (angleDeg * Math.PI) / 180;
  const tFlight = (2 * uVel * Math.sin(radP)) / gravity;
  const hMax = (uVel * uVel * Math.sin(radP) * Math.sin(radP)) / (2 * gravity);
  const rangeP = (uVel * uVel * Math.sin(2 * radP)) / gravity;

  const curPress = (moles * 0.0821 * tempK) / volL;
  const weakAcidPh = 0.5 * (acidKaExp - Math.log10(Math.max(0.0001, acidConc)));

  const labsMeta: Array<{ id: LabId; label: string }> = [
    { id: "vec2d", label: "1. 2D Dot & Projection" },
    { id: "vec3d", label: "2. 3D Cross & Volume" },
    { id: "triangle", label: "3. Triangle & Section" },
    { id: "projectile", label: "4. Physics Projectile Lab" },
    { id: "chem_gas", label: "5. Chem PV=nRT & pH Lab" },
    { id: "optics", label: "6. Optics Ray Lab" },
    { id: "circuits", label: "7. RC & Wheatstone Lab" },
    { id: "conics", label: "8. Conics Plotter" },
    { id: "organic", label: "9. Organic Roadmap" },
  ];

  return (
    <div className="space-y-4 vajra-page-enter">
      <div className="flex flex-wrap gap-2">
        {labsMeta.map((lb) => (
          <button
            key={lb.id}
            type="button"
            onClick={() => { setActiveLab(lb.id); playVajraChime("click"); }}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeLab === lb.id
                ? "bg-sky-500 text-slate-950 shadow-sm"
                : "border border-slate-800 bg-[#0b1122] text-slate-300 hover:border-sky-400/50"
            }`}
          >
            {lb.label}
          </button>
        ))}
      </div>

      {activeLab === "vec2d" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
            <canvas ref={c2dRef} className="w-full h-[360px] rounded-xl bg-[#070b17]" />
            <p className="mt-2 text-center text-[11px] text-slate-400">Adjust vector sliders to see dot product, projection &amp; parallelogram area update in real time.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
            <div className="font-bold text-sm text-white">2D Vector Controls</div>
            <div>a = ({ax}, {ay})<div className="grid grid-cols-2 gap-2 mt-1"><input type="range" min={-5} max={5} step={0.5} value={ax} onChange={(e) => setAx(+e.target.value)} /><input type="range" min={-5} max={5} step={0.5} value={ay} onChange={(e) => setAy(+e.target.value)} /></div></div>
            <div>b = ({bx}, {by})<div className="grid grid-cols-2 gap-2 mt-1"><input type="range" min={-5} max={5} step={0.5} value={bx} onChange={(e) => setBx(+e.target.value)} /><input type="range" min={-5} max={5} step={0.5} value={by} onChange={(e) => setBy(+e.target.value)} /></div></div>
            <div className="flex gap-4 pt-1">
              <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" checked={showProj} onChange={(e) => setShowProj(e.target.checked)} /> Projection</label>
              <label className="flex items-center gap-1.5 text-slate-300"><input type="checkbox" checked={showSum} onChange={(e) => setShowSum(e.target.checked)} /> a + b</label>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
              <div>|a| = {ma2d.toFixed(2)}, |b| = {mb2d.toFixed(2)}</div>
              <div>a · b = <strong className="text-sky-300">{dot2d.toFixed(2)}</strong></div>
              <div>Angle θ = {deg2d}°</div>
              <div>Scalar Proj = {mb2d > 0.01 ? (dot2d / mb2d).toFixed(2) : "0"}</div>
              <div>Area |a × b| = <strong className="text-emerald-300">{area2d}</strong></div>
            </div>
          </div>
        </div>
      )}

      {activeLab === "vec3d" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
            <canvas ref={c3dRef} className="w-full h-[360px] rounded-xl bg-[#070b17]" />
            <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-slate-400">
              <label className="flex items-center gap-2">Orbit Yaw <input type="range" min={-3.14} max={3.14} step={0.05} value={rotY} onChange={(e) => setRotY(+e.target.value)} /></label>
              <label className="flex items-center gap-2">Pitch <input type="range" min={-1.2} max={1.2} step={0.05} value={rotX} onChange={(e) => setRotX(+e.target.value)} /></label>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => { setVA([2,0,0]); setVB([0,2,0]); setVC([0,0,2]); }} className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">Orthogonal</button>
              <button type="button" onClick={() => { setVA([2,1,0]); setVB([0,2,0]); setVC([2,3,0]); }} className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">Coplanar</button>
              <button type="button" onClick={() => { setVA([2,1,0]); setVB([0,2,1]); setVC([1,0,2]); }} className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">Skew</button>
            </div>
            <div>a = ({vA.join(",")})<div className="grid grid-cols-3 gap-1 mt-1">{[0,1,2].map((i) => <input key={i} type="range" min={-3} max={3} value={vA[i]} onChange={(e) => { const n: [number,number,number] = [...vA]; n[i] = +e.target.value; setVA(n); }} />)}</div></div>
            <div>b = ({vB.join(",")})<div className="grid grid-cols-3 gap-1 mt-1">{[0,1,2].map((i) => <input key={i} type="range" min={-3} max={3} value={vB[i]} onChange={(e) => { const n: [number,number,number] = [...vB]; n[i] = +e.target.value; setVB(n); }} />)}</div></div>
            <div>c = ({vC.join(",")})<div className="grid grid-cols-3 gap-1 mt-1">{[0,1,2].map((i) => <input key={i} type="range" min={-3} max={3} value={vC[i]} onChange={(e) => { const n: [number,number,number] = [...vC]; n[i] = +e.target.value; setVC(n); }} />)}</div></div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
              <div>a × b = ({cross3d.join(", ")})</div>
              <div>Box [a b c] = <strong className="text-sky-300">{box3d}</strong></div>
              <div>Tetrahedron Vol = <strong className="text-emerald-300">{(Math.abs(box3d) / 6).toFixed(2)}</strong></div>
              {box3d === 0 && <div className="rounded bg-rose-500/20 px-2 py-1 text-center font-bold text-rose-300">COPLANAR (Vol = 0)</div>}
            </div>
          </div>
        </div>
      )}

      {activeLab === "triangle" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
            <canvas ref={cTriRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
            <div className="mt-2 flex flex-wrap justify-center gap-3 text-[11px] text-slate-400">
              <label className="flex items-center gap-1.5">Vertex A-X <input type="range" min={50} max={380} value={triPts.A.x} onChange={(e) => setTriPts((p) => ({ ...p, A: { ...p.A, x: +e.target.value } }))} /></label>
              <label className="flex items-center gap-1.5">Vertex A-Y <input type="range" min={30} max={180} value={triPts.A.y} onChange={(e) => setTriPts((p) => ({ ...p, A: { ...p.A, y: +e.target.value } }))} /></label>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
            <div className="font-bold text-sm text-white">Section Formula (m : n)</div>
            <div>m = {mRatio}<input type="range" min={1} max={5} value={mRatio} onChange={(e) => setMRatio(+e.target.value)} className="w-full mt-1" /></div>
            <div>n = {nRatio}<input type="range" min={1} max={5} value={nRatio} onChange={(e) => setNRatio(+e.target.value)} className="w-full mt-1" /></div>
            <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" checked={externalDiv} onChange={(e) => setExternalDiv(e.target.checked)} /> External Division</label>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
              <div>Centroid G = ({Math.round((triPts.A.x + triPts.B.x + triPts.C.x) / 3)}, {Math.round((triPts.A.y + triPts.B.y + triPts.C.y) / 3)})</div>
              <div>Mode: {externalDiv ? "External (mB - nA)/(m-n)" : "Internal (mB + nA)/(m+n)"}</div>
            </div>
          </div>
        </div>
      )}

      {activeLab === "projectile" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
            <canvas ref={cProjRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
            <div className="font-bold text-sm text-white">Kinematics / Projectile Parameters</div>
            <div>Initial Speed u = {uVel} m/s<input type="range" min={10} max={50} value={uVel} onChange={(e) => setUVel(+e.target.value)} className="w-full mt-1" /></div>
            <div>Launch Angle θ = {angleDeg}°<input type="range" min={10} max={85} value={angleDeg} onChange={(e) => setAngleDeg(+e.target.value)} className="w-full mt-1" /></div>
            <div>Gravity g = {gravity} m/s²<input type="range" min={1.6} max={15} step={0.2} value={gravity} onChange={(e) => setGravity(+e.target.value)} className="w-full mt-1" /></div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
              <div>Time of Flight T = <strong className="text-sky-300">{tFlight.toFixed(2)} s</strong></div>
              <div>Max Height H = <strong className="text-amber-300">{hMax.toFixed(2)} m</strong></div>
              <div>Horizontal Range R = <strong className="text-emerald-300">{rangeP.toFixed(2)} m</strong></div>
            </div>
          </div>
        </div>
      )}

      {activeLab === "chem_gas" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
            <canvas ref={cChemRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
            <div className="font-bold text-sm text-white">Ideal Gas (PV = nRT) &amp; Weak Acid pH</div>
            <div>Moles n = {moles.toFixed(1)} mol<input type="range" min={0.5} max={4} step={0.1} value={moles} onChange={(e) => setMoles(+e.target.value)} className="w-full mt-1" /></div>
            <div>Temperature T = {tempK} K<input type="range" min={200} max={600} step={10} value={tempK} onChange={(e) => setTempK(+e.target.value)} className="w-full mt-1" /></div>
            <div>Volume V = {volL.toFixed(1)} L<input type="range" min={5} max={45} step={0.5} value={volL} onChange={(e) => setVolL(+e.target.value)} className="w-full mt-1" /></div>
            <div className="border-t border-slate-800 pt-2">
              <div>Weak Acid pKa = {acidKaExp.toFixed(2)} · C = {acidConc.toFixed(2)} M</div>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <input type="range" min={2} max={10} step={0.1} value={acidKaExp} onChange={(e) => setAcidKaExp(+e.target.value)} />
                <input type="range" min={0.01} max={1} step={0.01} value={acidConc} onChange={(e) => setAcidConc(+e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
              <div>Pressure P = <strong className="text-emerald-300">{curPress.toFixed(2)} atm</strong></div>
              <div>Weak Acid pH ≈ <strong className="text-sky-300">{weakAcidPh.toFixed(2)}</strong></div>
            </div>
          </div>
        </div>
      )}
      {(activeLab === "optics" || activeLab === "circuits" || activeLab === "conics" || activeLab === "organic") && (
        <ExtraPcmLabs activeLab={activeLab} />
      )}
    </div>
  );
}
