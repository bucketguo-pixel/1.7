import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

const items = [
  { label: "About", href: "/about" },
  { label: "Career", href: "/career" },
  { label: "Brand & Investment", href: "/business" },
  { label: "Giving", href: "/charity" },
  { label: "Contact", href: "/contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b lux-line bg-bg/70 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-serif text-sm text-white">
            {profile.person.name}
          </Link>
          <nav className="hidden items-center gap-7 text-xs text-white/72 sm:flex">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="rounded-full border border-white/20 px-4 py-2 text-xs text-white hover:bg-white/10">
            Contact
          </Link>
        </div>
      </Container>
    </header>
  );
}
