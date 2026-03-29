import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

export default function BusinessPage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <PageIntro
          eyebrow="Business"
          title="Asset Allocation & Investment"
          description="A long-term approach built through private banking, physical business investing, post-crisis value judgment, and liquid-market discipline."
        />
        <section className="section-light py-16">
          <Container>
            <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <h2 className="font-serif text-3xl text-ink">Core Value System</h2>
                <div className="mt-5 space-y-4 text-sm leading-8 text-ink/75">
                  <p>
                    My work is anchored in three enduring principles: building cognition, managing risk, and creating value. These ideas shape how I approach investment decisions, business participation, and long-term life planning.
                  </p>
                  <ul className="list-disc space-y-2 pl-5">
                    {profile.brandStats.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="rounded-[28px] border light-line bg-white/70 p-7 shadow-soft">
                <h2 className="font-serif text-3xl text-ink">Investment Practice</h2>
                <p className="mt-5 text-sm leading-8 text-ink/75">{profile.investmentText}</p>
                <div className="mt-6 grid gap-3">
                  {profile.investments.map((item) => (
                    <div key={item.title} className="rounded-2xl border light-line bg-paper px-4 py-4">
                      <div className="font-medium text-ink">{item.title}</div>
                      <div className="mt-1 text-sm leading-7 text-ink/68">{item.body}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
