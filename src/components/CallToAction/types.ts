export interface CallToActionProps {
  label?: string;
  url?: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
  styleVariant?: "primary" | "secondary" | "ghost";
}
