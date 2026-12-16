import { Separator } from "@okrenahealth/ui/primitives/separator";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";

export interface MarketingLegalDocumentSection {
  identifier: string;
  heading: string;
  tableOfContentsLabel?: string;
  showInTableOfContents?: boolean;
  content?: readonly MarketingLegalDocumentContentBlock[];
  paragraphs?: readonly MarketingLegalDocumentText[];
  bulletPoints?: readonly MarketingLegalDocumentText[];
}

export type MarketingLegalDocumentContentBlock =
  | { type: "paragraph"; content: MarketingLegalDocumentText }
  | { type: "bullet-list"; items: readonly MarketingLegalDocumentText[] };

export type MarketingLegalDocumentText =
  | string
  | {
      leadIn: string;
      text?: string;
    };

function renderLegalDocumentText(content: MarketingLegalDocumentText) {
  if (typeof content === "string") {
    return content;
  }

  return (
    <>
      <strong className="font-semibold text-foreground">
        {content.leadIn}
      </strong>
      {content.text ? ` ${content.text}` : null}
    </>
  );
}

/** A responsive, anchored layout for a long-form legal document. */
export function MarketingLegalDocument({
  documentHeading,
  tableOfContentsLabel,
  effectiveDate,
  lastUpdated,
  introduction,
  keyPointsHeading,
  keyPoints,
  sections,
}: {
  documentHeading: string;
  tableOfContentsLabel: string;
  effectiveDate: string;
  lastUpdated: string;
  introduction: string;
  keyPointsHeading: string;
  keyPoints: readonly string[];
  sections: readonly MarketingLegalDocumentSection[];
}) {
  return (
    <MarketingSection className="py-10 md:py-16">
      <MarketingContainer className="max-w-[1136px] lg:px-0">
        <div className="grid items-start gap-10 lg:grid-cols-[318px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-border bg-card px-5 py-6">
              <h2 className="text-lg font-bold text-foreground">
                Table of contents
              </h2>
              <nav aria-label={tableOfContentsLabel} className="mt-4">
                <ol className="flex flex-col gap-1">
                  <li>
                    <a
                      href="#introduction"
                      className="flex min-h-10 items-center rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Introduction
                    </a>
                  </li>
                  {sections
                    .filter(
                      (section) => section.showInTableOfContents !== false
                    )
                    .map((section) => (
                      <li key={section.identifier}>
                        <a
                          href={`#${section.identifier}`}
                          className="flex min-h-10 items-center rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>
                            {section.tableOfContentsLabel ?? section.heading}
                          </span>
                        </a>
                      </li>
                    ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="min-w-0 text-base leading-7 text-muted-foreground">
            <section
              id="introduction"
              aria-labelledby="legal-document-heading"
              className="scroll-mt-28"
            >
              <h2
                id="legal-document-heading"
                className="text-2xl font-bold leading-tight text-foreground md:text-3xl"
              >
                {documentHeading}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Effective date: {effectiveDate}{" "}
                <span aria-hidden="true">·</span> Last updated: {lastUpdated}
              </p>
              <p className="mt-6">{introduction}</p>

              <div className="mt-8 rounded-2xl border border-primary/15 bg-primary/10 p-5 md:p-7">
                <h3 className="font-bold text-foreground">
                  {keyPointsHeading}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {keyPoints.map((keyPoint) => (
                    <li key={keyPoint} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                      />
                      <span>{keyPoint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {sections.map((section, sectionIndex) => (
              <section
                key={section.identifier}
                id={section.identifier}
                aria-labelledby={`${section.identifier}-heading`}
                className="scroll-mt-28"
              >
                <Separator className="my-8 md:my-10" />
                <h3
                  id={`${section.identifier}-heading`}
                  className="text-xl font-bold leading-tight text-foreground md:text-2xl"
                >
                  {sectionIndex + 1}. {section.heading}
                </h3>
                {(
                  section.content ?? [
                    ...(section.paragraphs ?? []).map((content) => ({
                      type: "paragraph" as const,
                      content,
                    })),
                    ...(section.bulletPoints
                      ? [
                          {
                            type: "bullet-list" as const,
                            items: section.bulletPoints,
                          },
                        ]
                      : []),
                  ]
                ).map((block, blockIndex) =>
                  block.type === "paragraph" ? (
                    <p
                      key={`${section.identifier}-paragraph-${blockIndex}`}
                      className="mt-4"
                    >
                      {renderLegalDocumentText(block.content)}
                    </p>
                  ) : (
                    <ul
                      key={`${section.identifier}-list-${blockIndex}`}
                      className="mt-4 flex flex-col gap-3"
                    >
                      {block.items.map((item, itemIndex) => (
                        <li
                          key={`${section.identifier}-bullet-${blockIndex}-${itemIndex}`}
                          className="flex gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                          />
                          <span>{renderLegalDocumentText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </section>
            ))}
          </article>
        </div>
      </MarketingContainer>
    </MarketingSection>
  );
}
