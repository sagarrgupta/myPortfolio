import Image from "next/image";
import { ArrowUpRight, Play, Trophy } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardTitle } from "../ui/card";
import { ShowcaseGrid } from "./showcase-grid";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const wins = [
  {
    project: "SiteVision",
    event: "Capital Hacks 5.0",
    award: "Construction winner",
    photo: "/assets/hackathons/sitevision.webp",
    position: "object-[center_57%]",
    alt: "The SiteVision team holding the winning check at Capital Hacks",
    description:
      "Architects can turn plans into 3D models with AI, check compliance, and preview buildings on site in AR.",
    post: "https://lnkd.in/p/gKxxwxHR",
  },
  {
    project: "CampusAI",
    event: "AWS YouthTech Mini Hackathon",
    award: "Hackathon winner",
    photo: "/assets/hackathons/campusai.webp",
    position: "object-[center_80%]",
    alt: "The CampusAI team with AWS YouthTech event organizers at Sacramento State",
    description:
      "In 90 minutes, we built an advising assistant with Amazon Bedrock to answer transfer and financial aid questions.",
    post: "https://lnkd.in/p/gXe7i42v",
  },
];

const imageStyle =
  "object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105";
const linkStyle =
  "inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 group-hover:underline";

export default function HackathonsSection() {
  return (
    <SectionWrapper id="hackathons" className="z-10 mx-auto max-w-7xl mt-8 pt-24 md:mt-24">
      <SectionHeader
        id="hackathons"
        title="Hackathon Wins"
        className="static mb-10 px-4 md:mb-12 md:px-6"
        compactShadow
      />
      <ShowcaseGrid>
        {wins.map((win) => (
          <Card
            key={win.project}
            className="group relative flex flex-col overflow-hidden transition-colors hover:border-purple-500/50 focus-within:ring-2 focus-within:ring-ring"
          >
            <div className="relative aspect-[1.95] overflow-hidden">
              <Image
                src={win.photo}
                alt={win.alt}
                fill
                unoptimized
                className={`${imageStyle} ${win.position}`}
              />
              <Badge className="absolute bottom-3 left-4 gap-2 bg-black/80 py-1 text-white backdrop-blur-sm md:bottom-4 md:left-6">
                <Trophy size={15} className="text-amber-300" aria-hidden />
                {win.award}
              </Badge>
            </div>
            <CardContent className="flex flex-1 flex-col p-4 md:p-6">
              <CardTitle className="text-xl font-bold transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400 md:text-2xl">
                {win.project}
              </CardTitle>
              <p className="mt-1 text-sm font-medium text-purple-700 dark:text-purple-300">
                {win.event}
              </p>
              <CardDescription className="mb-5 mt-3 leading-relaxed lg:text-base lg:leading-relaxed">
                {win.description}
              </CardDescription>
              <a
                href={win.post}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read the ${win.project} post on LinkedIn`}
                className={`${linkStyle} cursor-can-hover mt-auto after:absolute after:inset-0`}
              >
                Read on LinkedIn <ArrowUpRight size={16} aria-hidden />
              </a>
            </CardContent>
          </Card>
        ))}
        <a
          href="https://lnkd.in/p/gyZMVf8F"
          target="_blank"
          rel="noopener noreferrer"
          className="group cursor-can-hover flex flex-col items-start gap-3 rounded-lg border border-border bg-card bg-gradient-to-r from-purple-500/10 p-4 text-card-foreground shadow-sm transition-colors hover:border-purple-500/50 focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center sm:gap-5 sm:pr-6 md:col-span-2"
        >
          <span className="relative aspect-[2.15] w-full shrink-0 overflow-hidden rounded-md sm:w-40 lg:w-56">
            <Image
              src="/assets/hackathons/sagar-sac-state.jpg"
              alt=""
              fill
              unoptimized
              className={`${imageStyle} object-top`}
            />
            <span className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-white text-zinc-950 shadow-md transition-colors group-hover:bg-purple-600 group-hover:text-white">
              <Play size={16} fill="currentColor" className="ml-0.5" aria-hidden />
            </span>
          </span>
          <span className="flex-auto">
            <span className="block text-sm font-medium text-purple-700 dark:text-purple-300">
              Featured on Sacramento State’s LinkedIn
            </span>
            <span className="mt-1 block text-lg font-bold tracking-tight md:text-xl">
              How Sac State students put AI to work
            </span>
          </span>
          <span className={`${linkStyle} shrink-0`}>
            Watch video <ArrowUpRight size={16} aria-hidden />
          </span>
        </a>
      </ShowcaseGrid>
    </SectionWrapper>
  );
}
