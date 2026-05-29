import { ReactElement } from 'react';
import { Outlet } from 'react-router-dom';
import { Triangle } from 'lucide-react';
import './AuthLayout.css';

export const AuthLayout = (): ReactElement => (
  <div className="auth-layout">
    {/* CREDITS: https://github.com/DarthGigi for the brand panel design inspiration */}

    <div className="auth-layout__brand">
      <div className="auth-layout__logo">
        <div className="auth-layout__logo-mark">
          {/* TODO: Migrate to SVG for better scaling & bpo */}
          <img
            src="https://orqafpv.com/favicons/favicon-32x32.png"
            alt="Orqa Logo"
            width={24}
            height={24}
          />
        </div>
        <span className="auth-layout__logo-name">Orqa Dashboard</span>
      </div>

      <div className="auth-layout__deco-container">
        <Triangle className="auth-layout__deco-icon auth-layout__deco-icon--1" size={480} />
        <Triangle className="auth-layout__deco-icon auth-layout__deco-icon--2" size={120} />
        <Triangle className="auth-layout__deco-icon auth-layout__deco-icon--3" size={60} />
      </div>
    </div>

    <div className="auth-layout__form-panel">
      <div className="auth-layout__form-container">
        <Outlet />
      </div>
    </div>
  </div>
);
