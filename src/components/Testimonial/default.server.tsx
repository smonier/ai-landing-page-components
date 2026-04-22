import {
  AddResources,
  buildModuleFileUrl,
  buildNodeUrl,
  jahiaComponent,
  server,
} from "@jahia/javascript-modules-library";
import type { JCRNodeWrapper } from "org.jahia.services.content";
import type { TestimonialProps } from "./types";
import classes from "./Testimonial.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:testimonial",
    name: "default",
    displayName: "Testimonial",
  },
  (props: TestimonialProps, { renderContext }) => {
    const { quote, authorName, authorRole, authorCompany, authorImage, authorImageAltText } = props;

    if (!quote || !authorName) return null;

    let avatarUrl = "";
    if (authorImage) {
      const img = authorImage as Record<string, unknown>;
      if (typeof img["getPath"] === "function") {
        server.render.addCacheDependency({ node: authorImage }, renderContext);
        avatarUrl = buildNodeUrl(authorImage as JCRNodeWrapper);
      } else if (typeof img["path"] === "string") {
        avatarUrl = `/files/default${img["path"]}`;
      }
    }

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <figure className={classes.testimonial}>
          {/* eslint-disable-next-line react/no-danger */}
          <blockquote className={classes.quote} dangerouslySetInnerHTML={{ __html: quote }} />
          <figcaption className={classes.author}>
            {avatarUrl && (
              <img
                src={avatarUrl}
                alt={authorImageAltText ?? authorName}
                className={classes.avatar}
                width={48}
                height={48}
              />
            )}
            <div className={classes.authorMeta}>
              <span className={classes.authorName}>{authorName}</span>
              {(authorRole || authorCompany) && (
                <span className={classes.authorDetail}>
                  {[authorRole, authorCompany].filter(Boolean).join(" · ")}
                </span>
              )}
            </div>
          </figcaption>
        </figure>
      </>
    );
  },
);
