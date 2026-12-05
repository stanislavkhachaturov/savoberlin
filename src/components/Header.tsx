"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { contacts, nav } from "@/lib/site";
import { PhoneIcon } from "./icons";
import { Logo } from "./Logo";

type NavItem = (typeof nav)[number];

function hasChildren(
  item: NavItem,
): item is NavItem & { children: readonly { href: string; label: string }[] } {
  return "children" in item && Array.isArray(item.children);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setLeistungenOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setLeistungenOpen(false);
  };

  const toggleMenu = () => {
    setOpen((value) => {
      if (value) setLeistungenOpen(false);
      return !value;
    });
  };

  return (
    <>
      <a href="#inhalt" className="skip">
        Zum Inhalt springen
      </a>
      <header className="header" data-scrolled={scrolled}>
        <div className="shell hbar">
          <Logo />
          <nav className="hnav" aria-label="Hauptnavigation">
            {nav.map((item) =>
              hasChildren(item) ? (
                <div className="hnav-drop" key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                  <div className="hnav-panel" role="list">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} role="listitem">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <a href={`tel:${contacts.phoneHref}`} className="hcall">
            <b>{contacts.phoneLabel}</b>
            <span>{contacts.hoursShort}</span>
          </a>
          <Link href="/#kontakt" className="btn btn-gold">
            Kostenloses Angebot
          </Link>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobmenu"
            onClick={toggleMenu}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <div className="mobmenu" id="mobmenu" data-open={open}>
        {nav.map((item) =>
          hasChildren(item) ? (
            <div className="mob-drop" key={item.href} data-open={leistungenOpen}>
              <button
                type="button"
                className="mob-drop-toggle"
                aria-expanded={leistungenOpen}
                onClick={() => setLeistungenOpen((value) => !value)}
              >
                {item.label}
                <span aria-hidden>{leistungenOpen ? "−" : "+"}</span>
              </button>
              <div className="mob-drop-panel">
                <Link href={item.href} onClick={closeMenu}>
                  Alle Leistungen
                </Link>
                {item.children.map((child) => (
                  <Link key={child.href} href={child.href} onClick={closeMenu}>
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ),
        )}
        <Link href="/#kontakt" className="btn btn-gold" onClick={closeMenu}>
          Kostenloses Angebot
        </Link>
        <a href={`tel:${contacts.phoneHref}`} className="mobcall" onClick={closeMenu}>
          <PhoneIcon />
          <span>
            <b>{contacts.phoneLabel}</b>
            <em>{contacts.hoursShort}</em>
          </span>
        </a>
      </div>
    </>
  );
}
