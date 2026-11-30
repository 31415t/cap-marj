import type { Axe } from '../../data/contracts'

export interface HeroVisualProps {
  imageSrc: string
  srcSet?: string
  imageAlt: string
  axes: Axe[]
  imageWidth: number
  imageHeight: number
}

export function HeroVisual({
  imageSrc,
  srcSet,
  imageAlt,
  axes,
  imageWidth,
  imageHeight,
}: HeroVisualProps) {
  return (
    <div className="hero-visual relative isolate w-full">
      <div className="hero-visual__art relative aspect-16/10 overflow-hidden border border-bordure bg-seve">
        <img
          src={imageSrc}
          srcSet={srcSet}
          sizes="(min-width: 768px) 480px, calc(100vw - 2rem)"
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <span className="hero-visual__thumb-hole absolute" aria-hidden="true" />
      </div>
      <ul
        className="hero-visual__labels absolute inset-0 m-0 list-none p-0"
        aria-label="Axes du centre"
      >
        {axes.map((axis) => (
          <li
            key={axis.id}
            className="hero-axis-pill absolute inline-flex items-center justify-center whitespace-nowrap rounded-[var(--rayon-fiche)] bg-seve/70 px-[var(--e-3)] py-[var(--e-1)] text-petit font-semibold text-marine"
          >
            {axis.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
