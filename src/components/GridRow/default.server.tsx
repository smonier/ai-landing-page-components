import {
  AddResources,
  buildModuleFileUrl,
  getChildNodes,
  jahiaComponent,
  Render,
} from "@jahia/javascript-modules-library";
import type { GridRowProps } from "./types";
import classes from "./GridRow.module.css";

export default jahiaComponent(
  {
    componentType: "view",
    nodeType: "ailp:gridRow",
    name: "default",
    displayName: "Grid Row",
  },
  (props: GridRowProps, { currentNode }) => {
    const columns = Number(props.columns ?? 2);
    const childNodes = getChildNodes(currentNode, -1, 0);

    return (
      <>
        <AddResources type="css" resources={buildModuleFileUrl("dist/assets/style.css")} />
        <div
          className={classes.gridRow}
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {childNodes.map((node) => (
            <div key={node.getIdentifier()} className={classes.cell}>
              <Render node={node} view="default" />
            </div>
          ))}
        </div>
      </>
    );
  },
);
