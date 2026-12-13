"use client";

import { MotionGlobalConfig } from "motion/react";
import { useEffect, useState } from "react";
import { asset, isSingleFile } from "@/lib/asset";
import { Button } from "./Button";
import { glintForStep, stepCount, type SlideDefinition } from "./deckTypes";
import { Glint } from "./Glint";
import { StillProvider } from "./primitives";
import { Planets, Skyline } from "./Scenery";
import { Sky } from "./Sky";
import { SlideFooter } from "./SlideFooter";
import { slides } from "./slides";

type Page = { slide: SlideDefinition; step: number };

const pages: Page[] = slides.flatMap((slide) => (slide.printSteps ?? [stepCount(slide) - 1]).map((step) => ({ slide, step })));

const backHref = isSingleFile ? "#1" : asset("/#1");

function PrintPage({ slide, step }: Page) {
  return (
    <section
      aria-label={`${slide.name}, part ${step + 1}`}
      className="stage relative overflow-hidden bg-night break-after-page last:break-after-auto"
    >
      <Sky level={slide.sky ?? 0.5} index={slides.indexOf(slide)} />
      <Planets spots={slide.planets} />
      <Skyline show={slide.skyline ?? false} />
      <slide.Content step={step} />
      <Glint spot={glintForStep(slide, step)} turn={0} />
      <SlideFooter slide={slide} step={step} />
      <div aria-hidden className="grain pointer-events-none absolute inset-0" />
    </section>
  );
}

function tryPrint() {
  try {
    window.print();
  } catch {
    // Some embedded viewers block printing; the pages stay on screen either way.
  }
}

/** Every slide (and chosen build steps) as its own 1920 by 1080 page, every animation at its end state. */
export function PrintDeck() {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    MotionGlobalConfig.skipAnimations = true;
    const update = () => setZoom(Math.min(1, (window.innerWidth - 48) / 1920));
    update();
    window.addEventListener("resize", update);
    return () => {
      MotionGlobalConfig.skipAnimations = false;
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <StillProvider value={true}>
      <div className="fixed inset-0 overflow-auto bg-night-sunken print:static print:overflow-visible">
        <div className="flex items-center gap-4 bg-paper px-6 py-3 text-ink print:hidden">
          <Button onClick={tryPrint} variant="solid">
            Print or save as PDF
          </Button>
          <Button href={backHref}>Back to the deck</Button>
          <p className="text-sm text-ink-muted">{`${pages.length} pages. In Chrome, set margins to None and turn on background graphics.`}</p>
        </div>
        <div className="flex flex-col items-center gap-6 py-6 print:block print:gap-0 print:py-0 print:[zoom:1]" style={{ zoom }}>
          {pages.map((page) => (
            <PrintPage key={`${page.slide.id}-${page.step}`} {...page} />
          ))}
        </div>
      </div>
    </StillProvider>
  );
}
