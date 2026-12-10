import { useEffect, useRef, useState } from "react";
import { NAV, SERICARE_URL, SITE } from "../data/site";
import { EXPERTISE } from "../data/catalog";
import { url } from "../lib/url";

type Props = { current: string };

export default function Header({ current }: Props) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const burgerBox = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const update = () => setSolid(scrollY > 40);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  // the menu grows out of the burger button, so keep its position in sync
  useEffect(() => {
    const updateOrigin = () => {
      const box = burgerBox.current?.getBoundingClientRect();
      if (!box || !menu.current) return;
      menu.current.style.setProperty("--mx", box.left + box.width / 2 + "px");
      menu.current.style.setProperty("--my", box.top + box.height / 2 + "px");
    };
    updateOrigin();
    addEventListener("resize", updateOrigin, { passive: true });
    return () => removeEventListener("resize", updateOrigin);
  }, []);

  useEffect(() => {
    // keep keyboard focus inside the menu while it's open
    document.querySelectorAll<HTMLElement>("main, footer, .mbar, .search").forEach((el) => (el.inert = open));
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;

    const timer = setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 350);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isCurrent = (href: string) => current === url(href) || (href !== "/" && current.startsWith(url(href)));
  const close = () => setOpen(false);

  return (
    <>
      <header className={`hdr${solid ? " solid" : ""}${open ? " menu-open" : ""}`} id="hdr">
        <div className="wrap hdr-in">
          <a href={url("/")} className="brand" aria-label={`${SITE.name} home`}>
            <img className="logo-def" src={url("/images/header.png")} alt="" width={300} height={75} />
            <img className="logo-menu" src={url("/images/footer.png")} alt="" width={300} height={75} />
          </a>
          <div className="hdr-act">
            <button className="icon-btn" data-open-search aria-label="Search products and solutions">
              <svg><use href="#i-search" /></svg>
            </button>
            <button
              className="burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen(!open)}
            >
              <span className="burger-lbl" aria-hidden="true">
                <span>Menu</span>
                <span>Close</span>
              </span>
              <span className="burger-box" aria-hidden="true" ref={burgerBox}>
                <i></i>
                <i></i>
                <i></i>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`drawer${open ? " open" : ""}`}
        id="drawer"
        ref={menu}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap drawer-in">
          <nav aria-label="Main">
            <ul className="menu-list">
              {NAV.map((item, i) => (
                <li key={item.label}>
                  <a
                    href={item.external ? item.href : url(item.href)}
                    {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
                    ref={i === 0 ? firstLink : undefined}
                    className={!item.external && isCurrent(item.href) ? "on" : undefined}
                    aria-current={!item.external && isCurrent(item.href) ? "page" : undefined}
                    onClick={close}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-side">
            <div>
              <h4>Our expertise</h4>
              <ul>
                {EXPERTISE.map((e) => (
                  <li key={e.slug}>
                    {e.external ? (
                      <a href={SERICARE_URL} target="_blank" rel="noopener">
                        {e.name} (SERICARE)
                      </a>
                    ) : (
                      <a href={url(`/expertise/${e.slug}/`)} onClick={close}>
                        {e.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Get in touch</h4>
              <address>
                <a href={SITE.phoneHref}>
                  <svg><use href="#i-phone" /></svg>
                  {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`}>
                  <svg><use href="#i-mail" /></svg>
                  {SITE.email}
                </a>
                <span>
                  <svg><use href="#i-pin" /></svg>
                  {SITE.locality}, {SITE.region}, India
                </span>
              </address>
            </div>
            <div className="menu-cta">
              <a href={url("/contact/#enquiry")} className="btn btn-light" onClick={close}>
                Send an enquiry
              </a>
              <button type="button" className="btn btn-light" data-open-search onClick={close}>
                <svg className="chev"><use href="#i-search" /></svg>Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
