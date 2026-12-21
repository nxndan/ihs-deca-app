import { HeroVideo } from "@/components/home/hero-video";
import { TypeLoop } from "@/components/home/type-loop";

const TITLES = [
  "IHS DECA",
  "26-27 District 7 Chapter of the Year",
  "Gold certified School-Based Enterprise",
];

export default function Home() {
  return (
    <section className="relative left-1/2 -mb-12 -mt-12 grid h-[calc(100svh-4rem)] min-h-[28rem] w-screen -translate-x-1/2 place-items-center overflow-hidden sm:-mb-16 sm:-mt-16">
      <HeroVideo />
      <h1 className="hero-title relative z-10 mx-auto flex min-h-[3em] max-w-[16ch] items-center justify-center px-5 text-center text-[clamp(3rem,10.5vw,9.5rem)]">
        <TypeLoop phrases={TITLES} />
      </h1>
    </section>
  );
}
