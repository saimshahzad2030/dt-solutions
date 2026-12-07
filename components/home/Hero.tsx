// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Smartphone, Landmark } from "lucide-react";
// import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
// import { focusAreas } from "@/data/company";
// import { Lightbulb, Layers3, Workflow } from "lucide-react";
// export function Hero() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const shouldReduceMotion = useReducedMotion();

//   const slides = [
//     {
//       subtitle: "TECHNOLOGY & DIGITAL TRANSFORMATION",
//       titlePart1: "Powering Digital Transformation",
//       titlePart2: "Through Technology & Innovation",
//       description:
//         "DT Solutions delivers enterprise technology, digital payment infrastructure and public-sector transformation platforms that simplify complex operations and enable scalable digital services.",
//       buttonText: "Explore Our Solutions",
//       buttonLink: "/services",
//       secondaryText: "Discover Our Projects",
//       secondaryLink: "/portfolio",
//       mainImage: "/editech/16.png",
//       shapes: [
//         { src: "/editech/slider-h1-shape-1.png", className: "absolute -top-6 left-4 w-16 h-16 animate-float-slow opacity-90 z-10" },
//         { src: "/editech/slider-h1-shape-2.png", className: "absolute bottom-10 left-0 w-20 h-20 animate-float-slow [animation-delay:1.5s] opacity-90 z-10" },
//         { src: "/editech/slider-h1-shape-3.png", className: "absolute top-4 right-10 w-16 h-16 animate-float-slow [animation-delay:3s] opacity-90 z-10" },
//       ],
//     },
//     {
//       subtitle: "FLAGSHIP PROVINCIAL PLATFORM",
//       titlePart1: "B-Pay – Government of",
//       titlePart2: "Balochistan",
//       description:
//         "DT Solutions, in collaboration with PayFast, is delivering B-Pay, a digital payment platform designed to transform the collection of provincial taxes, fees, levies, challans, and other public-sector payments across Balochistan.",
//       buttonText: "Explore B-Pay",
//       buttonLink: "/portfolio/B-Pay-balochistan",
//       secondaryText: "Technology & Security",
//       secondaryLink: "/technology-security",
//       mainImage: "/editech/bpay-landing.png",
//       shapes: [
//         { src: "/editech/slider-h1-shape-4.png", className: "absolute top-8 left-12 w-20 h-20 animate-float-slow opacity-90 z-10" },
//         { src: "/editech/slider-h1-shape-5.png", className: "absolute bottom-12 right-8 w-24 h-24 animate-float-slow [animation-delay:2s] opacity-90 z-10" },
//       ],
//     },
//   ];

//   // Auto-play slide every 7 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 7000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   const slide = slides[currentSlide];

//   return (
//     <section className="relative overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center bg-[#fdfdfd]">
//       {/* Preserved Slider Background Image */}
//       <div className="absolute inset-0 z-0">
//         <Image
//           src="/editech/slider-h1-bg-1.jpg"
//           alt="Hero Background"
//           fill
//           priority
//           className="object-cover object-center"
//         />
//         <div className="absolute inset-0 bg-white/40" />
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
//           {/* Left Text Column */}
//           <motion.div
//             key={`text-${currentSlide}`}
//             initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
//             className="lg:col-span-6 space-y-6 text-left"
//           >
//             <div className="inline-flex items-center gap-2">
//               <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.2em] text-[#ee6196] uppercase">
//                 {slide.subtitle}
//               </span>
//             </div>

//             <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#121c32] leading-[1.12] tracking-tight">
//               {slide.titlePart1} <br />
//               <span className="text-[#5e6fb5] underline decoration-[#ee6196]/40 underline-offset-8">
//                 {slide.titlePart2}
//               </span>
//             </h1>

//             <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl font-normal">
//               {slide.description}
//             </p>

