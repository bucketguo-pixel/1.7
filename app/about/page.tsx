import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <PageIntro
          eyebrow="About"
          title="About Ella Windsor"
          description="A cross-cultural journey shaped by finance, structure, resilience, and the long-term pursuit of meaningful value."
        />
        <section className="section-light py-16">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
              <div className="max-w-4xl space-y-6 text-[15px] leading-8 text-ink/80 sm:text-base">
                <p>{profile.person.statement}</p>
                <p>{profile.person.summary}</p>
                {profile.person.success.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p>
                  I grew up in a Chinese-British cultural environment and received an international education that taught me to look beyond surface-level change and understand the deeper structures shaping people, markets, and decisions.
                </p>
                <p>
                  After experiencing personal setbacks, market shocks, and entrepreneurial volatility, I came to see wealth not as a symbol, but as a form of freedom, resilience, and responsibility.
                </p>
              </div>

              <div className="overflow-hidden rounded-[28px] border light-line bg-white/70 shadow-soft">
                <Image
                  src="/images/about-photo.jpg"
                  alt="Ella Windsor portrait"
                  width={900}
                  height={1200}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
