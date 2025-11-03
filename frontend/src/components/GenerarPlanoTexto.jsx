import React, { useState } from "react";
import { generatePlanText } from "../utils/api";

export default function GenerarPlanoTexto({ onPlan }){
  const [brief, setBrief] = useState('vivienda 8.00 x 12.00 m. Muros exteriores 0.25 m, interiores 0.12 m. Entrada principal en fachada...');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await generatePlanText(brief);
      if (res?.plan) onPlan(res.plan);
      else setMsg('No se recibió un plano válido.');
    } catch (e) {
      setMsg('Error: ' + String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <h3>Generar desde texto</h3>
      <textarea value={brief} onChange={(e)=>setBrief(e.target.value)} />
      <button onClick={handleGenerate} disabled={loading}>{loading ? 'Generando...' : 'Generar plano'}</button>
      {msg && <div className="msg">{msg}</div>}
    </div>
  );
}
