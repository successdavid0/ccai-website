"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { BrandLink } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { PRIMARY_NAV, APPLY_HREF, isDarkHeroRoute } from "@/content/nav";

/**
 * Site header (PRD 3.2, M6, M7).
 *
 * Over the navy hero it carries the hero's navy with light text; after 24px of
 * scroll it solidifies to white with a navy hairline border (background + colour
 * transition only, 150ms — never `transition: all`). The mobile menu is a Radix
 * Dialog sheet from the right, which gives us focus trapping and focus return
 * for free.
 */
export function Header() {
  const pathname = usePathname();
  const darkHero = isDarkHeroRoute(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Over a dark hero at the top: the header carries the same navy as the hero,
  // so it reads as one continuous navy field (a true transparent header would
  // show the white body behind the sticky bar and hide the white wordmark).
  // After 24px it solidifies to white with a navy hairline (M6).
  const onDark = darkHero && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 w-full ${onDark ? "on-night bg-[color:var(--color-navy)] text-white" : "border-b border-[color:var(--color-line)] bg-white text-[color:var(--color-navy)]"}`}
      style={{
        transition:
          "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3">
        <BrandLink />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[1rem] hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href={APPLY_HREF}
            variant={onDark ? "primaryOnNavy" : "primary"}
          >
            Apply now
          </ButtonLink>
        </nav>

        {/* Mobile: Apply always visible + menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <ButtonLink
            href={APPLY_HREF}
            variant={onDark ? "primaryOnNavy" : "primary"}
            className="px-4"
          >
            Apply
          </ButtonLink>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="btn inline-flex size-12 items-center justify-center rounded-[8px]"
              >
                <Menu aria-hidden="true" strokeWidth={1.75} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="sheet-overlay fixed inset-0 z-50 bg-[color:var(--color-night)]/50" />
              <Dialog.Content
                className="on-night sheet-content fixed inset-y-0 right-0 z-50 flex w-[85vw] max-w-sm flex-col bg-[color:var(--color-navy)] text-white shadow-[var(--shadow-2)]"
                aria-describedby={undefined}
              >
                <div className="flex items-center justify-between px-5 py-3">
                  <Dialog.Title className="text-[1.1rem] font-bold">
                    Menu
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="btn inline-flex size-12 items-center justify-center rounded-[8px]"
                    >
                      <X aria-hidden="true" strokeWidth={1.75} />
                    </button>
                  </Dialog.Close>
                </div>
                <nav
                  aria-label="Primary"
                  className="flex flex-col gap-1 px-5 py-4"
                >
                  {PRIMARY_NAV.map((item) => (
                    <Dialog.Close asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="flex min-h-12 items-center text-[1.375rem]"
                      >
                        {item.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                  <Dialog.Close asChild>
                    <ButtonLink
                      href={APPLY_HREF}
                      variant="primaryOnNavy"
                      className="mt-4 w-full"
                    >
                      Apply now
                    </ButtonLink>
                  </Dialog.Close>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
