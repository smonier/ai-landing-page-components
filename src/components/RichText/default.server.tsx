import {
  AddResources,
  buildModuleFileUrl,
  jahiaComponent,
} from "@jahia/javascript-modules-library";
import type { RichTextProps } from "./types";
import classes from "./RichText.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:richText",
    name: "default",
    displayName: "Rich Text",
  },
  (props: RichTextProps) => {
    const { content } = props;

    if (!content) return null;

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        {/* eslint-disable-next-line react/no-danger */}
        <div className={classes.richText} dangerouslySetInnerHTML={{ __html: content }} />
      </>
    );
  },
);
