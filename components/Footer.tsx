import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";

export function Footer() {
  return (
    <footer className="section-light py-10">
      <Container>
        <div className="flex flex-col gap-2 border-t light-line pt-6 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {profile.person.name}. All rights reserved.</div>
          <div>Last updated: {profile.meta.lastUpdated}</div>
        </div>
      </Container>
    </footer>
  );
}
