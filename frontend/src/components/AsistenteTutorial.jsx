import React from "react";
export default function AsistenteTutorial({onClose, onSkip}){
  return (
    <div className="tutorial">
      <h2>Bienvenido a iA Arquitecto23 App</h2>
      <p>Con esta herramienta podrás crear planos 2D profesionales a partir de texto o un boceto.</p>
      <ol>
        <li>Genera desde texto: describe tu vivienda.</li>
        <li>Genera desde imagen: sube una foto de un croquis.</li>
        <li>Personaliza logo, tema y idioma en Ajustes.</li>
      </ol>
      <div className="actions">
        <button onClick={onClose}>Continuar</button>
        <button onClick={onSkip}>Saltar tutorial</button>
      </div>
    </div>
  );
}
