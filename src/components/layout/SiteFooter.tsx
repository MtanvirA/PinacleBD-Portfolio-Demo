import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_NOTICES,
} from "@/content/navigation";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-on-dark)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-4">
            <div className="inline-flex rounded-[var(--radius-sm)] bg-[#FFFFFF] px-3.5 py-2">
              <Image
                src="/brand/logo.png"
                alt="Pinnacle BD"
                width={198}
                height={52}
                className="h-7 w-auto"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
              {siteConfig.description}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="type-label text-[var(--text-on-dark-accent)]">
                Marketplaces
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-on-dark-muted)]">
                {siteConfig.marketplaces.map((marketplace) => (
                  <li key={marketplace}>
                    <Link
                      href="/services"
                      className="transition-colors duration-150 hover:text-[var(--color-cream)]"
                    >
                      {marketplace}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="type-label text-[var(--text-on-dark-accent)]">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-on-dark-muted)]">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors duration-150 hover:text-[var(--color-cream)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="type-label text-[var(--text-on-dark-accent)]">
                Contact
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-on-dark-muted)]">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors duration-150 hover:text-[var(--color-cream)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.usPhoneHref}
                    className="transition-colors duration-150 hover:text-[var(--color-cream)]"
                  >
                    US: {siteConfig.contact.usPhone}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.bdPhoneHref}
                    className="transition-colors duration-150 hover:text-[var(--color-cream)]"
                  >
                    BD / WhatsApp: {siteConfig.contact.bdPhone}
                  </a>
                </li>
                <li className="pt-1 text-xs leading-relaxed">
                  {siteConfig.contact.usAddress}
                </li>
                <li className="text-xs leading-relaxed">
                  {siteConfig.contact.bdAddress}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--border-on-dark)] py-6 text-xs text-[var(--text-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL_NOTICES.map((notice) => (
              <span key={notice} className="text-[var(--text-on-dark-muted)]">
                {notice}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
