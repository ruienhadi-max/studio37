"use client";

import * as React from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { navItems, cta, site } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
        <Link href="#top" className="shrink-0" aria-label="studiø37 — Startseite">
          <Logo />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-sm text-ink/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-300 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="primary">
            <Link href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
              {cta.primary}
            </Link>
          </Button>
        </div>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              className="inline-flex items-center justify-center rounded-full p-2 text-ink transition-colors hover:bg-line/50 lg:hidden"
              aria-label="Menü öffnen"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />
            <Dialog.Content
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col rounded-l-3xl bg-canvas px-8 py-6 shadow-xl focus:outline-none"
              aria-describedby={undefined}
            >
              <div className="flex items-center justify-between">
                <Dialog.Title asChild>
                  <Logo />
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    className="rounded-full p-2 text-ink transition-colors hover:bg-line/50"
                    aria-label="Menü schließen"
                  >
                    <X className="h-6 w-6" strokeWidth={1.5} />
                  </button>
                </Dialog.Close>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-16">
                <ul className="flex flex-col gap-7">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Dialog.Close asChild>
                        <Link
                          href={item.href}
                          className="font-serif text-3xl text-ink transition-colors duration-300 hover:text-accent"
                        >
                          {item.label}
                        </Link>
                      </Dialog.Close>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto">
                <Dialog.Close asChild>
                  <Button asChild variant="primary" className="w-full">
                    <Link href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
                      {cta.primary}
                    </Link>
                  </Button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
