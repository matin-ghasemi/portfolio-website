import Hero from "@/components/home/Hero";
import HomeResearchInterests from "@/components/home/HomeResearchInterests";
import HomeSelectedProjects from "@/components/home/HomeSelectedProjects";
import PageLayout from "@/components/layout/PageLayout";

export default function Home() {
  return (
    <PageLayout spacing="sections">
      <Hero />
      <HomeResearchInterests />
      <HomeSelectedProjects />
    </PageLayout>
  );
}
