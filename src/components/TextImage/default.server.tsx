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
import type { TextImageProps } from "./types";
import classes from "./TextImage.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:textImage",
    name: "default",
    displayName: "Text + Image",
  },
  (props: TextImageProps, { renderContext, currentNode }) => {
    const { title, text, image, imageAltText, imagePosition = "right" } = props;

    let imageUrl = "";
    if (image) {
      const img = image as Record<string, unknown>;
      if (typeof img["getPath"] === "function") {
        server.render.addCacheDependency({ node: image }, renderContext);
        imageUrl = buildNodeUrl(image as JCRNodeWrapper);
      } else if (typeof img["path"] === "string") {
        imageUrl = `/files/default${img["path"]}`;
      }
    }

    const ctaNodes = getChildNodes(currentNode, -1, 0);

    const textColumn = (
      <div className={classes.textColumn}>
        {title && <h2 className={classes.title}>{title}</h2>}
        {text && (
          /* eslint-disable-next-line react/no-danger */
          <div className={classes.body} dangerouslySetInnerHTML={{ __html: text }} />
        )}
        {ctaNodes.length > 0 && (
          <div className={classes.ctaGroup}>
            {ctaNodes.map((node) => (
              <Render key={node.getIdentifier()} node={node} view="default" />
            ))}
          </div>
        )}
      </div>
    );

    const imageColumn = imageUrl ? (
      <div className={classes.imageColumn}>
        <img src={imageUrl} alt={imageAltText ?? ""} className={classes.image} />
      </div>
    ) : null;

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <div
          className={`${classes.textImage} ${imagePosition === "left" ? classes.imageLeft : ""}`}
        >
          {imagePosition === "left" ? (
            <>
              {imageColumn}
              {textColumn}
            </>
          ) : (
            <>
              {textColumn}
              {imageColumn}
            </>
          )}
        </div>
      </>
    );
  },
);
