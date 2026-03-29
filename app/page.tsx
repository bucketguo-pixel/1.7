import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";

export default function HomePage() {
  const cards = [
    { title: "About", href: "/about", text: "Ella's values, worldview, and the personal experiences that shaped her understanding of wealth and responsibility." },
    { title: "Career", href: "/career", text: "From international education and private banking to business investment and market-based asset allocation." },
    { title: "Asset Allocation & Investment", href: "/business", text: "A practical framework built on cognition, risk control, and long-term value creation." },
    { title: "Giving", href: "/charity", text: "Philanthropic work focused on children, education, and survival conditions." },
    { title: "Contact", href: "/contact", text: "Email contact details and areas of conversation." }
  ];

  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <section className="section-light py-20">
          <Container>
            <div className="mb-10 max-w-4xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink/55">Overview</p>
              <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">A personal website centered on structure, value, and long-term thinking</h2>
              <p className="mt-4 max-w-3xl text-sm leading-8 text-ink/65 sm:text-base">
                This edition presents Ella Windsor's cross-cultural background, education, career path, investment philosophy, and charitable commitments through the existing luxury website template.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <Link key={card.href} href={card.href} className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft transition hover:-translate-y-1 hover:bg-white">
                  <div className="font-serif text-2xl text-ink">{card.title}</div>
                  <p className="mt-3 text-sm leading-8 text-ink/68">{card.text}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
