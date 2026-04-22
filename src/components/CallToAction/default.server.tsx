import {
  AddResources,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { CallToActionProps } from "./types";
import classes from "./CallToAction.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:callToAction",
    name: "default",
    displayName: "Call To Action",
  },
  (props: CallToActionProps) => {
    const { label, url, target = "_self", styleVariant = "primary" } = props;

    if (!label || !url) return null;

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <a
          href={url}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className={`${classes.cta} ${classes[styleVariant]}`}
        >
          {label}
        </a>
      </>
    );
  },
);
