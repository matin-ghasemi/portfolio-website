import { pageMetadata } from "@/lib/metadata";
import { content } from "@/lib/content";
import Hero from "@/components/home/Hero";
import { HomeCareer, HomePublications, HomeRemainingBackground } from "@/components/home/HomeBackground";
import HomeSelectedProjects from "@/components/home/HomeSelectedProjects";
import HomeResearchInterests from "@/components/home/HomeResearchInterests";
import HomeContentFlow from "@/components/home/HomeContentFlow";
import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  ...pageMetadata("/", content.profile.name, content.profile.description),
  title: { absolute: content.profile.name },
};

export default function Home() {
  return (
    <PageLayout spacing="sections">
      <Hero />
      <HomeContentFlow>
        <HomeResearchInterests />
        <HomeCareer />
        <HomePublications />
        <HomeSelectedProjects />
        <HomeRemainingBackground />
      </HomeContentFlow>
    </PageLayout>
  );
}
