"use client";

import React, { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    // run only on client
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 760);
      // close menu automatically when switching to desktop
      if (window.innerWidth > 760) setOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open && isMobile ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open, isMobile]);

  // Base container style
  const menuContainer = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
    maxWidth: "600px",
    marginLeft: "auto",
    marginRight: "auto",
    background: "#000",
    color: "#cdcdcd",
    padding: "10px",
    userSelect: "none",
    boxSizing: "border-box",
    flexDirection: isMobile ? "row" : "row",
    border: "2px solid white",
    borderRadius: "60px",
  };

  // burger line base
  const lineBase = {
    width: "33px",
    height: "4px",
    background: "#fff",
    borderRadius: "3px",
    transition: "transform 0.35s, opacity 0.35s, background 0.35s",
  };

  // compute menu styles based on isMobile + open
  const menuStyle = isMobile
    ? {
        position: "absolute",
        right: open ? "10px" : "-320px",
        top: "0",
        marginTop: "20px",
        boxSizing: "border-box",
        width: "300px",
        padding: "75px 30px 30px",
        background: "#1a1a1a",
        transition: "right 0.35s ease",
        zIndex: 10,
        borderRadius: "20px",
      }
    : {
        position: "relative",
        display: "flex",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
        background: "transparent",
      };

  const ulStyle = isMobile
    ? { listStyle: "none", display: "block", padding: 0, margin: 0 }
    : { listStyle: "none", display: "flex", padding: 0, margin: 0 };

  const liStyle = isMobile
    ? { padding: "10px 0", fontSize: "22px" }
    : { padding: "0 20px", fontSize: "16px" };

  const linkStyle = { textDecoration: "none", color: "#cdcdcd", transition: "0.2s" };

  return (
    <nav style={menuContainer} ref={navRef} aria-label="Main navigation">
      {/* logo */}
      <a
        href="#"
        style={{
          lineHeight: 0,
          margin: "0 20px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <img
          src="https://wweb.dev/resources/navigation-generator/logo-placeholder.png"
          alt="Logo"
          style={{ maxHeight: isMobile ? "30px" : "40px", maxWidth: "100px" }}
        />
      </a>

      {/* Burger (show only on mobile) */}
      {isMobile && (
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "5px",
            padding: 8,
            zIndex: 20,
          }}
        >
          <span
            style={{
              ...lineBase,
              transform: open ? "rotate(45deg) translate(6px, 6px)" : "none",
            }}
          />
          <span
            style={{
              ...lineBase,
              opacity: open ? 0 : 1,
              transform: open ? "scale(0.2)" : "none",
            }}
          />
          <span
            style={{
              ...lineBase,
              transform: open ? "rotate(-45deg) translate(6px, -6px)" : "none",
            }}
          />
        </button>
      )}

      {/* Menu */}
      <div style={{ ...menuStyle, display: isMobile ? "block" : "flex" }}>
        <ul style={ulStyle}>
          <li style={liStyle}>
            <a href="#home" style={linkStyle} onClick={() => setOpen(false)}>
              Home
            </a>
          </li>
          <li style={liStyle}>
            <a href="#pricing" style={linkStyle} onClick={() => setOpen(false)}>
              Pricing
              </a>
          </li>
          <li style={liStyle}>
            <a href="#blog" style={linkStyle} onClick={() => setOpen(false)}>
                Blog
              </a>
          </li>
          <li style={liStyle}>
            <a href="#docs" style={linkStyle} onClick={() => setOpen(false)}>
              Docs
            </a>
          </li>
        </ul>

        <ul style={ulStyle}>
          <li style={liStyle}>
            <a href="#login" style={linkStyle} onClick={() => setOpen(false)}>
              CTA
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
