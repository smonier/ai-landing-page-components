import {
  AddResources,
  buildModuleFileUrl,
  buildNodeUrl,
  getChildNodes,
  jahiaComponent,
  Render,
  server,
} from "@jahia/javascript-modules-library";
import type { JCRNodeWrapper } from "org.jahia.services.content";
import type { HeroBannerProps } from "./types";
import classes from "./HeroBanner.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:heroBanner",
    name: "default",
    displayName: "Hero Banner",
  },
  (props: HeroBannerProps, { renderContext, currentNode }) => {
    const { headline, subheadline, backgroundImage, backgroundImageAltText } = props;

    let bgImageUrl = "";
    if (backgroundImage) {
      const bg = backgroundImage as Record<string, unknown>;
      if (typeof bg["getPath"] === "function") {
        server.render.addCacheDependency({ node: backgroundImage }, renderContext);
        bgImageUrl = buildNodeUrl(backgroundImage as JCRNodeWrapper);
      } else if (typeof bg["path"] === "string") {
        bgImageUrl = `/files/default${bg["path"]}`;
      }
    }

    const ctaNodes = getChildNodes(currentNode, -1, 0);

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <section
          className={classes.heroBanner}
          style={bgImageUrl ? { backgroundImage: `url(${bgImageUrl})` } : undefined}
        >
          <div className={classes.overlay}>
            <div className={classes.content}>
              {headline && <h1 className={classes.headline}>{headline}</h1>}
              {subheadline && <p className={classes.subheadline}>{subheadline}</p>}
              {ctaNodes.length > 0 && (
                <div className={classes.ctaGroup}>
                  {ctaNodes.map((node) => (
                    <Render key={node.getIdentifier()} node={node} view="default" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </>
    );
  },
);
