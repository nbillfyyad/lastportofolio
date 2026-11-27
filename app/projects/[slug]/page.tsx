import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  Layers,
  CheckCircle2,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      if (parsed.pathname.startsWith("/embed/")) return url;
    }
    if (parsed.hostname.includes("youtu.be")) {
      const videoId = parsed.pathname.replace("/", "");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch {
    return null;
  }
  return null;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const youtubeEmbedUrl = project.video ? getYouTubeEmbedUrl(project.video) : null;

  return (
    <div className="min-h-screen font-sans selection:bg-zinc-600 selection:text-white px-5 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to the Project List
          </Link>

          <span className="text-xs font-mono text-zinc-400 bg-zinc-900/80 px-3 py-1 rounded-lg border border-zinc-800">
            {project.category} &bull; {project.year}
          </span>
        </div>

        <article className="glossy-surface rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-mono text-zinc-400">Role: {project.role}</p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-chrome">
              {project.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.fullDesc}
            </p>
          </div>

          {project.video ? (
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/90">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title={project.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={project.video}
                  poster={project.image}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          ) : (
            project.image && (
              <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/80 h-56 sm:h-72 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )
          )}

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="text-xs font-mono bg-zinc-950/80 px-3 py-1 rounded-lg border border-zinc-800 text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5 pt-2">
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-zinc-800/90 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Layers className="w-4 h-4 text-zinc-300" />
                <h2>Summary & Architecture</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.architecture}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-zinc-800/90 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Cpu className="w-4 h-4 text-zinc-300" />
                <h2>Features & Key Points</h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-zinc-800/90 space-y-2">
              <h2 className="text-sm font-bold text-white">Development Challenges</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.challenges}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-zinc-800/90 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck className="w-4 h-4 text-zinc-300" />
                <h2>Approaches & Solutions</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800/80">
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="btn-chrome px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" /> Open Live Demo
              </a>
            )}
            
          </div>
        </article>
      </div>
    </div>
  );
}