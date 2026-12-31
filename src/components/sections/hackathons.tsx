"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play, Trophy } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { Modal, ModalBody, ModalContent, ModalTrigger } from "../ui/animated-modal";
import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";
import { Card, CardContent, CardTitle } from "../ui/card";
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
    details: [
      "What would a building look like on the actual site? At Capital Hacks, our team built SiteVision to help architects answer that question before construction starts.",
      "SiteVision uses AI to turn plans into a 3D model. Architects can check the design for compliance and use augmented reality to preview it on location.",
    ],
    post: "https://lnkd.in/p/gKxxwxHR",
  },
  {
    project: "CampusAI",
    event: "AWS YouthTech Mini Hackathon",
    award: "Hackathon winner",
    photo: "/assets/hackathons/campusai.webp",
    position: "object-[center_80%]",
    alt: "The CampusAI team with AWS YouthTech event organizers at Sacramento State",
    details: [
      "Students planning a transfer often have questions about financial aid at the same time. We built CampusAI to bring both topics into one conversation.",
      "Our team had 90 minutes at Sacramento State to build the advising assistant. We used Amazon Bedrock to answer students’ questions about transferring and paying for college.",
    ],
    post: "https://lnkd.in/p/gXe7i42v",
  },
];

const imageStyle =
  "object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105";
const linkStyle =
  "inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 group-hover:underline";

function HackathonTile({ win }: { win: (typeof wins)[number] }) {
  return (
    <Modal>
      <Card className="group relative flex flex-col overflow-hidden transition-colors hover:border-purple-500/50 focus-within:ring-2 focus-within:ring-ring">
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
          <p className="mb-5 mt-1 text-sm font-medium text-purple-700 dark:text-purple-300">
            {win.event}
          </p>
          <ModalTrigger className={`${linkStyle} static mt-auto w-fit overflow-visible p-0 text-foreground after:absolute after:inset-0 focus-visible:outline-none`}>
            View <span className="sr-only">{win.project}</span> details
            <ArrowRight size={16} aria-hidden />
          </ModalTrigger>
        </CardContent>
      </Card>
      <ModalBody className="h-auto max-h-full md:h-auto md:max-w-4xl">
        <ModalContent className="gap-5 p-5 pt-14 md:grid md:grid-cols-[2fr_3fr] md:items-center md:gap-8 md:p-8">
          <div className="relative aspect-[1.95] overflow-hidden rounded-xl md:aspect-[4/5]">
            <Image src={win.photo} alt={win.alt} fill unoptimized className={`object-cover ${win.position}`} />
          </div>
          <div>
            <Badge variant="secondary" className="gap-2 md:mr-10">
              <Trophy size={15} className="text-amber-600 dark:text-amber-300" aria-hidden />
              {win.award}
            </Badge>
            <h3 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{win.project}</h3>
            <p className="mt-1 text-sm font-medium text-purple-700 dark:text-purple-300">{win.event}</p>
            {win.details.map((paragraph) => (
              <p key={paragraph} className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <a
              href={win.post}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ className: "cursor-can-hover mt-6 w-full gap-2 sm:w-auto" })}
            >
              <SiLinkedin aria-hidden /> Read on LinkedIn <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </ModalContent>
      </ModalBody>
    </Modal>
  );
}

export default function HackathonsSection() {
  return (
    <SectionWrapper id="hackathons" className="z-10 mx-auto max-w-7xl pt-32 md:pt-48 pb-20">
      <SectionHeader
        id="hackathons"
        title="Hackathon Wins"
        className="mt-0 mb-12 px-4 md:mb-20 md:px-6"
      />
      <ShowcaseGrid>
        {wins.map((win) => (
          <HackathonTile key={win.project} win={win} />
        ))}
        <a
          href="https://lnkd.in/p/gyZMVf8F"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-start gap-3 rounded-lg border border-border bg-card bg-gradient-to-r from-purple-500/10 p-4 text-card-foreground shadow-sm transition-colors hover:border-purple-500/50 focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center sm:gap-5 sm:pr-6 md:col-span-2"
        >
          <span data-cursor-preserve-color className="relative aspect-[2.15] w-full shrink-0 overflow-hidden rounded-md sm:w-40 lg:w-56">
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
