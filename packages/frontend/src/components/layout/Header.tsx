<<<<<<< HEAD
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { DropdownButton } from '@/components/ui/DropdownButton';

import { AuthDoorIcon } from '@/components/ui/AuthDoorIcon';

export const Header: React.FC = () => {
    return (
        <header
            className="sticky top-0 z-50 h-16 flex items-center px-6 justify-between shadow-sm"
            style={{
                backgroundColor: '#FFFFFF',
                borderBottom: '1px solid #E5E5E5'
            }}
        >
            {/* Logo on Left */}
            {/* Logo on Left */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity" aria-label="D-Drive Home">
                <img
                    src="/logo.png"
                    alt="D-Drive Home"
                    className="h-12 w-auto object-contain"
                />
            </Link>

            {/* Sign Up and Login buttons on Right */}
            <nav className="flex items-center gap-6">
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-slate-900 group-hover:text-blue-900 transition-colors">Sign Up</span>
                            <AuthDoorIcon className="text-slate-900 group-hover:text-blue-900 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="signup"
                    size="sm"
                    hideChevron
                    className="h-12 border-slate-300 hover:border-blue-600 hover:bg-white transition-all duration-300 px-5"
                />
                <DropdownButton
                    label={
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-medium text-slate-900 group-hover:text-green-900 transition-colors">Log In</span>
                            <AuthDoorIcon className="text-slate-900 group-hover:text-green-900 transition-colors" />
                        </div>
                    }
                    variant="outline"
                    mode="login"
                    size="sm"
                    hideChevron
                    className="h-12 border-slate-300 hover:border-green-600 hover:bg-white transition-all duration-300 px-5"
                />
            </nav>
        </header>
    );
};
=======
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { FiMenu, FiX, FiMap, FiGrid, FiShield } from "react-icons/fi";

export default function Header() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => router.pathname.startsWith(path);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo with Tagline */}
        <Link href="/" className="brand">
          <Image
            src="/ddrive-logo.png"
            width={140}
            height={140}
            alt="D-Drive"
            className="logo-image"
          />

        </Link>

        {/* Desktop Navigation - Removed as per request */}

        {/* Desktop Auth */}
        <div className="auth-desktop">
          <Link href="/login">
            <span className="auth-box">Log in</span>
          </Link>
          <Link href="/signup">
            <span className="auth-box">Sign up</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <nav className="nav-mobile">
          {/* Mobile Navigation Links - Removed as per request */}
          <div className="mobile-auth">
            <Link href="/login" className="mobile-login" onClick={toggleMenu}>Log in</Link>
            <Link href="/signup" className="mobile-signup" onClick={toggleMenu}>Sign up</Link>
          </div>
        </nav>
      </div>

      <style jsx>{`
        .header {
          background: #FFFFFF;
          border-bottom: 1px solid #E0E0E0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
          height: 120px;
        }

        .header-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 40px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Brand - Logo with Tagline */
        .brand {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          text-decoration: none;
          transition: opacity 0.2s;
        }

        .brand:hover {
          opacity: 0.8;
        }

        .logo-image {
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08));
        }

        .tagline {
          font-size: 13px;
          font-weight: 500;
          color: #333333;
          letter-spacing: 0.3px;
          white-space: nowrap;
          padding-top: 35px;
        }

        /* Desktop Navigation */
        .nav-desktop {
          display: flex;
          gap: 8px;
          background: #F4F4F4;
          padding: 6px;
          border-radius: 12px;
        }

        .nav-desktop a {
          text-decoration: none;
        }

        .nav-box {
          display: inline-block;
          font-size: 14px;
          font-weight: 600;
          color: #666666;
          padding: 8px 20px;
          border: none;
          border-radius: 8px;
          background: transparent;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }

        .nav-box:hover {
          color: #1A3A86;
          background: rgba(255, 255, 255, 0.5);
        }

        .nav-desktop a.active .nav-box {
          color: #1A3A86;
          background: #FFFFFF;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        /* Desktop Auth */
        .auth-desktop {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .auth-desktop a {
          text-decoration: none;
        }

        .auth-box {
          display: inline-block;
          font-size: 14px;
          font-weight: 600;
          color: #1A3A86;
          padding: 10px 24px;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          transition: all 0.2s;
          cursor: pointer;
        }

        .auth-box:hover {
          background: #F4F4F4;
          transform: translateY(-1px);
        }

        /* Sign Up Button Special Style */
        .auth-desktop a:last-child .auth-box {
          background: #1A3A86;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(26, 58, 134, 0.2);
        }

        .auth-desktop a:last-child .auth-box:hover {
          background: #153070;
          box-shadow: 0 6px 16px rgba(26, 58, 134, 0.3);
          transform: translateY(-1px);
        }

        /* Mobile Menu */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #333333;
          cursor: pointer;
          padding: 8px;
        }

        .mobile-menu {
          display: none;
          position: absolute;
          top: 120px;
          left: 0;
          width: 100%;
          background: #FFFFFF;
          border-bottom: 1px solid #E0E0E0;
          padding: 16px 0;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
          animation: slideDown 0.3s ease-out;
        }

        .mobile-menu.open {
          display: block;
        }

        .nav-mobile {
          display: flex;
          flex-direction: column;
          padding: 0 24px;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px 0;
          font-size: 16px;
          font-weight: 500;
          color: #666666;
          text-decoration: none;
          border-bottom: 1px solid #F4F4F4;
        }

        .mobile-link:last-child {
          border-bottom: none;
        }

        .mobile-link.active {
          color: #20B59A;
          font-weight: 600;
        }

        .mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 32px;
          margin-bottom: 16px;
        }

        .mobile-login {
          text-align: center;
          padding: 14px;
          font-weight: 600;
          color: #000000;
          text-decoration: none;
          border: 1.5px solid #E0E0E0;
          border-radius: 12px;
        }

        .mobile-signup {
          text-align: center;
          padding: 14px;
          background: #000000;
          color: #FFFFFF;
          font-weight: 600;
          text-decoration: none;
          border-radius: 12px;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
           .header-container {
            padding: 0 24px;
          }
          
          .nav-desktop {
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .header-container {
            padding: 0 20px;
            height: 64px;
          }
          
          .header {
            height: 64px;
          }
          
          .mobile-menu {
            top: 64px;
          }

          .nav-desktop, .auth-desktop {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }
          
          .logo-image {
            width: 48px;
            height: 48px;
          }
        }
      `}</style>
    </header>
  );
}
>>>>>>> origin/feature/all-ui-updates
