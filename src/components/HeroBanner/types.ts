export interface HeroBannerProps {
  headline?: string;
  subheadline?: string;
  /** Weakreference to a jmix:image node — may be a JCR node object or a plain {path, uuid} object */
  backgroundImage?: unknown;
  backgroundImageAltText?: string;
}
