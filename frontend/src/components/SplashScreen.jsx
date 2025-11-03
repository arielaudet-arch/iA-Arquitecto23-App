import React from "react";
export default function SplashScreen(){
  return (
    <div className="splash">
      <img src="/assets/logo-default.svg" alt="logo" style={{width:320}}/>
      <p className="subtitle">Diseña tu plano 2D con inteligencia artificial</p>
      <div className="spinner" />
    </div>
  );
}
