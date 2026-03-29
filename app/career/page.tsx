import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";
import { Timeline } from "@/components/Timeline";

export default function CareerPage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <PageIntro
          eyebrow="Career"
          title="Education & Career"
          description="From international education and private banking to business investment, consumer brands, and market-based asset allocation."
        />
        <section className="section-light py-16">
          <Container>
            <div className="grid gap-8 xl:grid-cols-2">
              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <h2 className="font-serif text-3xl text-ink">Education</h2>
                <p className="mt-3 text-sm text-ink/60">
                  {profile.education.school} · {profile.education.years}
                </p>
                <p className="mt-5 text-sm leading-8 text-ink/75">
                  {profile.education.text}
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-8 text-ink/75">
                  {profile.education.awards.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <div className="mt-8 overflow-hidden rounded-[22px] border light-line">
                  <img
                    src="/images/education-photo.jpg"
                    alt="Education"
                    className="w-full object-cover"
                  />
                </div>
              </div>

              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <h2 className="font-serif text-3xl text-ink">Career</h2>
                <div className="mt-5 space-y-7">
                  {profile.career.map((item) => (
                    <div key={item.name}>
                      <h3 className="font-serif text-2xl text-ink">{item.name}</h3>
                      <p className="mt-1 text-sm text-ink/55">{item.years}</p>
                      <div className="mt-3 space-y-3 text-sm leading-8 text-ink/75">
                        {item.points.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14">
              <h2 className="font-serif text-3xl text-ink">Career Timeline</h2>
              <div className="mt-8 max-w-4xl">
                <Timeline items={profile.timeline} />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
