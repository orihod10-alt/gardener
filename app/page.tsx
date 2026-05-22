import { LoadingScreen } from "@/components/LoadingScreen";
import { ScrollFix } from "@/components/ScrollFix";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { VideoBreak } from "@/components/VideoBreak";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/WhyUs";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollFix />
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <Services />
        <VideoBreak />
        <Testimonials />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
