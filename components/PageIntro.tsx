import { Container } from "@/components/Container";

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="section-light pt-14 sm:pt-16">
      <Container>
        <div className="border-b light-line pb-8">
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-ink/55">{eyebrow}</div>
          <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{title}</h1>
          {description ? <p className="mt-4 max-w-3xl text-sm leading-7 text-ink/65 sm:text-base">{description}</p> : null}
        </div>
      </Container>
    </section>
  );
}
