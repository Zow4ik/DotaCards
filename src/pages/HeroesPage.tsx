import { useMemo, useState } from 'react';
import { BannedTray } from '../components/BannedTray';
import { BoardToolbar } from '../components/BoardToolbar';
import { DotaCard } from '../components/DotaCard';
import { EmptyState } from '../components/EmptyState';
import { FilterChips } from '../components/FilterChips';
import { PageHeader } from '../components/PageHeader';
import { HERO_IDS, heroes } from '../data';
import { useBans } from '../hooks/useBans';
import { ATTR_BADGE, ATTR_FILTERS, type AttrFilter } from '../lib/attrs';
import { imgUrl } from '../lib/cdn';

export function HeroesPage() {
  const { banned, toggleBan, unban, clearBans } = useBans('heroes', HERO_IDS);
  const [query, setQuery] = useState('');
  const [attr, setAttr] = useState<AttrFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return heroes.filter(
      (hero) =>
        (attr === 'all' || hero.attr === attr) &&
        (!q || hero.localized_name.toLowerCase().includes(q)),
    );
  }, [query, attr]);

  const bannedCards = useMemo(
    () =>
      heroes
        .filter((hero) => banned.has(hero.name))
        .map((hero) => ({ id: hero.name, title: hero.localized_name, image: imgUrl(hero.img) })),
    [banned],
  );

  return (
    <div className="page">
      <PageHeader
        eyebrow="Dota Cards · Draft Board"
        title="Heroes"
        description="Click any hero card to mark it as banned. Click it again to lift the ban. Your bans are saved in this browser, so a refresh won't lose the draft."
      />
      <BoardToolbar
        total={heroes.length}
        banned={banned.size}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search heroes…"
        onClear={clearBans}
        filters={
          <FilterChips
            label="Filter by attribute"
            options={ATTR_FILTERS}
            value={attr}
            onChange={setAttr}
          />
        }
      />
      <BannedTray items={bannedCards} onUnban={unban} onClear={clearBans} />
      {filtered.length > 0 ? (
        <div className="grid">
          {filtered.map((hero) => (
            <DotaCard
              key={hero.name}
              title={hero.localized_name}
              subtitle={hero.roles.slice(0, 3).join(' · ')}
              image={imgUrl(hero.img)}
              imageAlt={hero.localized_name}
              variant="hero"
              badge={ATTR_BADGE[hero.attr]}
              badgeTone={hero.attr}
              banned={banned.has(hero.name)}
              onToggle={() => toggleBan(hero.name)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No heroes match"
          hint="Try another name or clear the attribute filter."
        />
      )}
    </div>
  );
}
