/**
 * Primary navigation (PRD 3.2). Hrefs point at their final routes; some 404
 * until their build task lands (T05–T07). "Apply now" is rendered separately as
 * the primary action.
 */
export const PRIMARY_NAV = [
  {
    label: "Programme",
    href: "/programmes/digital-evangelism-and-christian-media",
  },
  { label: "Admissions", href: "/admissions" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const APPLY_HREF = "/apply";

/** Routes that sit over the navy hero, so the header starts transparent there. */
export function isDarkHeroRoute(pathname: string): boolean {
  return pathname === "/" || pathname.startsWith("/programmes/");
}