//             {/* Core Business Focus Areas */}
//             <div className="flex flex-wrap items-center gap-2 pt-1">
//               {focusAreas.map((area) => (
//                 <span
//                   key={area}
//                   className="px-3 py-1 rounded-full bg-white/90 border border-slate-200/80 text-xs font-heading font-semibold text-[#121c32] shadow-sm"
//                 >
//                   {area}
//                 </span>
//               ))}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap items-center gap-4 pt-2">
//               <Link
//                 href={slide.buttonLink}
//                 className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#ee6196] to-[#f78da7] hover:from-[#e34682] hover:to-[#ee6196] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#ee6196]/30 hover:shadow-xl transition-all active:scale-95 group"
//               >
//                 <span>{slide.buttonText}</span>
//                 <span className="w-6 h-6 rounded-full bg-white text-[#ee6196] flex items-center justify-center transition-transform group-hover:translate-x-1">
//                   <ArrowRight className="w-3.5 h-3.5" />
//                 </span>
//               </Link>

//               <Link
//                 href={slide.secondaryLink}
//                 className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#5e6fb5]/30 hover:border-[#5e6fb5] text-[#5e6fb5] hover:bg-[#5e6fb5] hover:text-white font-heading font-bold text-sm uppercase tracking-wider transition-all"
//               >
//                 <span>{slide.secondaryText}</span>
//               </Link>
//             </div>
//           </motion.div>

