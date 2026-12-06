"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { profile } from "@/lib/profile";

const links = [
  { href: "/#about", label: "About", route: false },
  { href: "/#work", label: "Work", route: false },
  { href: "/projects", label: "Projects", route: true },
  { href: "/skills", label: "Skills", route: true },
  { href: "/certifications", label: "Certifications", route: true },
  { href: "/resume", label: "Résumé", route: true },
  { href: "/#contact", label: "Contact", route: false },
];

function currentPage(pathname: string, href: string, route: boolean) {
  if (!route) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Mast() {
  const pathname = usePathname();
  const home = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const widthRef = useRef(0);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lock = false;

    const apply = (reason: "always" | "grow") => {
      if (lock) return;
      const width = header.getBoundingClientRect().width;
      const collapsed = !header.classList.contains("is-wide");
      if (reason === "grow" && collapsed && width <= widthRef.current + 0.5) {
        widthRef.current = width;
        return;
      }
      widthRef.current = width;
      lock = true;
      const wasOpen = menu.matches(":popover-open");
      header.classList.add("is-wide", "is-measuring");
      const wide = inner.scrollWidth <= inner.clientWidth + 1;
      if (!wide) header.classList.remove("is-wide");
      if (wide) menu.removeAttribute("popover");
      else menu.setAttribute("popover", "auto");
      if (
        !wide &&
        wasOpen &&
        typeof menu.showPopover === "function" &&
        !menu.matches(":popover-open")
      ) {
        try {
          menu.showPopover();
        } catch {
          /* already open or not yet a popover */
        }
      }
      lock = false;
      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    };

    apply("always");

    const headerObserver = new ResizeObserver(() => {
      const collapsed = !header.classList.contains("is-wide");
      apply(collapsed ? "grow" : "always");
    });
    const menuObserver = new ResizeObserver(() => {
      if (header.classList.contains("is-wide")) apply("always");
    });
    headerObserver.observe(header);
    menuObserver.observe(menu);

    if (menu.matches(":popover-open") && typeof menu.hidePopover === "function") {
      menu.hidePopover();
    }

    return () => {
      headerObserver.disconnect();
      menuObserver.disconnect();
    };
  }, [pathname]);

  return (
    <header className="mast" ref={headerRef}>
      <div className="header-inner" ref={innerRef}>
        {home ? (
          <div className="identity">
            <img
              className="portrait"
              src={profile.portrait}
              alt="Bhavesh Patil"
              width={216}
              height={216}
              fetchPriority="high"
            />
            <div>
              <h1>Bhavesh Patil</h1>
              <p className="role">
                {profile.role}
                <span className="role-rule" />
              </p>
            </div>
          </div>
        ) : (
          <Link className="home-mark" href="/">
            Bhavesh Patil
          </Link>
        )}
        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            {...({
              popovertarget: "site-menu",
              popovertargetaction: "toggle",
            } as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          >
            Menu
          </button>
          <ul
            id="site-menu"
            className="site-menu"
            ref={menuRef}
            {...({ popover: "auto" } as React.HTMLAttributes<HTMLUListElement>)}
          >
            {links.map((item) => {
              const current = currentPage(pathname, item.href, item.route);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
