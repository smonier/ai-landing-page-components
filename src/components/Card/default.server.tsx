import {
  AddResources,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { CardProps } from "./types";
import classes from "./Card.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:card",
    name: "default",
    displayName: "Card",
  },
  (props: CardProps) => {
    const { title, content, ctaLabel, ctaUrl, ctaTarget = "_self", ctaVariant = "primary" } = props;

    const hasCta = ctaLabel && ctaUrl;

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <article className={classes.card}>
          <div className={classes.body}>
            {title && <h3 className={classes.title}>{title}</h3>}
            {content && (
              /* eslint-disable-next-line react/no-danger */
              <div className={classes.content} dangerouslySetInnerHTML={{ __html: content }} />
            )}
          </div>
          {hasCta && (
            <footer className={classes.footer}>
              <a
                href={ctaUrl}
                target={ctaTarget}
                rel={ctaTarget === "_blank" ? "noopener noreferrer" : undefined}
                className={`${classes.cta} ${classes[ctaVariant]}`}
              >
                {ctaLabel}
                <span className={classes.arrow} aria-hidden="true">
                  →
                </span>
              </a>
            </footer>
          )}
        </article>
      </>
    );
  },
);
