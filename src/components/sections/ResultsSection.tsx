"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import RecommendationCard from "@/components/ui/RecommendationCard";
import type { Recommendation } from "@/lib/types";

const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-transparent" />,
});

interface ResultsSectionProps {
  recommendations: Recommendation[];
  onSelectRecommendation: (index: number) => void;
}

export default function ResultsSection({
  recommendations,
  onSelectRecommendation,
}: ResultsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    async function initGSAP() {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      gsap.registerPlugin(scrollModule.ScrollTrigger);

      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
        gsap.from(".results-title", {
          opacity: 0,
          y: 50,
          scrollTrigger: {
            trigger: ".results-title",
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        });

        gsap.from(".card-grid", {
          opacity: 0,
          y: 30,
          scrollTrigger: {
            trigger: ".card-grid",
            start: "top 85%",
            end: "top 60%",
            scrub: 1,
          },
        });
      }, sectionRef.current);
    }
    initGSAP();
    return () => ctx?.revert();
  }, []);

  const categoryLabel =
    recommendations[0]?.type === "movie"
      ? "Movies"
      : recommendations[0]?.type === "tv"
        ? "TV Shows"
        : recommendations[0]?.type === "book"
          ? "Books"
          : "Restaurants";

  return (
    <section ref={sectionRef} className="relative min-h-screen py-20">
      {/* 3D Background gallery */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Scene
          mode="gallery"
          recommendations={recommendations}
          onSelectRecommendation={onSelectRecommendation}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 space-y-12">
        <div className="results-title text-center space-y-3">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm uppercase tracking-widest text-violet-400"
          >
            Curated for you
          </motion.p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            {categoryLabel} You&apos;ll Love
          </h2>
        </div>

        {/* Cards grid */}
        <div className="card-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, i) => (
            <RecommendationCard
              key={rec.title}
              recommendation={rec}
              index={i}
              onClick={() => onSelectRecommendation(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
