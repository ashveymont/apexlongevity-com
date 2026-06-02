import { ApexHero } from "@/components/ui/apex-hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Protocols } from "@/components/sections/Protocols";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { IntakeForm } from "@/components/sections/IntakeForm";
import { DisclaimerBar } from "@/components/sections/DisclaimerBar";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-apex-white min-h-screen">
      <ApexHero />
      <TrustBar />
      <Problem />
      <Process />
      <Protocols />
      <About />
      <Testimonials />
      <FAQ />
      <IntakeForm />
      <DisclaimerBar />
      <Footer />
    </main>
  );
}