//           {/* Right Column: Layered Isometric Illustration & Floating Elements */}
//           <div className="lg:col-span-6 relative flex items-center justify-center">
//             <div className="relative w-full max-w-[600px] h-[380px] sm:h-[470px] lg:h-[550px]">
//               {/* Soft Radial Depth & Glow Accents */}
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(94,111,181,0.16),rgba(238,97,150,0.08)_55%,transparent_75%)] blur-2xl"
//               />
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none hidden sm:block absolute -top-4 right-8 w-44 h-44 rounded-full bg-[#ee6196]/10 blur-3xl"
//               />
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none hidden sm:block absolute bottom-4 left-6 w-52 h-52 rounded-full bg-[#5e6fb5]/12 blur-3xl"
//               />

//               {/* Slide-Specific Layered Accents */}
//               {currentSlide === 0 ? (
//                 <div aria-hidden="true" className="pointer-events-none hidden md:block">
//                   <div className="absolute top-10 right-6 w-20 h-20 rounded-full border border-[#5e6fb5]/20" />
//                   <div className="absolute bottom-14 left-4 w-14 h-14 rounded-2xl border border-[#ee6196]/25 rotate-12" />
//                 </div>
//               ) : (
//                 <div aria-hidden="true" className="pointer-events-none hidden lg:block">
//                   <motion.div
//                     animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
//                     transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
//                     className="absolute top-8 -left-2 z-20 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2.5 shadow-lg shadow-slate-900/5 border border-slate-200/80"
//                   >
//                     <span className="w-8 h-8 rounded-xl bg-[#5e6fb5]/10 text-[#5e6fb5] flex items-center justify-center">
//                       <Landmark className="w-4 h-4" />
//                     </span>
//                     <div>
//                       <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">Raast &amp; 1LINK</p>
//                       <p className="text-[11px] text-slate-500 leading-tight">Payment Channels</p>
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
//                     transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
//                     className="absolute bottom-16 -right-2 z-20 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2.5 shadow-lg shadow-slate-900/5 border border-slate-200/80"
//                   >
//                     <span className="w-8 h-8 rounded-xl bg-[#ee6196]/10 text-[#ee6196] flex items-center justify-center">
//                       <Smartphone className="w-4 h-4" />
//                     </span>
//                     <div>
//                       <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">Digital Challan</p>
//                       <p className="text-[11px] text-slate-500 leading-tight">Citizen Self-Service</p>
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
//                     transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
//                     className="absolute bottom-4 left-8 z-20 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1.5 shadow-md shadow-slate-900/5 border border-slate-200/80"
//                   >
//                     <ShieldCheck className="w-4 h-4 text-[#5e6fb5]" />
//                     <span className="font-heading text-xs font-semibold text-[#121c32]">Auditable Reconciliation</span>
//                   </motion.div>
//                 </div>
//               )}

//               {/* Main Isometric Illustration with Smooth Slide Transition & Subtle Float */}
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={`visual-${currentSlide}`}
//                   initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 18, scale: 0.98 }}
//                   animate={{ opacity: 1, x: 0, scale: 1 }}
//                   exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -18, scale: 0.98 }}
//                   transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
//                   className="relative w-full h-full flex items-center justify-center z-10"
//                 >
//                   <motion.div
//                     animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
//                     transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                     className="relative w-full h-full lg:transition-transform lg:duration-500 lg:ease-out lg:hover:scale-[1.02] lg:hover:-rotate-[0.5deg]"
//                   >
//                     <Image
//                       src={slide.mainImage}
//                       alt="DT Solutions Digital Transformation Platform Illustration"
//                       fill
//                       priority
//                       className="object-contain drop-shadow-2xl"
//                     />
//                   </motion.div>
//                 </motion.div>
//               </AnimatePresence>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Slider Controls */}
//       <button
//         type="button"
//         onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
//         aria-label="Previous Slide"
//         className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-[#5e6fb5] shadow-md items-center justify-center transition-all z-20 border border-slate-200"
//       >
//         <ChevronLeft className="w-5 h-5" />
//       </button>

//       <button
//         type="button"
//         onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
//         aria-label="Next Slide"
//         className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-[#5e6fb5] shadow-md items-center justify-center transition-all z-20 border border-slate-200"
//       >
//         <ChevronRight className="w-5 h-5" />
//       </button>

//       {/* Slide Pagination Indicators */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
//         {slides.map((_, idx) => (
//           <button
//             type="button"
//             key={idx}
//             onClick={() => setCurrentSlide(idx)}
//             aria-label={`Go to slide ${idx + 1}`}
//             className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx
//               ? "w-8 bg-[#ee6196]"
//               : "w-2.5 bg-slate-300 hover:bg-slate-400"
//               }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Landmark,
  Lightbulb,
  Layers3,
  Workflow,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { focusAreas } from "@/data/company";

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const slides = [
    {
      subtitle: "TECHNOLOGY & DIGITAL TRANSFORMATION",
      titlePart1: "Powering Digital Transformation",
      titlePart2: "Through Technology & Innovation",
      description:
        "DT Solutions delivers enterprise technology, digital payment infrastructure and public-sector transformation platforms that simplify complex operations and enable scalable digital services.",
      buttonText: "Explore Our Solutions",
      buttonLink: "/services",
      secondaryText: "Discover Our Projects",
      secondaryLink: "/portfolio",
      mainImage: "/editech/16.png",
    },
    {
      subtitle: "FLAGSHIP PROVINCIAL PLATFORM",
      titlePart1: "B-Pay – Step towards",
      titlePart2: "Digital Balochistan",
      description:
        "DT Solutions, in collaboration with PayFast, is delivering B-Pay, a digital payment platform designed to transform the collection of provincial taxes, fees, levies, challans, and other public-sector payments across Balochistan.",
      buttonText: "Explore B-Pay",
      buttonLink: "/portfolio/B-Pay-balochistan",
      secondaryText: "Technology & Security",
      secondaryLink: "/technology-security",
      mainImage: "/editech/bpay-landing.png",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  const floatingCardClass =
    "absolute z-20 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2.5 shadow-lg shadow-slate-900/10 border border-slate-200/80";

  return (
    <section className="relative overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center bg-[#fdfdfd]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/editech/slider-h1-bg-1.jpg"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT TEXT COLUMN */}
          <motion.div
            key={`text-${currentSlide}`}
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.35,
              ease: "easeOut",
            }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.2em] text-[#ee6196] uppercase">
                {slide.subtitle}
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#121c32] leading-[1.12] tracking-tight">
              {slide.titlePart1}
              <br />
              <span className="text-[#5e6fb5] underline decoration-[#ee6196]/40 underline-offset-8">
                {slide.titlePart2}
              </span>
            </h1>

            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              {slide.description}
            </p>

            {/* Focus Areas */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-full bg-white/90 border border-slate-200/80 text-xs font-heading font-semibold text-[#121c32] shadow-sm"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={slide.buttonLink}
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#ee6196] to-[#f78da7] hover:from-[#e34682] hover:to-[#ee6196] text-white font-heading font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#ee6196]/30 hover:shadow-xl transition-all active:scale-95 group"
              >
                <span>{slide.buttonText}</span>
                <span className="w-6 h-6 rounded-full bg-white text-[#ee6196] flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href={slide.secondaryLink}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#5e6fb5]/30 hover:border-[#5e6fb5] text-[#5e6fb5] hover:bg-[#5e6fb5] hover:text-white font-heading font-bold text-sm uppercase tracking-wider transition-all"
              >
                <span>{slide.secondaryText}</span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT ILLUSTRATION COLUMN */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[600px] h-[380px] sm:h-[470px] lg:h-[550px]">
              {/* Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(94,111,181,0.16),rgba(238,97,150,0.08)_55%,transparent_75%)] blur-2xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-4 right-8 w-44 h-44 rounded-full bg-[#ee6196]/10 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-4 left-6 w-52 h-52 rounded-full bg-[#5e6fb5]/12 blur-3xl"
              />

              {/* Illustration */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`visual-${currentSlide}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: -18, scale: 0.98 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 z-10"
                >
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative w-full h-full lg:transition-transform lg:duration-500 lg:ease-out lg:hover:scale-[1.02]"
                  >
                    <Image
                      src={slide.mainImage}
                      alt={
                        currentSlide === 0
                          ? "DT Solutions digital transformation illustration"
                          : "B-Pay provincial digital payment platform"
                      }
                      fill
                      priority
                      className="object-contain drop-shadow-2xl"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* FLOATING CARDS — positioned over the illustration */}
              <div className="absolute inset-0 z-20 pointer-events-none">
                {currentSlide === 0 ? (
                  <>
                    {/* Technology Innovation */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -6, 0] }
                      }
                      transition={{
                        duration: 6.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4,
                      }}
                      className={`${floatingCardClass} top-8 left-0 sm:left-2`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#ee6196]/10 text-[#ee6196] flex items-center justify-center">
                        <Lightbulb className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">
                          Technology Innovation
                        </p>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Future-Ready Solutions
                        </p>
                      </div>
                    </motion.div>

                    {/* Enterprise Solutions */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, 5, 0] }
                      }
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.2,
                      }}
                      className={`${floatingCardClass} top-[44%] right-0`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#5e6fb5]/10 text-[#5e6fb5] flex items-center justify-center">
                        <Layers3 className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">
                          Enterprise Solutions
                        </p>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Scalable Digital Systems
                        </p>
                      </div>
                    </motion.div>

                    {/* Digital Transformation */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -5, 0] }
                      }
                      transition={{
                        duration: 5.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.8,
                      }}
                      className={`${floatingCardClass} bottom-8 left-6 sm:left-12`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                        <Workflow className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">
                          Digital Transformation
                        </p>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Smarter Workflows
                        </p>
                      </div>
                    </motion.div>
                  </>
                ) : (
                  <>
                    {/* B-Pay Channels */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -6, 0] }
                      }
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`${floatingCardClass} top-8 left-0 sm:left-2 hidden sm:flex`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#5e6fb5]/10 text-[#5e6fb5] flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">
                          Raast &amp; 1LINK
                        </p>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Payment Channels
                        </p>
                      </div>
                    </motion.div>

                    {/* Digital Challan */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, 6, 0] }
                      }
                      transition={{
                        duration: 6.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.8,
                      }}
                      className={`${floatingCardClass} bottom-16 right-0`}
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#ee6196]/10 text-[#ee6196] flex items-center justify-center">
                        <Smartphone className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-[#121c32] leading-tight">
                          Digital Challan
                        </p>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Citizen Self-Service
                        </p>
                      </div>
                    </motion.div>

                    {/* Reconciliation */}
                    <motion.div
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -5, 0] }
                      }
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.4,
                      }}
                      className={`${floatingCardClass} bottom-4 left-8 hidden sm:flex rounded-full`}
                    >
                      <ShieldCheck className="w-4 h-4 text-[#5e6fb5]" />
                      <span className="font-heading text-xs font-semibold text-[#121c32]">
                        Auditable Reconciliation
                      </span>
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Previous Slide */}
      <button
        type="button"
        onClick={() =>
          setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
        }
        aria-label="Previous Slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-[#5e6fb5] shadow-md items-center justify-center transition-all z-30 border border-slate-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Next Slide */}
      <button
        type="button"
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        aria-label="Next Slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-700 hover:text-[#5e6fb5] shadow-md items-center justify-center transition-all z-30 border border-slate-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
        {slides.map((_, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx
              ? "w-8 bg-[#ee6196]"
              : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
