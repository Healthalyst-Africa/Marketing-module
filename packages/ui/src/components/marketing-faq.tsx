import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@okrenahealth/ui/primitives/accordion";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  REVEAL_CHILD_CLASSNAME,
  revealStaggerDelay,
} from "@okrenahealth/ui/components/marketing-reveal-appearance";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Frequently asked questions in two columns: the heading and a line on the
 * left, the questions as an accordion on the right. The heading follows the
 * content sections' 40 / 32 px scale. `assistant`, such as a
 * `MarketingQuestionAssistant`, sits under the last question.
 */
export function MarketingFAQ({
  heading,
  introduction,
  questions,
  assistant,
  revealContent = false,
}: {
  heading: ReactNode;
  introduction?: string;
  questions: readonly { question: string; answer: string }[];
  assistant?: ReactNode;
  /**
   * Fades and lifts the content in as it scrolls into view, leaving the
   * section's surface still. Off under reduced motion.
   */
  revealContent?: boolean;
}) {
  const opening = (
    <>
      <h2
        id="faq-heading"
        className="text-balance text-section font-bold text-foreground"
      >
        {heading}
      </h2>
      {introduction && (
        <p className="max-w-[44ch] text-body font-normal text-muted-foreground">
          {introduction}
        </p>
      )}
    </>
  );

  const accordion = (
    <Accordion type="single" collapsible>
      {questions.map((question, index) => (
        <AccordionItem
          key={question.question}
          value={String(index)}
          style={revealContent ? revealStaggerDelay(index) : undefined}
          className={cn(revealContent && REVEAL_CHILD_CLASSNAME)}
        >
          <AccordionTrigger className="gap-3 py-4 text-left text-[13px] font-medium leading-snug text-primary md:gap-5 md:py-6 md:text-base md:leading-relaxed">
            {question.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-[65ch] pb-4 text-[13px] leading-relaxed text-muted-foreground md:pb-6 md:text-base md:leading-[1.8]">
            {question.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );

  return (
    <MarketingSection
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-card py-12 md:py-20"
    >
      <MarketingContainer className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
        <div className="lg:col-span-5">
          {revealContent ? (
            <MarketingReveal appearance="rise">{opening}</MarketingReveal>
          ) : (
            opening
          )}
        </div>
        <div className="lg:col-span-7">
          {revealContent ? (
            <MarketingReveal>{accordion}</MarketingReveal>
          ) : (
            accordion
          )}
          {assistant}
        </div>
      </MarketingContainer>
    </MarketingSection>
  );
}
