import Image from "next/image";
import Link from "next/link";
import { personal } from "@/lib/data";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header
      className="top-0 z-40 sm:sticky bg-night text-night-text"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-2 sm:px-8 sm:py-3">
        <Link href="/" className="font-display flex items-center gap-3 py-1 text-lg font-bold tracking-tight">
          <Image src="/headshot-small.webp" alt="" width={200} height={240} className="h-12 w-10 rounded-lg object-cover" />
          {personal.name}
        </Link>
        <nav aria-label="Main" className="-mx-2 flex text-sm sm:text-base">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-2 py-2 text-night-muted transition-colors hover:text-white sm:px-3"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
