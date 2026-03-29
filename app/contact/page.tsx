import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/Container";
import { CopyEmail } from "@/components/CopyEmail";
import { profile } from "@/src/data/profile";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <PageIntro
          eyebrow="Contact"
          title="Get in touch"
          description="Conversations around investment practice, asset allocation, long-term planning, and philanthropy are welcome."
        />
        <section className="section-light py-16">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <div className="text-sm text-ink/55">Email</div>
                <div className="mt-2 font-serif text-3xl text-ink">{profile.person.email}</div>
                <div className="mt-6">
                  <CopyEmail email={profile.person.email} />
                </div>
              </div>
              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <h2 className="font-serif text-2xl text-ink">Areas of conversation</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-ink/75">
                  <li>Asset allocation and investment strategy practice</li>
                  <li>Cross-cultural perspective and long-term life planning</li>
                  <li>Consumer business and physical investment projects</li>
                  <li>Philanthropy focused on children, education, and survival conditions</li>
                </ul>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
