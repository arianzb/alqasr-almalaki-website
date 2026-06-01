"use client";

import Image from "next/image";
import { Icon, type IconName } from "./Icon";
import { useReveal } from "./Reveal";

export function ServiceCard({
  icon,
  image,
  title,
  desc,
  index = 0,
}: {
  icon: string;
  image: string;
  title: string;
  desc: string;
  index?: number;
}) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      data-reveal=""
      style={{ "--reveal-delay": `${(index % 3) * 0.08}s` } as React.CSSProperties}
      className={`group flex h-full flex-col border border-line bg-bg transition-colors duration-300 hover:border-accent ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="brand-photo object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <Icon name={icon as IconName} size={32} className="text-accent" />
        <h3 className="mt-5 font-display text-2xl">{title}</h3>
        <p className="mt-3 text-muted">{desc}</p>
      </div>
    </article>
  );
}
