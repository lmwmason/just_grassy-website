import Image from "next/image";
import Link from "next/link";
import {
  PrototypeBar,
  PLink,
  PFooter,
  FullIndex,
} from "@/components/prototypes/shared";
import { CopyEmail, PMenu } from "@/components/prototypes/interactions";
import { AtlasStage } from "@/components/prototypes/atlas";
export const metadata = {
  title: "C — Research Atlas",
  alternates: { canonical: "/preview/research-atlas" },
};
export default function Atlas() {
  return (
    <main id="main" className="p-page p-atlas">
      <PrototypeBar active="research-atlas" />
      <header className="a-nav">
        <Link href="/preview/research-atlas" className="p-logo">
          just_grassy<span> / atlas</span>
        </Link>
        <p>
          A FIELD GUIDE TO THE WORK
          <br />
          OF MUWON LEE
        </p>
        <div>
          <CopyEmail />
          <PMenu />
        </div>
      </header>
      <div className="a-introduction">
        <span className="p-mono">RESEARCHER. ENGINEER. AUTHOR.</span>
        <p>
          Follow the question.
          <br />
          <em>See where it leads.</em>
        </p>
        <span className="p-mono">
          AN INDEPENDENT PRACTICE
          <br />
          IN PHYSICAL & DIGITAL SYSTEMS
        </span>
      </div>
      <AtlasStage />
      <section className="a-note">
        <span className="p-mono">FROM THE RESEARCH NOTEBOOK</span>
        <h2>
          The useful result
          <br />
          isn’t always
          <br />
          <em>the expected one.</em>
        </h2>
        <div>
          <p>
            GES is my main research focus. Learned estimators achieved better
            offline fit than an analytical model, but that advantage did not
            translate into superior closed-loop control.
          </p>
          <p>
            Understanding the entire system matters more than winning one
            metric.
          </p>
          <PLink href="/research/drone-ground-effect">
            Methods, results & limitations
          </PLink>
        </div>
      </section>
      <section className="a-person">
        <Image
          src="/profile.jpg"
          alt="Muwon Lee, also known as just_grassy"
          width={700}
          height={700}
          sizes="(max-width:700px) 70vw, 300px"
        />
        <div>
          <span className="p-mono">THE PERSON, NOT JUST THE PROJECTS</span>
          <h2>
            A habit of
            <br />
            <em>looking closer.</em>
          </h2>
          <p>
            I’m Muwon Lee, an independent researcher and engineer at Chungbuk
            Science High School. I build across firmware, flight dynamics,
            robotics, and the written word.
          </p>
          <PLink href="/about">Read about the practice</PLink>
        </div>
      </section>
      <FullIndex />
      <PFooter />
    </main>
  );
}
