import React, { useEffect, useState } from "react";
import SplashScreen from './components/SplashScreen';
import AsistenteTutorial from './components/AsistenteTutorial';
import GenerarPlanoTexto from './components/GenerarPlanoTexto';
import GenerarPlanoImagen from './components/GenerarPlanoImagen';
import Ajustes from './components/Ajustes';
import PlanRenderer from './components/PlanRenderer';
import examplePlan from './data/example-plan.json';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);
  const [plan, setPlan] = useState(null);
  const [mode, setMode] = useState(localStorage.getItem('ia_mode') || 'visual'); // visual or tecnico
  const [lang, setLang] = useState(localStorage.getItem('ia_lang') || 'es');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const splashTimeout = setTimeout(() => {
      setShowSplash(false);
      const skip = localStorage.getItem('ia_skip_tutorial');
      if (!skip) setShowTutorial(true);
      setPlan(examplePlan);
    }, 2000);
    return () => clearTimeout(splashTimeout);
  }, []);

  return (
    <div className={`app ${mode}`}>
      {showSplash && <SplashScreen />}
      {!showSplash && showTutorial && (
        <AsistenteTutorial onClose={() => setShowTutorial(false)} onSkip={() => { setShowTutorial(false); localStorage.setItem('ia_skip_tutorial','1'); }} />
      )}

      <header className="header">
        <div className="logo"><img src="/assets/logo-default.svg" alt="iA Arquitecto23 App" /></div>
        <h1>iA Arquitecto23 App | Diseña tu plano 2D con inteligencia artificial</h1>
        <div className="controls">
          <button onClick={() => setShowSettings(true)}>⚙️ Ajustes</button>
        </div>
      </header>

      <main className="main">
        <section className="left">
          <GenerarPlanoTexto onPlan={setPlan} />
          <GenerarPlanoImagen onPlan={setPlan} />
        </section>
        <section className="right">
          {plan ? <PlanRenderer plan={plan} mode={mode} /> : <div>No hay plano seleccionado.</div>}
        </section>
      </main>

      {showSettings && <Ajustes onClose={() => setShowSettings(false)} setMode={setMode} lang={lang} setLang={setLang} />}
    </div>
  );
}
