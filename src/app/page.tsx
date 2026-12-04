import { Hero } from "@/components/Hero";
import { CampaignCards } from "@/components/CampaignCard";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ContactCard } from "@/components/ContactCard";
import { LegalFooter } from "@/components/LegalFooter";
import { SectionLabel } from "@/components/SectionLabel";
import { PageViewTracker } from "@/components/PageViewTracker";
import { getLatestVideoId } from "@/lib/latestVideo";

export default async function Home() {
  const latestVideoId = await getLatestVideoId();

  return (
    <main className="min-h-screen bg-bg">
      <PageViewTracker />
      <Hero latestVideoId={latestVideoId} />

      <div className="relative z-10 mx-auto -mt-8 max-w-md rounded-t-[2.5rem] bg-bg pt-8 shadow-[0_-24px_60px_rgba(0,0,0,0.55)] sm:max-w-xl md:max-w-3xl">
        <div className="flex flex-col gap-10 px-5 pb-4 pt-2 sm:px-8">
          <section>
            <SectionLabel>Uitgelicht</SectionLabel>
            <CampaignCards />
          </section>

          <section>
            <SectionLabel>Links</SectionLabel>
            <ProjectGrid />
          </section>

          <section>
            <SectionLabel>Contact</SectionLabel>
            <ContactCard />
          </section>
        </div>

        <LegalFooter />
      </div>
    </main>
  );
}
