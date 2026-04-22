import {
  AddResources,
  Area,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { LandingPageSplitProps } from "./types";
import classes from "./LandingPageSplit.module.css";

export default jahiaComponent(
  {
    componentType: "template",
    nodeType: "jnt:page",
    name: "landing-split",
    displayName: "Landing Page — Split",
  },
  (_props: LandingPageSplitProps) => {
    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <main className={classes.page}>
          {/* ── Split Hero ───────────────────────────────────────────────── */}
          <section className={classes.splitHero}>
            {/* Left panel — 60 % — typically a HeroBanner fills this entirely */}
            <div className={classes.heroContent}>
              <Area
                name="heroContent"
                allowedNodeTypes={["ailp:heroBanner", "ailp:richText"]}
                numberOfItems={1}
              />
            </div>

            {/* Right panel — 40 % — dark accent panel for social proof */}
            <aside className={classes.heroSide}>
              <Area
                name="heroSide"
                allowedNodeTypes={["ailp:testimonial", "ailp:quote", "ailp:callToAction"]}
              />
            </aside>
          </section>

          {/* ── Body Content ─────────────────────────────────────────────── */}
          <section className={classes.bodySection}>
            <div className={classes.bodyWrapper}>
              <Area
                name="bodyContent"
                allowedNodeTypes={[
                  "ailp:richText",
                  "ailp:textImage",
                  "ailp:gridRow",
                  "ailp:card",
                  "ailp:testimonial",
                  "ailp:quote",
                  "ailp:callToAction",
                ]}
              />
            </div>
          </section>

          {/* ── CTA Banner ───────────────────────────────────────────────── */}
          <section className={classes.ctaSection}>
            <div className={classes.ctaWrapper}>
              <Area name="ctaBanner" allowedNodeTypes={["ailp:richText", "ailp:callToAction"]} />
            </div>
          </section>
        </main>
      </>
    );
  },
);
