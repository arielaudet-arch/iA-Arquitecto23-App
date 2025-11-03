import React, { useState } from "react";
import { generatePlanImage } from "../utils/api";

export default function GenerarPlanoImagen({ onPlan }){
  const [file, setFile] = useState(null);
  const [brief, setBrief] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleUpload = async () => {
    if (!file) { setMsg('Selecciona una imagen.'); return; }
    setLoading(true); setMsg(null);
    try {
      const res = await generatePlanImage(file, brief);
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
      <h3>Generar desde dibujo / foto</h3>
      <input type="file" accept="image/*" onChange={(e)=>setFile(e.target.files[0])} />
      <textarea placeholder="Descripción opcional..." value={brief} onChange={(e)=>setBrief(e.target.value)} />
      <button onClick={handleUpload} disabled={loading}>{loading ? 'Interpretando...' : 'Subir imagen'}</button>
      {msg && <div className="msg">{msg}</div>}
    </div>
  );
}
