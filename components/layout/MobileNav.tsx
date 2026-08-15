"use client";

import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/contact", key: "contact" },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("openMenu")}
        className="flex size-10 items-center justify-center rounded-full text-eqnaa-teal"
      >
        <Menu className="size-6" />
      </button>

      {mounted && open ? createPortal(
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-eqnaa-ink/40"
            onClick={() => setOpen(false)}
          />
          <div className="relative ms-auto flex h-full w-72 max-w-[80%] flex-col gap-8 bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="self-end text-eqnaa-teal"
              aria-label={t("closeMenu")}
            >
              <X className="size-6" />
            </button>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={
                      active
                        ? "rounded-lg bg-eqnaa-teal/10 px-4 py-3 text-base font-semibold text-eqnaa-teal"
                        : "rounded-lg px-4 py-3 text-base font-medium text-eqnaa-ink hover:bg-eqnaa-teal/5"
                    }
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            <LanguageSwitcher className="self-start" />
          </div>
        </div>,
        document.body
      ) : null}
    </div>
  );
}
