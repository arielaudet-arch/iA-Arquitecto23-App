import React from "react";

export default function PlanRenderer({ plan, mode='visual' }){
  if (!plan) return null;
  const SCALE = 80;
  const m = (x) => x * SCALE;

  return (
    <div className="plan-container">
      <svg viewBox={`0 0 ${m(plan.width)} ${m(plan.height)}`} width={m(plan.width)} height={m(plan.height)}>
        <rect x="0" y="0" width={m(plan.width)} height={m(plan.height)} fill={mode==='visual'?'#f7f5f2':'#ffffff'} />
        {plan.walls?.map(w => (
          <line key={w.id} x1={m(w.x1)} y1={m(w.y1)} x2={m(w.x2)} y2={m(w.y2)} stroke="#333" strokeWidth={Math.max(1, m(w.thickness))} />
        ))}
        {plan.rooms?.map(r => (
          <g key={r.id}>
            <polygon points={r.polygon.map(p=>`${m(p.x)},${m(p.y)}`).join(' ')} fill={mode==='visual'?'#fff8e6':'#ffffff'} stroke="#ddd" />
            <text x={m(r.polygon[0].x)+6} y={m(r.polygon[0].y)+18} fontSize="12">{r.name}</text>
          </g>
        ))}
        {plan.furniture?.map(f => (
          <rect key={f.id} x={m(f.x)} y={m(f.y)} width={m(f.width)} height={m(f.height)} rx="4" fill="#c79a5b" stroke="#8b5e34" />
        ))}
      </svg>
      <div className="plan-actions">
        <button onClick={() => { alert('Exportar PNG aún no implementado en demo offline'); }}>Exportar PNG</button>
        <button onClick={() => { alert('Exportar PDF aún no implementado en demo offline'); }}>Exportar PDF</button>
      </div>
    </div>
  );
}
