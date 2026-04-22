export interface CardProps {
  title?: string;
  content?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  ctaTarget?: "_self" | "_blank" | "_parent" | "_top";
  ctaVariant?: "primary" | "secondary" | "ghost";
}
