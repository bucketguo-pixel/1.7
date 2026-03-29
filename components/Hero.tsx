"use client";

import Image from "next/image";
import { Container } from "@/components/Container";
import { profile } from "@/src/data/profile";
import { useEffect, useRef } from "react";

export function Hero() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 8;
      const rotateX = -((y - centerY) / centerY) * 8;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    }

    function resetCard() {
      const card = cardRef.current;
      if (!card) return;

      card.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }

    const card = cardRef.current;
    if (!card) return;

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", resetCard);

    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", resetCard);
    };
  }, []);

  return (
    <section className="hero-stage relative min-h-[100svh] overflow-hidden bg-bg">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="hero-video absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/55" />
      <div className="hero-radial absolute inset-0" />
      <div className="hero-grid absolute inset-0" />

      <div className="relative z-10 flex min-h-[100svh] items-center">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="text-white">
              <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                Cognition · Risk · Value
              </p>

              <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.9] sm:text-6xl lg:text-7xl">
                {profile.person.name}
              </h1>

              <p className="mt-5 text-lg text-accent sm:text-xl">
                {profile.person.title}
              </p>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
                {profile.person.statement}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/62 sm:text-base">
                {profile.person.summary}
              </p>

              <div className="mt-8 space-y-2 text-sm leading-7 text-white/74 sm:text-base">
                {profile.person.success.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {profile.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="hero-glass rounded-[28px] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.22)]"
                  >
                    <div className="font-serif text-3xl text-white">
                      {item.value}
                    </div>

                    <div className="mt-2 text-sm text-white/72">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="hero-glow absolute inset-0 scale-110 rounded-[2rem]" />

                <div
                  ref={cardRef}
                  className="hero-card group relative w-[300px] transition-transform duration-200 ease-out sm:w-[360px] lg:w-[410px]"
                >
                  <div className="hero-glass overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                    <div className="overflow-hidden">
                      <Image
                        src="/images/home-photo.jpg"
                        alt={`${profile.person.name} portrait`}
                        width={1000}
                        height={1300}
                        priority
                        className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="border-t border-white/10 bg-black/20 px-6 py-5 backdrop-blur-xl">
                      <div className="font-serif text-2xl text-white">
                        {profile.person.name}
                      </div>

                      <div className="mt-1 text-sm text-white/65">
                        {profile.person.title}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.32em] text-white/45">
        Scroll
      </div>
    </section>
  );
}
