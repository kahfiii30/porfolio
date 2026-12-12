"use client";

import AnimatedText, { FadeIn } from "@/components/AnimatedText";
import NextExperiment from "@/components/NextExperiment";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MetaAdsClient({ data, isId }: { data: any, isId: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="max-w-4xl mx-auto">
      <AnimatedText 
        text={data.title} 
        as="h1"
        className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-12"
      />
      
      <FadeIn delay={0.2}>
        <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium mb-16 border-l border-accent pl-6 whitespace-pre-line">
          {data.subtitle}
        </p>
      </FadeIn>

      <div className="flex flex-col gap-20">
        
        {/* Capabilities Grid */}
        <FadeIn delay={0.3}>
          <h2 className="text-sm font-semibold text-accent mb-12 uppercase">{data.capabilitiesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {data.capabilities.map((cap: any) => (
              <div key={cap.num} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 border-b border-line pb-4">
                  <span className="text-2xl font-mono text-muted">{cap.num}</span>
                  <h3 className="text-2xl font-bold tracking-tight">{cap.title}</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {cap.items.map((item: string) => (
                    <li key={item} className="text-lg text-muted flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Visual Workflow */}
        <FadeIn delay={0.4}>
          <h2 className="text-sm font-semibold text-accent mb-16 uppercase text-center">{data.workflowTitle}</h2>
          
          <div ref={containerRef} className="relative max-w-sm mx-auto flex flex-col items-center gap-12 py-12">
            <svg className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 h-full w-4 pointer-events-none" viewBox="0 0 4 100" preserveAspectRatio="none">
              <line x1="2" y1="0" x2="2" y2="100" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <motion.line 
                x1="2" y1="0" x2="2" y2="100" 
                stroke="var(--accent)" 
                strokeWidth="2" 
                vectorEffect="non-scaling-stroke"
                style={{ pathLength }} 
              />
            </svg>

            {data.workflow.map((step: string) => (
              <div key={step} className="relative z-10 bg-paper px-6 py-4 border border-line rounded-full flex items-center justify-center w-full">
                <span className="font-bold tracking-widest text-sm">{step}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Philosophy */}
        <FadeIn delay={0.5} className="py-20 border-t border-b border-line my-10 flex flex-col items-center text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug mb-12 max-w-3xl whitespace-pre-line">
            {data.philosophyQuote}
          </h2>
          <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium">
            {data.philosophyText}
          </p>
        </FadeIn>

      </div>

      <NextExperiment href="/lab/web-experiments" label={data.next} isId={isId} />
    </div>
  );
}
