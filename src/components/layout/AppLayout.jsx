
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Menu, X } from "lucide-react";

function AppLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-layout-content">
        <header className="app-mobile-header">
          <div className="app-logo">
            <div className="app-logo-icon">
              <span>✦</span>
            </div>
            <span>Second<span>Brain</span></span>
          </div>

          <button
            className="app-mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="app-mobile-menu">
            <Sidebar onClose={() => setMobileMenuOpen(false)} />
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

export default AppLayout;
