
"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";
import ForceScrollToTop from "@/components/ForceScrollToTop";

export default function OgStoreCaseStudyClient({ data }: { data: any }) {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);


  return (
    <main className="flex flex-col w-full min-h-screen font-inter bg-paper text-ink selection:bg-accent selection:text-paper">
      <ForceScrollToTop />
      
      <div className="max-w-[880px] mx-auto px-6 md:px-8 w-full">
        {/* Navigation */}
        <div className="pt-10 pb-4 flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {data.labels.backToWork}
          </Link>
        </div>

        {/* HERO */}
        <header className="pt-8 pb-14 border-b border-line"
        >
          <div className="font-plex text-[12px] uppercase text-accent mb-5">
            {data.labels.eyebrow}
          </div>
          
          <h1 className="font-space font-bold text-[34px] md:text-[48px] leading-[1.08] tracking-tight mb-6 max-w-[780px]">
            {data.labels.heroTitlePart1}
            <span className="text-muted">{data.labels.heroTitleHighlight1}</span>
            {data.labels.heroTitlePart2}
            <span className="text-muted">{data.labels.heroTitleHighlight2}</span>.
          </h1>

          <p className="text-[17px] text-muted max-w-[560px] leading-relaxed mt-5">
            {data.labels.heroDesc}
          </p>

          <div className="mt-9 flex flex-wrap gap-7 font-plex text-[12.5px] text-muted">
            <div className="flex gap-2">
              Role <span className="text-ink">{data.role}</span>
            </div>
            <div className="flex gap-2">
              Duration <span className="text-ink">{data.duration}</span>
            </div>
            <div className="flex gap-2">
              Data Period <span className="text-ink">{data.dataPeriod}</span>
            </div>
          </div>
        </header>
        {/* 00 - PROJECT SNAPSHOT */}
        <section className="py-16 border-b border-line"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
            <div>
              <h2 className="font-space font-semibold text-[26px] tracking-tight">
                {data.labels.snapshotTitle}
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[15px] text-muted">
            <div className="space-y-8">
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">OBJECTIVE</h3>
                <p className="leading-relaxed text-ink">{data.labels.snapshotData.objective}</p>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">PROBLEM</h3>
                <p className="leading-relaxed">{data.labels.snapshotData.problem}</p>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">STRATEGY</h3>
                <p className="leading-relaxed font-semibold text-ink">{data.labels.snapshotData.strategy}</p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">MY ROLE</h3>
                <p className="text-ink font-semibold mb-2">{data.labels.snapshotData.role}</p>
                <p className="leading-relaxed">{data.labels.snapshotData.responsibilities.join(", ")}</p>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">EXECUTION</h3>
                <p className="leading-relaxed">{data.labels.snapshotData.execution.join(", ")}</p>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold uppercase text-muted mb-2 border-b border-line pb-2">RESULT</h3>
                <ul className="flex flex-col gap-1">
                  {data.labels.snapshotData.result.map((res: string) => (
                    <li key={res} className="text-ink font-medium">{res}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 01 - ABOUT */}
        <section className="py-16 border-b border-line"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
            <div>
              <h2 className="font-space font-semibold text-[26px] tracking-tight">
                {data.labels.aboutTitle}
              </h2>
            </div>
          </div>
          
          <p className="text-[15px] text-muted max-w-[680px] leading-relaxed">
            {data.labels.aboutP1}
          </p>
          <p className="text-[15px] text-muted max-w-[680px] leading-relaxed mt-4">
            {data.labels.aboutP2}
          </p>
        </section>
        {/* 02 - REACH & GROWTH */}
        <section className="py-16 border-b border-line"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
            <div>
              <h2 className="font-space font-semibold text-[26px] tracking-tight">
                {data.labels.reachTitle}
              </h2>
            </div>
            <div className="font-plex text-[11.5px] text-muted border border-line rounded-full px-3 py-1 whitespace-nowrap self-start">
              {data.labels.reachPeriod}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-[1px] bg-line border border-line">
            <div className="bg-paper p-[26px_22px]">
              <div className="font-space font-bold text-[30px] text-accent tracking-tight">{data.metrics.nonFollowerReach}</div>
              <div className="text-[13px] text-muted mt-2">{data.labels.reachLabel1}</div>
              <div className="font-plex text-[11.5px] text-accent mt-2.5">{data.labels.reachDelta1}</div>
            </div>
            <div className="bg-paper p-[26px_22px]">
              <div className="font-space font-bold text-[30px] text-accent tracking-tight">{data.metrics.impressions}</div>
              <div className="text-[13px] text-muted mt-2">{data.labels.reachLabel2}</div>
              <div className="font-plex text-[11.5px] text-accent mt-2.5">{data.labels.reachDelta2}</div>
            </div>
            <div className="bg-paper p-[26px_22px] col-span-2 md:col-span-1">
              <div className="font-space font-bold text-[30px] text-accent tracking-tight">{data.metrics.netFollowers}</div>
              <div className="text-[13px] text-muted mt-2">{data.labels.reachLabel3}</div>
              <div className="font-plex text-[11.5px] text-accent mt-2.5">{data.labels.reachDelta3}</div>
            </div>
          </div>

          <div className="mt-6 p-[18px_20px] border-l-2 border-accent bg-soft text-[14px] text-muted max-w-[640px]">
            <span className="font-semibold text-ink">{data.labels.reachWhy}</span> {data.labels.reachWhyDesc}
          </div>
          
          {data.labels.reachFootnote && (
            <div className="mt-4 text-[12px] text-muted max-w-[640px]">
              {data.labels.reachFootnote}
            </div>
          )}
        </section>

        {/* 03 - CONTENT EFFICIENCY */}
        <section className="py-16 border-b border-line"
        >
          <div className="mb-9">
            <h2 className="font-space font-semibold text-[26px] tracking-tight">
              {data.labels.contentTitle}
            </h2>
          </div>
          
          <p className="text-[15px] text-muted max-w-[640px] leading-relaxed mb-7">
            {data.labels.contentDesc}
          </p>

          <div className="mt-7 space-y-6 max-w-[640px]">
            <div>
              <div className="flex justify-between gap-6 border-b border-line pb-3 text-right text-[13px] text-muted">
                <span>{data.labels.postLabel}</span>
                <span className="font-semibold text-ink">{data.labels.postData}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between gap-6 border-b border-line pb-3 text-right text-[13px] text-muted">
                <span>{data.labels.reelLabel}</span>
                <span className="font-semibold text-ink">{data.labels.reelData}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-[18px_20px] bg-soft text-[14px] text-muted max-w-[640px]">
            <span className="font-semibold text-ink">{data.labels.strategyInt}</span> {data.labels.strategyIntDesc}
          </div>
        </section>

        {/* 04 - WHAT CHANGED BEHIND THE NUMBERS */}
        <section className="py-16 border-b border-line"
        >
          <div className="mb-9">
            <h2 className="font-space font-semibold text-[26px] tracking-tight">
              {data.labels.whatChangedTitle}
            </h2>
            <p className="text-[15px] text-muted mt-3">
              {data.labels.whatChangedSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {data.labels.whatChangedBlocks.map((block: any, i: number) => (
              <div key={i} className="flex gap-4">
                <div className="text-muted mt-1 text-[13px] tabular-nums">0{i+1}</div>
                <div>
                  <h3 className="font-semibold text-[15px] text-ink mb-2">{block.title.charAt(0) + block.title.slice(1).toLowerCase()}</h3>
                  <p className="text-[14px] text-muted leading-relaxed">{block.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 - CONVERSATION */}
        <section className="py-16 border-b border-line"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
            <div>
              <h2 className="font-space font-semibold text-[26px] tracking-tight">
                {data.labels.convTitle}
              </h2>
            </div>
            <div className="font-plex text-[11.5px] text-muted border border-line rounded-full px-3 py-1 whitespace-nowrap self-start">
              {data.labels.convPeriod}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-[1px] bg-line border border-line p-[1px]">
              <div className="bg-paper p-[20px] flex justify-between items-center">
                <span className="text-[13.5px] text-muted">{data.labels.funnelLabels[0]}</span>
                <span className="font-space font-bold text-[20px] text-ink">{data.metrics.conversations}</span>
              </div>
              <div className="bg-paper p-[20px] flex justify-between items-center">
                <span className="text-[13.5px] text-muted">{data.labels.funnelLabels[1]}</span>
                <span className="font-space font-bold text-[20px] text-ink">{data.metrics.contacts}</span>
              </div>
              <div className="bg-paper p-[20px] flex justify-between items-center">
                <span className="text-[13.5px] text-muted">{data.labels.funnelLabels[2]}</span>
                <span className="font-space font-bold text-[20px] text-ink">{data.metrics.newContacts}</span>
              </div>
              <div className="bg-paper p-[20px] flex justify-between items-center">
                <span className="text-[13.5px] text-muted">{data.labels.funnelLabels[3]}</span>
                <span className="font-space font-bold text-[20px] text-ink">{data.metrics.returningContacts}</span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <div className="text-[12px] uppercase tracking-wider text-muted mb-1.5">{data.labels.newContactGrowth}</div>
                <div className="font-space text-[24px] font-bold text-ink">+37.2%</div>
              </div>
              <div>
                <div className="text-[12px] uppercase tracking-wider text-muted mb-1.5">{data.labels.responseRate}</div>
                <div className="font-space text-[24px] font-bold text-accent">{data.metrics.responseRate}</div>
              </div>
              <div>
                <div className="text-[12px] uppercase tracking-wider text-muted mb-1.5">{data.labels.returningGrowth}</div>
                <div className="font-space text-[24px] font-bold text-ink">+14.2%</div>
              </div>
            </div>
          </div>
        </section>

        {/* TODO(kahfi): isi data Meta Ads Manager Juli–Agustus 2026 (Paid Distribution) */}
        {/* 
        <section className="py-16 border-b border-line"
        >
          <div className="mb-9">
            <div className="font-plex text-[12px] text-muted mb-4">
              05 — Paid Distribution
            </div>
            <h2 className="font-space font-semibold text-[26px] tracking-tight">
              Meta Ads Performance
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div>Ad Spend: -</div>
             <div>CPM: -</div>
             <div>CTR: -</div>
             <div>Cost per Messaging Conversation: -</div>
          </div>
        </section> 
        */}

        {/* 07 - BACKGROUND */}
        <section className="py-16 border-b border-line"
        >
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-9">
            <div>
              <h2 className="font-space font-semibold text-[26px] tracking-tight">
                {data.labels.backgroundTitle}
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12">
            <p className="text-[16px] text-ink max-w-[500px] leading-relaxed whitespace-pre-line font-medium">
              {data.labels.backgroundCopy}
            </p>

            <div className="border-l-2 border-accent pl-6 py-2">
              <h3 className="font-semibold text-[15px] mb-2 whitespace-pre-line">{data.labels.backgroundRole}</h3>
              <p className="text-[13px] text-accent font-medium">{data.labels.backgroundAchievement}</p>
            </div>
          </div>
        </section>

        {/* 08 - SKILLS */}
        <section className="py-16 border-b border-line"
        >
          <div className="mb-9">
            <h2 className="font-space font-semibold text-[26px] tracking-tight">
              {data.labels.skillsTitle}
            </h2>
          </div>
          
          <p className="max-w-[640px] text-[15px] leading-relaxed text-muted">
            {[
              "Meta Ads Manager",
              "Social Media Strategy",
              "Creative Direction",
              "Content Planning",
              "Copywriting",
              "Data Analytics",
              "Customer Conversation",
              "Chat Handling",
            ].join(", ")}
          </p>
        </section>

        {/* 09 - EVIDENCE (LIGHTBOX ENABLED) */}
        <section className="py-16 border-b border-line"
        >
          <div className="mb-9">
            <h2 className="font-space font-semibold text-[26px] tracking-tight">
              {data.labels.proofTitle}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="flex flex-col gap-3">
              <div 
                className="w-full bg-soft border border-line p-1 cursor-zoom-in hover:border-accent transition-colors"
                onClick={() => setLightboxImg("/projects/og-store/evidence/proof-juli-2026.png")}
              >
                <img 
                  src="/projects/og-store/evidence/proof-juli-2026.png" 
                  alt="Insight Data 1" 
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="text-[12px] text-muted font-plex uppercase text-center">
                {data.labels.proofLabels[0]}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div 
                className="w-full bg-soft border border-line p-1 cursor-zoom-in hover:border-accent transition-colors"
                onClick={() => setLightboxImg("/projects/og-store/evidence/proof-agustus-2026.png")}
              >
                <img 
                  src="/projects/og-store/evidence/proof-agustus-2026.png" 
                  alt="Insight Data 2" 
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="text-[12px] text-muted font-plex uppercase text-center">
                {data.labels.proofLabels[1]}
              </div>
            </div>
          </div>

          <div className="mt-12 text-[12.5px] text-muted max-w-[700px] leading-relaxed mx-auto text-center font-medium">
            {data.labels.disclaimer}
          </div>
        </section>

        {/* Footer Navigation */}
        <div
          className="py-24 text-center"
        >
          <Link
            href="/#work"
            className="inline-flex items-center justify-center gap-2 text-[13px] font-medium tracking-widest text-ink border border-line rounded-full px-6 py-3 hover:bg-ink hover:text-paper transition-all"
          >
            {data.labels.backToWork}
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-sm cursor-zoom-out"
            onClick={() => setLightboxImg(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors z-[110]"
              onClick={(e) => { e.stopPropagation(); setLightboxImg(null); }}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={lightboxImg}
              alt="Expanded evidence"
              className="max-w-full max-h-[85vh] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
