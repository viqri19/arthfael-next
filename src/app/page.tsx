import { getContent } from "@/lib/content";
import { Header, Preloader, Cursor, BackToTop } from "@/components/site/chrome";
import { TextSlider } from "@/components/site/shared";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Portfolio } from "@/components/home/portfolio";
import { Offer } from "@/components/home/offer";
import { Solution } from "@/components/home/solution";
import { Team } from "@/components/home/team";
import { Testimonials } from "@/components/home/testimonials";
import { Clients } from "@/components/home/clients";
import { Contact } from "@/components/home/contact";
import { Footer } from "@/components/home/footer";
import { MotionInit } from "@/components/home/motion-init";

export const dynamic = "force-dynamic";

export default function Home() {
  const c = getContent();
  const s = c.settings;

  return (
    <>
      <Preloader />
      <Cursor />
      <Header instagram={s.instagram} />

      <Hero
        settings={s}
        stats={{ services: c.services.length, projects: c.projects.length, clients: c.clients.length }}
      />

      <About settings={s} />

      <TextSlider first="digital" second="portfolio" />
      <Portfolio projects={c.projects} />

      <Offer settings={s} services={c.services} />

      <Solution settings={s} solutions={c.solutions} solutionImages={c.solution_images} />

      <Team settings={s} team={c.team} />

      <TextSlider first="client's" second="testimonial" />
      <Testimonials testimonials={c.testimonials} />

      <Clients clients={c.clients} />

      <Contact settings={s} />

      <Footer settings={s} />

      <BackToTop />
      <MotionInit />
    </>
  );
}
