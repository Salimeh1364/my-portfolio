"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Project, dictionary, Language } from "./Dictionary";

interface ProjectModalProps {
  project: Project | null;
  lang: Language;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  lang,
  onClose,
}: ProjectModalProps) {
  const t = dictionary[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  // Start muted so the browser allows autoplay. Reset when another project opens.
  const [isMuted, setIsMuted] = useState(true);
  const isIranova = project?.video === "/iranova-demo.mp4";
  // designlens-demo.mp4 includes black bars; the modal crops to the app frame.
  const isDesignLens = project?.video === "/designlens-demo.mp4";

  useEffect(() => {
    setIsMuted(true);
  }, [project?.id]);

  const toggleMute = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const muteLabel = isMuted
    ? lang === "de"
      ? "Ton einschalten"
      : "Unmute"
    : lang === "de"
      ? "Stummschalten"
      : "Mute";

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop (Backdrop with blur & animation) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2C2825]/60 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative bg-[#F9F5F0] rounded-[32px] border border-[#E5D5C8] shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col ${project.video ? "w-[90vw] max-w-5xl" : "w-full max-w-2xl"}`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modalClose}
              className="absolute top-4 right-4 z-20 w-7 h-7 rounded-full bg-[#EFE5DC] border border-[#D8C7B8] flex items-center justify-center text-xs text-[#2C2825] hover:bg-[#C86D51] hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Scrollable Container */}
            <div className="overflow-y-auto p-6 md:p-10 space-y-8 font-sans">
              {/* Image Preview */}
              {(project.video || project.image) && (
              <div className={`relative w-full overflow-hidden border border-[#E0D2C5] ${project.video ? `rounded-[2rem] bg-[#f2ebd9] ${isDesignLens ? "aspect-[1920/963]" : "aspect-video"}` : "h-[240px] rounded-[20px] bg-[#EFE5DC] md:h-[300px]"}`}>
                {project.video ? (
                  <video
                    ref={isIranova ? videoRef : (node) => {
                      // Muted on the DOM node so the browser allows autoplay.
                      if (node) node.muted = true;
                    }}
                    src={project.video}
                    autoPlay
                    loop
                    muted={isIranova ? isMuted : true}
                    playsInline
                    preload="auto"
                    aria-label={`${project.title} demo`}
                    // 73.5% hides the recorded black bars and keeps the app in frame.
                    style={isDesignLens ? { objectPosition: "center 73.5%" } : undefined}
                    className={isDesignLens ? "absolute inset-0 h-full w-full bg-[#f2ebd9] object-cover" : "h-full w-full bg-[#f2ebd9] object-contain"}
                  />
                ) : project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : null}
                {/* Bottom-right keeps this clear of the modal close button. */}
                {isIranova && (
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muteLabel}
                    aria-pressed={!isMuted}
                    className="absolute bottom-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-white/40 text-[#2C2825] shadow-[0_4px_16px_rgba(44,40,37,0.12)] backdrop-blur-md transition-colors hover:bg-white/60 sm:bottom-4 sm:right-4 sm:h-9 sm:w-9"
                  >
                    {isMuted ? <MutedIcon /> : <SpeakerIcon />}
                  </button>
                )}
              </div>
              )}

              {/* Title & Tag */}
              <div className="space-y-2">
                {project.status && (
                  <span className="inline-flex rounded-full border border-[#D8C7B8] bg-[#EFE5DC] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#5C534E]">
                    {project.status}
                  </span>
                )}
                <span className="block text-xs font-semibold tracking-widest text-[#C86D51] uppercase">
                  {project.tag}
                </span>
                <h3 className="text-3xl font-serif text-[#2C2825]">
                  {project.title}
                </h3>
              </div>

              {/* Overview, or the plain description used by the other projects. */}
              {project.detail ? (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold tracking-widest uppercase text-[#2C2825]">
                      {t.detailOverview}
                    </h4>
                    <p className="text-[#5C534E] text-base leading-relaxed font-light">
                      {project.detail.overview}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold tracking-widest uppercase text-[#2C2825]">
                      {t.detailFeatures}
                    </h4>
                    <ul className="list-disc space-y-2 pl-5 text-sm md:text-base font-light leading-relaxed text-[#5C534E]">
                      {project.detail.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="text-[#5C534E] text-base leading-relaxed font-light">
                  {project.fullDesc}
                </p>
              )}

              {/* Tech Stack Chips */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold tracking-widest uppercase text-[#2C2825]">
                  {t.detailTech}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#EFE5DC] border border-[#D8C7B8] text-[#5C534E] text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap gap-4 text-xs tracking-widest uppercase">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#C86D51] text-white px-6 py-3.5 rounded-full hover:bg-[#B05B41] transition shadow-md font-semibold"
                  >
                    {t.modalBtnDemo}
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#2C2825] text-[#2C2825] px-6 py-3.5 rounded-full hover:bg-[#EFE8DF] transition font-semibold"
                  >
                    {t.modalBtnGithub}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="m16 9 6 6" />
      <path d="m22 9-6 6" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}