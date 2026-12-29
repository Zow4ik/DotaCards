import { useState, type ReactNode } from 'react';

interface DotaCardProps {
  title: string;
  subtitle?: ReactNode;
  image: string;
  imageAlt: string;
  variant: 'hero' | 'ability' | 'item';
  badge?: ReactNode;
  badgeTone?: string;
  banned: boolean;
  onToggle: () => void;
}

function CardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="card__fallback" aria-hidden="true">
        {alt.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

export function DotaCard({
  title,
  subtitle,
  image,
  imageAlt,
  variant,
  badge,
  badgeTone,
  banned,
  onToggle,
}: DotaCardProps) {
  return (
    <button
      type="button"
      className={`card card--${variant}${banned ? ' is-banned' : ''}`}
      aria-pressed={banned}
      aria-label={`${title} — ${banned ? 'banned, click to unban' : 'click to ban'}`}
      onClick={onToggle}
    >
      <span className="card__media">
        <CardImage src={image} alt={imageAlt} />
        {badge != null && (
          <span className={`card__badge${badgeTone ? ` badge--${badgeTone}` : ''}`}>{badge}</span>
        )}
        {banned && <span className="card__stamp">Banned</span>}
      </span>
      <span className="card__body">
        <span className="card__title">{title}</span>
        {subtitle != null && <span className="card__subtitle">{subtitle}</span>}
      </span>
    </button>
  );
}
