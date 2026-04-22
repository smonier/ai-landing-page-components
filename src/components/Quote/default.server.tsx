import {
  AddResources,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { QuoteProps } from "./types";
import classes from "./Quote.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:quote",
    name: "default",
    displayName: "Quote",
  },
  (props: QuoteProps) => {
    const { text, attribution, variant = "block" } = props;

    if (!text) return null;

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <blockquote className={`${classes.quote} ${classes[variant]}`}>
          <p className={classes.text}>{text}</p>
          {attribution && <footer className={classes.attribution}>— {attribution}</footer>}
        </blockquote>
      </>
    );
  },
);
