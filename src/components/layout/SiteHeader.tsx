"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { PRIMARY_CTA, PRIMARY_NAV } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Button } from "../ui/Button";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const isRouteActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname],
  );

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsOpen(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, [pathname]);

  const handleDialogClose = () => {
    setIsOpen(false);
    openButtonRef.current?.focus();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[#FFFFFF] px-3 py-1.5"
            aria-label="Pinnacle BD — Home"
          >
            <Image
              src="/brand/logo.png"
              alt="Pinnacle BD"
              width={198}
              height={52}
              priority
              className="h-7 w-auto"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-sm transition-colors duration-150",
                    active
                      ? "font-semibold text-[var(--color-forest)]"
                      : "font-medium text-[var(--text-muted)] hover:text-[var(--color-forest)]",
                  )}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-0.5 bg-[var(--color-orange)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href={PRIMARY_CTA.href} variant="primary" withArrow>
                {PRIMARY_CTA.label}
              </Button>
            </div>

            <button
              ref={openButtonRef}
              type="button"
              onClick={openDrawer}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 text-sm font-medium text-[var(--color-forest)] transition-colors duration-150 hover:border-[var(--color-forest)] lg:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M3 5.5h14M3 10h14M3 14.5h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
              <span>Menu</span>
            </button>
          </div>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="nav-drawer"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <Image
                src="/brand/logo.png"
                alt="Pinnacle BD"
                width={198}
                height={52}
                className="h-7 w-auto"
              />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--border-subtle)] text-[var(--color-forest)] transition-colors duration-150 hover:border-[var(--color-forest)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M5 5l10 10M15 5 5 15"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-6">
              <ul className="divide-y divide-[var(--border-subtle)]">
                {PRIMARY_NAV.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-3.5 text-base transition-colors duration-150",
                          active
                            ? "font-semibold text-[var(--color-forest)]"
                            : "font-medium text-[var(--text-muted)] hover:text-[var(--color-forest)]",
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 bg-[var(--color-orange)]"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <Button
              href={PRIMARY_CTA.href}
              variant="primary"
              size="lg"
              withArrow
              onClick={closeDrawer}
              className="w-full"
            >
              {PRIMARY_CTA.label}
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
