import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { TechLogo } from "@/components/ui/primitives";
import { techIconUrl } from "@/lib/data";
import { site } from "@/lib/site";

const socials = [
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
];

const floatingTechnologies = [
  { name: "WordPress", icon: "wordpress", color: "21759B", position: "left-[5%] top-[50%]" },
  { name: "React", icon: "react", color: "61DAFB", position: "right-[5%] top-[57%]" },
  { name: "Supabase", icon: "supabase", color: "3ECF8E", position: "left-[5%] bottom-[22%]" },
  { name: "Node.js", icon: "nodedotjs", color: "339933", position: "right-[5%] bottom-[10%]" },
] as const;

export function Hero() {
  return (
    <>
      <HeroMobile />
      <HeroDesktop />
    </>
  );
}

function HeroDesktop() {
  return (
    <section className="mx-auto hidden w-full px-4 py-8 md:block md:px-6">
      <div className="relative mx-auto grid min-h-[620px] max-w-[1240px] overflow-hidden rounded-[36px] border border-line bg-white shadow-[0_20px_60px_-40px_rgba(18,34,31,0.28)] md:h-[680px] md:grid-cols-[1.05fr_.95fr] lg:h-[740px]">
        <div className="relative z-10 flex flex-col justify-between p-10 md:p-12 lg:p-16">
          <div className="max-w-[620px]">
            <span className="hero-intro hero-intro--1 inline-flex rounded-full border border-primary/15 bg-primary-soft px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              {site.fullName}
            </span>
            <h1 className="hero-intro hero-intro--2 mt-8 font-heading text-5xl font-extrabold leading-[1.08] tracking-tight text-ink lg:text-6xl">
              {site.role}
            </h1>
            <p className="hero-intro hero-intro--3 mt-6 max-w-lg text-base leading-relaxed text-body lg:text-lg">
              {site.mission}
            </p>
            <Link
              href="/contact"
              className="hero-intro hero-intro--4 group mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-primary px-7 font-bold text-on-primary shadow-lg shadow-primary/15 transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Discutons de votre projet
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div className="flex gap-3">
              <HeroStat label="Projets" value={`${site.stats.projects}`} />
              <HeroStat label="Expérience" value={site.stats.years === 1 ? "1 an" : `${site.stats.years} ans`} />
            </div>
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-primary transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden bg-white md:min-h-0">
          <div aria-hidden className="hero-portrait-halo absolute inset-4 rounded-[28px]" />
          <div className="hero-portrait-enter absolute inset-4 overflow-hidden rounded-[28px] bg-transparent">
            <Image
              src={site.photos.desktop}
              alt={`${site.fullName}, ${site.role.toLowerCase()}`}
              fill
              loading="eager"
              sizes="(max-width: 1240px) 45vw, 560px"
              className="object-contain object-center"
            />
          </div>
          <FloatingTechLogos />
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[136px] rounded-2xl border border-line-soft bg-surface px-4 py-3">
      <span className="text-[10px] font-bold uppercase tracking-widest text-body">{label}</span>
      <div className="mt-1 font-heading text-2xl font-extrabold text-primary">{value}</div>
    </div>
  );
}

function HeroMobile() {
  return (
    <section className="block px-5 pb-10 pt-5 md:hidden">
      <div className="mx-auto max-w-[440px]">
        <p className="hero-intro hero-intro--1 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          {site.fullName}
        </p>
        <h1 className="hero-intro hero-intro--2 mt-3 text-center font-heading text-[clamp(2rem,8vw,2.7rem)] font-extrabold leading-[1.08] tracking-tight text-ink">
          {site.role}
        </h1>
        <p className="hero-intro hero-intro--3 mx-auto mt-4 max-w-[380px] text-center text-sm leading-relaxed text-body">
          {site.mission}
        </p>

        <div className="relative mx-auto mt-7 aspect-[7/10] w-full max-w-[360px] overflow-visible rounded-[30px] bg-white">
          <div aria-hidden className="hero-portrait-halo absolute inset-0 rounded-[30px]" />
          <div className="hero-portrait-enter absolute inset-0 overflow-hidden rounded-[30px] bg-transparent">
            <Image
              src={site.photos.mobile}
              alt={`${site.fullName}, ${site.role.toLowerCase()}`}
              fill
              loading="eager"
              sizes="(max-width: 440px) 90vw, 360px"
              className="object-contain object-center"
            />
          </div>
          <FloatingTechLogos />
        </div>

        <div className="mt-7 flex flex-col items-center gap-5">
          <Link
            href="/contact"
            className="hero-intro hero-intro--4 group inline-flex min-h-14 items-center gap-3 rounded-full bg-primary px-7 font-bold text-on-primary shadow-lg shadow-primary/15 transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Discutons de votre projet
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="flex gap-3">
            <MobileStat label="Projets" value={`${site.stats.projects}`} />
            <MobileStat label="Expérience" value={site.stats.years === 1 ? "1 an" : `${site.stats.years} ans`} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[130px] rounded-2xl border border-line-soft bg-surface px-4 py-3">
      <span className="text-[10px] font-bold uppercase tracking-widest text-body">{label}</span>
      <div className="mt-0.5 font-heading text-2xl font-extrabold text-ink">{value}</div>
    </div>
  );
}

function FloatingTechLogos() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {floatingTechnologies.map(({ name, icon, color, position }, index) => (
        <span
          key={name}
          className={`tech-float absolute flex h-10 w-10 items-center justify-center rounded-full border border-line-soft bg-white shadow-[0_8px_24px_rgba(18,34,31,0.14)] md:h-12 md:w-12 ${position}`}
          style={{ animationDelay: `${index * 0.6}s` }}
        >
          <TechLogo src={techIconUrl(icon, color)} alt={name} className="h-5 w-5 md:h-6 md:w-6" />
        </span>
      ))}
    </div>
  );
}
