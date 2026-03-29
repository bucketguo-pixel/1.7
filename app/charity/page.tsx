import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

export default function CharityPage() {
  return (
    <>
      <Navbar />
      <main id="content">
        <PageIntro
          eyebrow="Giving"
          title="Giving"
          description="Wealth becomes more meaningful when it improves another person's chance to live, learn, and grow."
        />
        <section className="section-light py-16">
          <Container>
            <div className="max-w-4xl">
              <p className="text-base leading-8 text-ink/78">{profile.charityIntro}</p>
              <div className="mt-6 rounded-[28px] border light-line bg-white/70 px-6 py-5 shadow-soft">
                <p className="text-sm leading-7 text-ink/78">{profile.givingRule}</p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {profile.charity.map((item) => (
                <article
                  key={`${item.year ?? "ongoing"}-${item.title}`}
                  className="overflow-hidden rounded-[28px] border light-line bg-white/70 shadow-soft"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-56 w-full object-cover"
                    />
                  ) : null}
                  <div className="p-6">
                    <div className="text-sm text-ink/50">{item.year ?? "Ongoing"}</div>
                    <h2 className="mt-2 font-serif text-2xl text-ink">{item.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-ink/75">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
