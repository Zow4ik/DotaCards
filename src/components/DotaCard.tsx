import { memo, useState } from 'react';

interface DotaCardProps {
  id: string;
  title: string;
  subtitle?: string;
  /** Small hero icon shown before the subtitle (used on the Skills board). */
  icon?: string;
  image: string;
  imageAlt: string;
  variant: 'hero' | 'ability' | 'item';
  badge?: string;
  badgeTone?: string;
  banned: boolean;
  onToggle: (id: string) => void;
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

/**
 * Memoized on purpose: only the card that was actually banned/unbanned
 * re-renders on click. All props are primitives, so React.memo is effective.
 */
export const DotaCard = memo(function DotaCard({
  id,
  title,
  subtitle,
  icon,
  image,
  imageAlt,
  variant,
  badge,
  badgeTone,
  banned,
  onToggle,
}: DotaCardProps) {
  const hasSubtitle = subtitle !== undefined || icon !== undefined;

  return (
    <button
      type="button"
      className={`card card--${variant}${banned ? ' is-banned' : ''}`}
      aria-pressed={banned}
      aria-label={`${title} — ${banned ? 'banned, click to unban' : 'click to ban'}`}
      onClick={() => onToggle(id)}
    >
      <span className="card__media">
        <CardImage src={image} alt={imageAlt} />
        {badge !== undefined && (
          <span className={`card__badge${badgeTone ? ` badge--${badgeTone}` : ''}`}>{badge}</span>
        )}
        {banned && <span className="card__stamp">Banned</span>}
      </span>
      <span className="card__body">
        <span className="card__title">{title}</span>
        {hasSubtitle && (
          <span className={`card__subtitle${variant === 'item' ? ' cost' : ''}`}>
            {icon !== undefined && <img className="hero-mini" src={icon} alt="" loading="lazy" />}
            {subtitle}
          </span>
        )}
      </span>
    </button>
  );
});
