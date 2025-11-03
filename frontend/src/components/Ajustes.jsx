import React, { useState } from "react";

export default function Ajustes({ onClose, setMode, lang, setLang }){
  const [logoPreview, setLogoPreview] = useState(localStorage.getItem('ia_logo') || null);
  const [modeLocal, setModeLocal] = useState(localStorage.getItem('ia_mode') || 'visual');
  const [langLocal, setLangLocal] = useState(localStorage.getItem('ia_lang') || 'es');
  const [apiKey, setApiKey] = useState(localStorage.getItem('ia_openai_key') || '');

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLogoPreview(reader.result);
      localStorage.setItem('ia_logo', reader.result);
    };
    reader.readAsDataURL(file);
  };

  const applySettings = () => {
    localStorage.setItem('ia_mode', modeLocal);
    localStorage.setItem('ia_lang', langLocal);
    localStorage.setItem('ia_openai_key', apiKey);
    setMode(modeLocal);
    setLang(langLocal);
    onClose();
  };

  return (
    <div className="modal">
      <h3>Ajustes</h3>
      <div>
        <label>Logo (subir):</label>
        <input type="file" accept="image/*" onChange={handleLogo} />
        {logoPreview && <div><img src={logoPreview} alt="preview" style={{width:160}}/></div>}
      </div>
      <div>
        <label>Estilo:</label>
        <select value={modeLocal} onChange={(e)=>setModeLocal(e.target.value)}>
          <option value="visual">Visual (cliente)</option>
          <option value="tecnico">Técnico (arquitecto)</option>
        </select>
      </div>
      <div>
        <label>Idioma:</label>
        <select value={langLocal} onChange={(e)=>setLangLocal(e.target.value)}>
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </div>
      <div>
        <label>API Key (opcional, se guarda en local):</label>
        <input type="text" value={apiKey} onChange={(e)=>setApiKey(e.target.value)} placeholder="sk-..." />
      </div>
      <div className="actions">
        <button onClick={applySettings}>Guardar</button>
        <button onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}
