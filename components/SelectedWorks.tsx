"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { dictionary, Language, Project } from "./Dictionary";
import ProjectModal from "./ProjectModal";

// Shared preview frame. A thin inset lets each video use the card width without cropping.
const previewFrameClass =
  "relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2rem] bg-[#f2ebd9] p-1.5";
// object-contain keeps the full picture inside the frame without crop or stretch.
const containedMediaClass =
  "block h-auto max-h-full w-full rounded-2xl bg-[#f2ebd9] object-contain";

function PreviewFrame({ children }: { children: ReactNode }) {
  return <div className={previewFrameClass}>{children}</div>;
}

function DesignLensPreview({ title }: { title: string }) {
  return (
    <PreviewFrame>
      {/* designlens-demo.mp4 is 1920×1080 with black bars from y 0–85 and y 1049–1079. */}
      <div className="relative aspect-[1920/963] w-full max-h-full overflow-hidden rounded-2xl bg-[#f2ebd9]">
        <video
          ref={(node) => {
            // Muted on the DOM node so the browser allows autoplay.
            if (node) node.muted = true;
          }}
          src="/designlens-demo.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={`${title} demo`}
          // 73.5% places the app flush with the rounded cream frame.
          style={{ objectPosition: "center 73.5%" }}
          className="absolute inset-0 h-full w-full bg-[#f2ebd9] object-cover"
        />
      </div>
    </PreviewFrame>
  );
}

function IranovaPreview({ title, lang }: { title: string; lang: Language }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Browsers only autoplay when the video starts muted.
  const [isMuted, setIsMuted] = useState(true);

  if (failed) {
    return (
      <PreviewFrame>
        <span className="transition-transform duration-300 group-hover:scale-105">
          [ {title} Preview ]
        </span>
      </PreviewFrame>
    );
  }

  const toggleMute = (event: MouseEvent<HTMLButtonElement>) => {
    // Keep the card click from opening the project modal.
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
    <PreviewFrame>
      <video
        ref={videoRef}
        src="/iranova-demo.mp4"
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        aria-label={`${title} demo`}
        onLoadedData={() => setReady(true)}
        onError={() => setFailed(true)}
        className={`${containedMediaClass} transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muteLabel}
        aria-pressed={!isMuted}
        className="absolute bottom-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-white/40 text-[#2C2825] shadow-[0_4px_16px_rgba(44,40,37,0.12)] backdrop-blur-md transition-colors hover:bg-white/60"
      >
        {isMuted ? <MutedIcon /> : <SpeakerIcon />}
      </button>
    </PreviewFrame>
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

interface SelectedWorksProps {
  lang: Language;
}

export default function SelectedWorks({ lang }: SelectedWorksProps) {
  const t = dictionary[lang];
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="max-w-6xl mx-auto px-8 py-20 border-t border-[#E8DFC8] dark:border-stone-800">
      {/* Section heading */}
      <h2 className="text-2xl font-light tracking-widest text-center uppercase mb-16 text-[#2C2825] dark:text-[#EFE5DC]">
        {t.projectsTitle}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-sans">
        {t.projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer h-full flex flex-col"
          >
            {/* 5/4 is much shorter than the old 360px box, with room under the picture for the mute button. */}
            <div className="relative mb-4 flex aspect-[5/4] max-h-[280px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-[#E0D2C5] bg-[#EFE5DC] text-xs uppercase tracking-widest text-[#9E8B7E] transition-all duration-300 group-hover:shadow-lg">
              {project.video === "/iranova-demo.mp4" ? (
                <IranovaPreview title={project.title} lang={lang} />
              ) : project.video === "/designlens-demo.mp4" ? (
                <DesignLensPreview title={project.title} />
              ) : project.video ? (
                <PreviewFrame>
                  <video
                    ref={(node) => {
                      // Muted on the DOM node so the browser allows autoplay.
                      if (node) node.muted = true;
                    }}
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-label={`${project.title} demo`}
                    className={containedMediaClass}
                  />
                </PreviewFrame>
              ) : (
                <PreviewFrame>
                  <span className="transition-transform duration-300 group-hover:scale-105">
                    [ {project.title} Preview ]
                  </span>
                </PreviewFrame>
              )}
              {/* Only projects that set status (for example ApplyFlow) show a badge. */}
              {project.status && (
                <span className="absolute top-4 left-4 z-10 rounded-full border border-[#D8C7B8] bg-[#F9F5F0]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#5C534E]">
                  {project.status}
                </span>
              )}
            </div>
            {/* Title, tags, and description stay together; the button sits on the bottom edge. */}
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-lg font-serif text-[#2C2825] dark:text-[#EFE5DC] group-hover:text-[#C86D51] dark:group-hover:text-[#C86D51] transition-colors">
                  {project.title}
                </h3>
                {/* Tech line stays lighter and smaller than the title and description. */}
                <p className="mt-1 text-[11px] font-medium uppercase leading-snug tracking-wide text-[#C86D51]">
                  {project.tag}
                </p>
                <p className="text-sm text-[#5C534E] dark:text-[#C9BDB4] font-light leading-relaxed mt-2">
                  {project.shortDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedProject(project);
                }}
                className="mt-4 self-start text-xs tracking-widest uppercase text-[#C86D51] border border-[#C86D51] px-4 py-2 rounded-full hover:bg-[#C86D51] hover:text-white transition-colors cursor-pointer"
              >
                {t.readMore}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Modal Component */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}