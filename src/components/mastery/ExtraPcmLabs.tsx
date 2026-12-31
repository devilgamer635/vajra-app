"use client";

import React, { useEffect, useRef, useState } from "react";

export type ExtraLabId = "optics" | "circuits" | "conics" | "organic";

const ORGANIC_PATHWAYS = [
  { start: "Haloalkane (R-X)", reagent: "aq. KOH / Δ", product: "Alcohol (R-OH)", mechanism: "SN1 / SN2 Nucleophilic Substitution" },
  { start: "Haloalkane (R-X)", reagent: "alc. KOH / Δ", product: "Alkene (C=C)", mechanism: "E2 Elimination (Saytzeff major)" },
  { start: "1° Alcohol (R-CH2OH)", reagent: "PCC / CH2Cl2", product: "Aldehyde (R-CHO)", mechanism: "Mild selective oxidation (stops at aldehyde)" },
  { start: "1° Alcohol (R-CH2OH)", reagent: "KMnO4 / H+", product: "Carboxylic Acid (R-COOH)", mechanism: "Strong complete oxidation" },
  { start: "Aldehyde (R-CHO)", reagent: "Zn-Hg / conc. HCl", product: "Alkane (R-CH3)", mechanism: "Clemmensen Reduction (acid-sensitive avoid)" },
  { start: "Aldehyde / Ketone", reagent: "NH2-NH2 / KOH, Glycol", product: "Alkane", mechanism: "Wolff-Kishner Reduction (base medium)" },
  { start: "Phenol", reagent: "CHCl3 + aq. NaOH → H+", product: "Salicylaldehyde (o-CHO)", mechanism: "Reimer-Tiemann (:CCl2 electrophile)" },
  { start: "Aniline (Ph-NH2)", reagent: "NaNO2 + HCl (0–5°C)", product: "Benzene Diazonium Chloride", mechanism: "Diazotisation (gateway to Sandmeyer)" },
  { start: "Diazonium Salt", reagent: "CuCl / HCl or CuCN", product: "Chlorobenzene / Benzonitrile", mechanism: "Sandmeyer Reaction" },
];

