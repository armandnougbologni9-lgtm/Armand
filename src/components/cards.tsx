import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { categories, type Project, type Service } from "@/lib/data";

export function CategoryTag({ category }: { category: keyof typeof categories }) {
  const { label, color } = categories[category];
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
      style={{ color, backgroundColor: `${color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex h-full flex-col rounded-[24px] border border-line bg-white p-7 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_20px_45px_-12px_color-mix(in_srgb,var(--color-primary)_18%,transparent)]">
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/5 bg-primary-soft text-primary transition-all duration-500 group-hover:rotate-6 group-hover:bg-primary group-hover:text-on-primary">
          <Icon size={24} />
        </div>
        <CategoryTag category={service.category} />
      </div>
      <h3 className="mt-6 font-heading text-[20px] font-bold leading-snug text-ink">{service.title}</h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-body">{service.description}</p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#374151]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
              <Check size={12} strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <div className="min-h-6 flex-1" />
      <div className="flex items-center justify-between border-t border-line-faint pt-5">
        <span className="text-[13px] font-bold text-ink">{service.price}</span>
        <Link
          href={`/contact?type=${service.category}`}
          aria-label={`Demander un devis : ${service.title}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition-all group-hover:bg-primary group-hover:text-on-primary"
        >
          <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-primary-soft via-surface-alt to-primary-cream/35 p-6 transition-colors duration-500 group-hover:from-primary-cream/50 sm:p-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
              Aperçu du projet
            </span>
            <div>
              <p className="font-heading text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                {project.title}
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-body">
                Capture réelle à ajouter
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="px-2 pb-2 pt-5">
        <div className="flex items-center justify-between gap-3">
          <CategoryTag category={project.category} />
          {project.url && <ArrowUpRight size={18} className="text-faint transition-all group-hover:rotate-45 group-hover:text-primary" />}
        </div>
        <h3 className="mt-4 font-heading text-[19px] font-bold leading-snug text-ink transition-colors group-hover:text-primary">{project.title}</h3>
        <p className="mt-1 text-[12px] font-semibold uppercase tracking-wider text-faint">{project.client}</p>
        <p className="mt-3 text-[14px] leading-relaxed text-body">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-lg bg-surface px-2.5 py-1 text-[11px] font-semibold text-body-alt">
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const className =
    "group block h-full rounded-[28px] border border-line bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-12px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir le projet ${project.title} dans un nouvel onglet`} className={className}>
      {content}
    </a>
  ) : (
    <article className={className}>{content}</article>
  );
}
