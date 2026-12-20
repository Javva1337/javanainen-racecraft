import { SiteFrame, siteMetadata } from "@/components/SiteFrame";
export { viewport } from "@/components/SiteFrame";

export const metadata = siteMetadata("sv");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteFrame lang="sv">{children}</SiteFrame>;
}