export function ExtraPcmLabs({ activeLab }: { activeLab: ExtraLabId }) {
  // 6. Optics Ray Diagram
  const [lensType, setLensType] = useState<"convex" | "concave">("convex");
  const [focalLen, setFocalLen] = useState(15);
  const [objDist, setObjDist] = useState(30);
  const opticsRef = useRef<HTMLCanvasElement | null>(null);

  // 7. RC Circuit & Wheatstone
  const [v0, setV0] = useState(12);
  const [rOhm, setROhm] = useState(10);
  const [cMf, setCMf] = useState(5);
  const [wP, setWP] = useState(10);
  const [wQ, setWQ] = useState(20);
  const [wR, setWR] = useState(15);
  const [wS, setWS] = useState(30);
  const circuitRef = useRef<HTMLCanvasElement | null>(null);

  // 8. Conic Plotter
  const [conicType, setConicType] = useState<"parabola" | "ellipse" | "hyperbola">("ellipse");
  const [paramA, setParamA] = useState(4);
  const [paramB, setParamB] = useState(2.5);
  const conicRef = useRef<HTMLCanvasElement | null>(null);

  // 9. Organic Roadmap filter
  const [orgFilter, setOrgFilter] = useState("");

  // Draw Optics
  useEffect(() => {
    if (activeLab !== "optics") return;
    const canvas = opticsRef.current;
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

    const cx = r.width / 2;
    const cy = r.height / 2;
    const sc = 4.5;
    const f = lensType === "convex" ? focalLen : -focalLen;
    const u = -objDist;
    const invV = 1 / f + 1 / u;
    const v = Math.abs(invV) < 1e-4 ? 999 : 1 / invV;
    const m = v / u;
    const hObj = 52;
    const hImg = Math.max(-110, Math.min(110, hObj * m));

    // Principal axis
    ctx.strokeStyle = "rgba(148,163,184,0.45)";
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(r.width - 16, cy);
    ctx.stroke();

    // Lens vertical
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 24);
    ctx.lineTo(cx, r.height - 24);
    ctx.stroke();

    // Focus markers
    for (const fx of [cx - focalLen * sc, cx + focalLen * sc]) {
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(fx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Object arrow
    const ox = cx + u * sc;
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, cy);
    ctx.lineTo(ox, cy - hObj);
    ctx.stroke();

    // Image arrow
    if (Math.abs(v) < 200) {
      const ix = cx + v * sc;
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ix, cy);
      ctx.lineTo(ix, cy - hImg);
      ctx.stroke();

      // Ray 1: parallel -> focus
      ctx.strokeStyle = "rgba(56,189,248,0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox, cy - hObj);
      ctx.lineTo(cx, cy - hObj);
      ctx.lineTo(ix, cy - hImg);
      ctx.stroke();

      // Ray 2: optical center
      ctx.strokeStyle = "rgba(168,85,247,0.65)";
      ctx.beginPath();
      ctx.moveTo(ox, cy - hObj);
      ctx.lineTo(cx, cy);
      ctx.lineTo(ix, cy - hImg);
      ctx.stroke();
    }
  }, [activeLab, lensType, focalLen, objDist]);

  // Draw RC Charging Curve
  useEffect(() => {
    if (activeLab !== "circuits") return;
    const canvas = circuitRef.current;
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

    const tau = (rOhm * cMf) / 1000; // seconds
    const padL = 42, padB = 34;
    const maxT = Math.max(0.2, tau * 5);
    const sx = (r.width - padL - 20) / maxT;
    const sy = (r.height - padB - 24) / Math.max(1, v0 * 1.15);

    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.beginPath();
    ctx.moveTo(padL, 16);
    ctx.lineTo(padL, r.height - padB);
    ctx.lineTo(r.width - 16, r.height - padB);
    ctx.stroke();

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = (maxT * i) / 80;
      const vt = v0 * (1 - Math.exp(-t / Math.max(0.001, tau)));
      const px = padL + t * sx;
      const py = r.height - padB - vt * sy;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Mark t = tau (63.2%)
    const tx = padL + tau * sx;
    const ty = r.height - padB - v0 * 0.632 * sy;
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(tx, ty, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillText(`τ = ${(tau * 1000).toFixed(0)}ms (63.2%)`, tx + 8, ty - 4);
  }, [activeLab, v0, rOhm, cMf]);

  // Draw Conics
  useEffect(() => {
    if (activeLab !== "conics") return;
    const canvas = conicRef.current;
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

    const cx = r.width / 2;
    const cy = r.height / 2;
    const sc = Math.min(r.width, r.height) / 14;
    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(r.width, cy);
    ctx.moveTo(cx, 0); ctx.lineTo(cx, r.height);
    ctx.stroke();

    ctx.strokeStyle = "#a855f7";
    ctx.lineWidth = 2.6;
    if (conicType === "ellipse") {
      ctx.beginPath();
      ctx.ellipse(cx, cy, paramA * sc, paramB * sc, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (conicType === "parabola") {
      ctx.beginPath();
      for (let y = -6; y <= 6; y += 0.1) {
        const x = (y * y) / (4 * Math.max(0.5, paramA * 0.5));
        const px = cx + x * sc;
        const py = cy - y * sc;
        if (y === -6) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        for (let t = -1.6; t <= 1.6; t += 0.06) {
          const x = sign * paramA * Math.cosh(t);
          const y = paramB * Math.sinh(t);
          const px = cx + x * sc;
          const py = cy - y * sc;
          if (t === -1.6) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
  }, [activeLab, conicType, paramA, paramB]);

  if (activeLab === "optics") {
    const f = lensType === "convex" ? focalLen : -focalLen;
    const u = -objDist;
    const invV = 1 / f + 1 / u;
    const v = Math.abs(invV) < 1e-4 ? Infinity : 1 / invV;
    const m = Number.isFinite(v) ? v / u : Infinity;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
          <canvas ref={opticsRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
          <p className="mt-2 text-center text-[11px] text-slate-400">Green: Object · Red: Image · Gold dots: Focus F</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
          <div className="font-bold text-sm text-white">Thin Lens Ray Lab (1/v − 1/u = 1/f)</div>
          <div className="grid grid-cols-2 gap-2">
            {(["convex", "concave"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setLensType(t)} className={`rounded-xl py-1.5 font-bold capitalize ${lensType === t ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>
                {t} Lens
              </button>
            ))}
          </div>
          <div>Focal Length |f| = {focalLen} cm<input type="range" min={8} max={30} value={focalLen} onChange={(e) => setFocalLen(+e.target.value)} className="w-full mt-1" /></div>
          <div>Object Distance |u| = {objDist} cm<input type="range" min={5} max={60} value={objDist} onChange={(e) => setObjDist(+e.target.value)} className="w-full mt-1" /></div>
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
            <div>Image v = <strong className="text-sky-300">{Number.isFinite(v) ? v.toFixed(1) + " cm" : "∞ (At Focus)"}</strong></div>
            <div>Magnification m = <strong className="text-emerald-300">{Number.isFinite(m) ? m.toFixed(2) + "x" : "∞"}</strong></div>
            <div>Nature: <strong>{v > 0 ? "Real & Inverted" : "Virtual & Erect"}</strong></div>
          </div>
        </div>
      </div>
    );
  }

  if (activeLab === "circuits") {
    const tauMs = rOhm * cMf;
    const balanced = Math.abs(wP * wS - wQ * wR) < 0.01;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
          <canvas ref={circuitRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
          <p className="mt-2 text-center text-[11px] text-slate-400">RC Charging Curve: V(t) = V₀(1 − e^(-t/RC))</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
          <div className="font-bold text-sm text-white">RC Circuit &amp; Wheatstone Bridge</div>
          <div>Source V₀ = {v0} V<input type="range" min={2} max={24} value={v0} onChange={(e) => setV0(+e.target.value)} className="w-full mt-1" /></div>
          <div>R = {rOhm} Ω · C = {cMf} mF (τ = {tauMs} ms)
            <div className="grid grid-cols-2 gap-2 mt-1">
              <input type="range" min={2} max={50} value={rOhm} onChange={(e) => setROhm(+e.target.value)} />
              <input type="range" min={1} max={20} value={cMf} onChange={(e) => setCMf(+e.target.value)} />
            </div>
          </div>
          <div className="border-t border-slate-800 pt-2.5 space-y-2">
            <div className="font-bold text-sky-300">Wheatstone Bridge (P/Q = R/S)</div>
            <div className="grid grid-cols-4 gap-1.5">
              <input type="number" value={wP} onChange={(e) => setWP(+e.target.value)} className="rounded-lg border border-slate-700 bg-[#070b17] px-2 py-1 text-center font-mono" />
              <input type="number" value={wQ} onChange={(e) => setWQ(+e.target.value)} className="rounded-lg border border-slate-700 bg-[#070b17] px-2 py-1 text-center font-mono" />
              <input type="number" value={wR} onChange={(e) => setWR(+e.target.value)} className="rounded-lg border border-slate-700 bg-[#070b17] px-2 py-1 text-center font-mono" />
              <input type="number" value={wS} onChange={(e) => setWS(+e.target.value)} className="rounded-lg border border-slate-700 bg-[#070b17] px-2 py-1 text-center font-mono" />
            </div>
            <div className={`rounded-lg px-3 py-1.5 text-center font-bold ${balanced ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
              {balanced ? "BALANCED (I_g = 0, P·S = Q·R)" : `Unbalanced (P·S=${wP * wS} ≠ Q·R=${wQ * wR})`}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeLab === "conics") {
    const ecc =
      conicType === "parabola"
        ? "1.00"
        : conicType === "ellipse"
        ? Math.sqrt(Math.max(0, 1 - (Math.min(paramA, paramB) ** 2) / (Math.max(paramA, paramB) ** 2))).toFixed(3)
        : Math.sqrt(1 + (paramB ** 2) / (paramA ** 2)).toFixed(3);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
          <canvas ref={conicRef} className="w-full h-[340px] rounded-xl bg-[#070b17]" />
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 text-xs">
          <div className="font-bold text-sm text-white">Conic Sections Plotter</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(["parabola", "ellipse", "hyperbola"] as const).map((ct) => (
              <button key={ct} type="button" onClick={() => setConicType(ct)} className={`rounded-xl py-1.5 font-bold capitalize ${conicType === ct ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>
                {ct}
              </button>
            ))}
          </div>
          <div>Parameter a = {paramA.toFixed(1)}<input type="range" min={1} max={5.5} step={0.1} value={paramA} onChange={(e) => setParamA(+e.target.value)} className="w-full mt-1" /></div>
          {conicType !== "parabola" && (
            <div>Parameter b = {paramB.toFixed(1)}<input type="range" min={1} max={5.5} step={0.1} value={paramB} onChange={(e) => setParamB(+e.target.value)} className="w-full mt-1" /></div>
          )}
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 font-mono text-[11px] space-y-1 text-slate-200">
            <div>Eccentricity e = <strong className="text-sky-300">{ecc}</strong></div>
            <div>Latus Rectum = <strong className="text-emerald-300">{conicType === "parabola" ? (2 * paramA).toFixed(2) : ((2 * paramB * paramB) / paramA).toFixed(2)}</strong></div>
          </div>
        </div>
      </div>
    );
  }

  // Organic Reaction Roadmap
  const q = orgFilter.trim().toLowerCase();
  const rows = ORGANIC_PATHWAYS.filter(
    (p) => !q || p.start.toLowerCase().includes(q) || p.reagent.toLowerCase().includes(q) || p.product.toLowerCase().includes(q) || p.mechanism.toLowerCase().includes(q)
  );
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-white">Interactive Organic Reaction Roadmap</h3>
          <p className="text-xs text-slate-400">Filter by substrate, reagent (PCC, KOH, NaNO2) or named reaction</p>
        </div>
        <input
          type="text"
          value={orgFilter}
          onChange={(e) => setOrgFilter(e.target.value)}
          placeholder="Search reagent or reaction..."
          className="rounded-xl border border-slate-700 bg-[#070b17] px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-sky-400"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        {rows.map((r) => (
          <div key={r.start + r.reagent} className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-1 text-[11px]">
              <span className="font-bold text-sky-300">{r.start}</span>
              <span className="text-slate-500">&rarr;</span>
              <span className="font-bold text-emerald-300">{r.product}</span>
            </div>
            <div className="rounded-lg bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 font-mono text-[11px] text-amber-200">
              Reagent: {r.reagent}
            </div>
            <div className="text-[11px] text-slate-400">{r.mechanism}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
