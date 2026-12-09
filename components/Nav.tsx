"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart/CartContext";
import AnimatedLogo from "./AnimatedLogo";
import SearchBox from "./SearchBox";

// SHOP menu (desktop dropdown + mobile menu). Rows with `sub` open a dropdown of their own.
const SHOP: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
  {
    href: "/objects",
    label: "OBJECTS",
    sub: [
      { href: "/art-prints", label: "ART PRINTS" },
      { href: "/lamps", label: "LIGHTS" },
      { href: "/wall-clocks", label: "CLOCKS" },
      { href: "/mirrors", label: "MIRRORS" },
      { href: "/objects/patterned-coasters", label: "COASTERS" },
      { href: "/wall-art", label: "WALL OBJECTS" },
      { href: "/frames-and-shelves", label: "FRAMES & SHELVES" },
      { href: "/table-decor", label: "TABLE DECOR" },
    ],
  },
  {
    href: "/small-runs",
    label: "SMALL RUNS",
    sub: [
      { href: "/small-runs/wall-decals", label: "WALL DECALS" },
      { href: "/small-runs/fridge-magnets", label: "FRIDGE MAGNETS" },
      { href: "/small-runs/tees", label: "TEES" },
    ],
  },
  { href: "/ships-fast", label: "SHIPS FAST" },
  { href: "/custom", label: "CUSTOM" },
  {
    href: "/gift-guide",
    label: "GIFTS",
    sub: [
      { href: "/secret-santa-gifts", label: "SECRET SANTA" },
      { href: "/christmas-gifts", label: "CHRISTMAS" },
      { href: "/gift-guide", label: "GIFT GUIDE" },
    ],
  },
];

const AFTER_SHOP = [
  { href: "/why-look-here", label: "WHY LOOK HERE" },
  { href: "/journal", label: "JOURNAL" },
  { href: "/contact", label: "CONTACT" },
];

export default function Nav() {
  const pathname = usePathname();
  const { count, ready, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
    setShopOpen(false);
    setSubOpen(null);
  }, [pathname]);

  useEffect(() => {
    if (!shopOpen && !menuOpen) setSubOpen(null);
  }, [shopOpen, menuOpen]);

  useEffect(() => {
    if (!shopOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShopOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shopOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const inShop = SHOP.some((l) => isActive(l.href)) || pathname.startsWith("/collections");

  const subLink = (l: { href: string; label: string }) => (
    <Link key={l.href} href={l.href} className="nav__link nav__link--sub" aria-current={pathname === l.href ? "page" : undefined}>
      {l.label}
    </Link>
  );

  const link = (l: { href: string; label: string }) => (
    <Link key={l.href} href={l.href} className="nav__link" aria-current={isActive(l.href) ? "page" : undefined}>
      {l.label}
    </Link>
  );

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <div className="wrap">
          <div className="nav__top">
            <button
              className="nav__burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              MENU ☰
            </button>

            <span className="nav__corner">
              BENGALURU, INDIA
              <br />
              EST. 2026
            </span>

            <Link href="/" className="nav__logo" aria-label="Look Here Studio — home">
              <AnimatedLogo width={120} />
            </Link>

            <span className="nav__corner nav__corner--right">
              <button className="nav__cartbtn" onClick={openCart} aria-label={ready ? `Open cart, ${count} items` : "Open cart"}>
                <span className="nav__cartword">OBJECTS</span>{ready ? ` (${count})` : ""} <span className="nav__bag" aria-hidden>▢</span>
              </button>
            </span>
          </div>

          <div className="nav__mobsearch"><SearchBox /></div>

          <div className="nav__links">
            {link({ href: "/", label: "HOME" })}
            <div
              className={`nav__shop${shopOpen ? " is-open" : ""}`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setShopOpen(false); }}
            >
              <button
                className="nav__link nav__shopbtn"
                aria-expanded={shopOpen}
                aria-controls="nav-shop-menu"
                aria-current={inShop ? "page" : undefined}
                // hover already opened it for mouse users; keyboard (detail 0) toggles
                onClick={(e) => setShopOpen((o) => (e.detail === 0 ? !o : true))}
              >
                SHOP <span className="nav__caret" aria-hidden>▾</span>
              </button>
              <div className="nav__shopmenu" id="nav-shop-menu">
                {SHOP.map((l) => (
                  <div
                    key={l.href}
                    className={`nav__shopitem${subOpen === l.href ? " is-open" : ""}`}
                    onMouseEnter={() => setSubOpen(l.sub ? l.href : null)}
                  >
                    {link(l)}
                    {l.sub && (
                      <>
                        <button
                          type="button"
                          className="nav__subbtn"
                          aria-label={`${l.label} menu`}
                          aria-expanded={subOpen === l.href}
                          // same as SHOP: hover opens for a mouse, keyboard (detail 0) toggles
                          onClick={(e) => setSubOpen((o) => (e.detail === 0 && o === l.href ? null : l.href))}
                        >
                          <span aria-hidden>▸</span>
                        </button>
                        <div className="nav__submenu">{l.sub.map(subLink)}</div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {AFTER_SHOP.map(link)}
            <SearchBox />
          </div>
        </div>
      </nav>

      {/* mobile menu */}
      <div className={`mobilemenu${menuOpen ? " is-open" : ""}`} {...(menuOpen ? {} : ({ inert: "" } as object))}>
        <div className="mobilemenu__head">
          <span className="nav__corner" style={{ display: "block" }}>
            BENGALURU, INDIA · EST. 2026
          </span>
          <button className="mobilemenu__close" onClick={() => setMenuOpen(false)}>
            CLOSE ✕
          </button>
        </div>
        <div className="mobilemenu__links">
          <SearchBox onDone={() => setMenuOpen(false)} />
          <Link href="/" className="mobilemenu__link">HOME</Link>
          <span className="mobilemenu__group">SHOP</span>
          {SHOP.map((l) => (
            <span key={l.href} style={{ display: "contents" }}>
              <span className="mobilemenu__row">
                <Link href={l.href} className="mobilemenu__link mobilemenu__link--sub">
                  {l.label}
                </Link>
                {l.sub && (
                  <button
                    type="button"
                    className="mobilemenu__toggle"
                    aria-label={`${l.label} menu`}
                    aria-expanded={subOpen === l.href}
                    onClick={() => setSubOpen((o) => (o === l.href ? null : l.href))}
                  >
                    <span aria-hidden>{subOpen === l.href ? "−" : "+"}</span>
                  </button>
                )}
              </span>
              {subOpen === l.href &&
                l.sub?.map((c) => (
                  <Link key={c.href} href={c.href} className="mobilemenu__link mobilemenu__link--sub2">
                    {c.label}
                  </Link>
                ))}
            </span>
          ))}
          {AFTER_SHOP.map((l) => (
            <Link key={l.href} href={l.href} className="mobilemenu__link">
              {l.label}
            </Link>
          ))}
          <button
            className="mobilemenu__link"
            style={{ textAlign: "left" }}
            onClick={() => { setMenuOpen(false); openCart(); }}
          >
            CART{ready ? ` (${count})` : ""}
          </button>
        </div>
        <p className="mobilemenu__foot">Objects for the home designed to be noticed.</p>
      </div>
    </>
  );
}
