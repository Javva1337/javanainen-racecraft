import { SiteFrame, siteMetadata } from "@/components/SiteFrame";
export { viewport } from "@/components/SiteFrame";

export const metadata = siteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteFrame lang="en">{children}</SiteFrame>;
}
