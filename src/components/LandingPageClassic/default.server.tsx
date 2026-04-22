import {
  AddResources,
  Area,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { LandingPageClassicProps } from "./types";
import classes from "./LandingPageClassic.module.css";

export default jahiaComponent(
  {
    componentType: "template",
    nodeType: "jnt:page",
    name: "landing-classic",
    displayName: "Landing Page — Classic",
  },
  (_props: LandingPageClassicProps) => {
    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <main className={classes.page}>
          {/* ── Hero ─────────────────────────────────────────────────────── */}
          <section className={classes.heroSection}>
            <Area name="hero" allowedNodeTypes={["ailp:heroBanner"]} numberOfItems={1} />
          </section>

          {/* ── Content Sections ─────────────────────────────────────────── */}
          <section className={classes.sectionsArea}>
            <div className={classes.sectionsWrapper}>
              <Area
                name="sections"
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
