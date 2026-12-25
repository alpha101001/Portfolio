import type { ComponentType } from "react";
import type { DemoProps } from "./DemoFrame";
import LiveOrders from "./LiveOrders";
import RolesAndLanguages from "./RolesAndLanguages";
import SongPages from "./SongPages";

const demos: Record<string, ComponentType<DemoProps>> = {
  "shadhin-music": SongPages,
  "lynorg-erp": LiveOrders,
  "all-things-api": RolesAndLanguages,
};

/** A small working example of what a case study describes. It never shows the real product. */
const CaseStudyDemo = ({ slug, ...props }: DemoProps & { slug: string }) => {
  const Demo = demos[slug];
  return Demo ? <Demo {...props} /> : null;
};

export default CaseStudyDemo;
