import type { Block } from "@/lib/content/types";
import { Hero } from "./Hero";
import { StatBand } from "./StatBand";
import { ServiceGrid } from "./ServiceGrid";
import { FeatureSplit } from "./FeatureSplit";
import { StepProcess } from "./StepProcess";
import { FaqAccordion } from "./FaqAccordion";
import { RichText } from "./RichText";
import { PricingTable } from "./PricingTable";
import { CtaBand } from "./CtaBand";

/**
 * Maps a content block to its component. This is the whole reason 26
 * pages cost roughly what 3 pages cost: pages are data, not bespoke JSX.
 *
 * The switch is exhaustive — adding a block type to the union without
 * handling it here is a TypeScript error, not a silent blank section.
 */
export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        const key = `${block._type}-${i}`;
        switch (block._type) {
          case "hero":
            return <Hero key={key} {...block} />;
          case "statBand":
            return <StatBand key={key} {...block} />;
          case "serviceGrid":
            return <ServiceGrid key={key} {...block} />;
          case "featureSplit":
            return <FeatureSplit key={key} {...block} />;
          case "stepProcess":
            return <StepProcess key={key} {...block} />;
          case "faqAccordion":
            return <FaqAccordion key={key} {...block} />;
          case "richText":
            return <RichText key={key} {...block} />;
          case "pricingTable":
            return <PricingTable key={key} {...block} />;
          case "ctaBand":
            return <CtaBand key={key} {...block} />;
          default: {
            const exhaustive: never = block;
            return exhaustive;
          }
        }
      })}
    </>
  );
}
