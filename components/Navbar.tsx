"use client";

import { Menu, PawPrint, Phone, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#services", label: "服务" },
  { href: "#about", label: "环境" },
  { href: "#pricing", label: "套餐" },
  { href: "#process", label: "流程" },
  { href: "#booking", label: "预约" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-leaf-100/80 bg-[#fffdf8]/90 backdrop-blur-xl">
      <div className="container-shell flex min-h-[72px] items-center justify-between gap-5">
        <a className="flex min-w-0 items-center gap-3 font-extrabold" href="#top" onClick={closeMenu}>
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-leaf-700 text-white shadow-[0_10px_22px_rgba(62,113,76,0.24)]">
            <PawPrint className="size-6" aria-hidden="true" />
          </span>
          <span className="truncate text-lg">毛茸茸星球</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex" aria-label="主导航">
          {links.map((link) => (
            <a className="transition hover:text-leaf-700" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a className="btn-primary hidden sm:inline-flex" href="#booking">
            <Phone className="size-4" aria-hidden="true" />
            立即预约
          </a>
          <button
            className="grid size-11 place-items-center rounded-lg border border-leaf-100 bg-white text-ink md:hidden"
            type="button"
            aria-label={isOpen ? "关闭导航" : "打开导航"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav className="border-t border-leaf-100 bg-[#fffdf8] px-5 py-4 md:hidden" aria-label="移动端导航">
          <div className="mx-auto grid max-w-6xl gap-2">
            {links.map((link) => (
              <a
                className="rounded-lg px-3 py-3 text-sm font-bold text-slate-700 transition hover:bg-leaf-50 hover:text-leaf-700"
                href={link.href}
                key={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
