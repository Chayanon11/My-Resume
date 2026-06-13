import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MiniMap } from "@/components/layout/MiniMap";
import { CommandCenter } from "@/components/command/CommandCenter";
import { HeroIdentity } from "@/components/hero/HeroIdentity";
import { About } from "@/components/sections/About";
import { CaseFiles } from "@/components/case/CaseFiles";
import { Experience } from "@/components/sections/Experience";
import { StackLedger } from "@/components/stack/StackLedger";
import { Interests } from "@/components/sections/Interests";
import { ContactDock } from "@/components/contact/ContactDock";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <MiniMap />
      <CommandCenter />
      <main>
        <HeroIdentity />
        <About />
        <CaseFiles />
        <Experience />
        <StackLedger />
        <Interests />
        <ContactDock />
      </main>
      <SiteFooter />
    </>
  );
}
