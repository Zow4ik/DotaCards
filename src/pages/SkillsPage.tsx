import { useMemo, useState } from 'react';
import { BannedTray } from '../components/BannedTray';
import { BoardToolbar } from '../components/BoardToolbar';
import { DotaCard } from '../components/DotaCard';
import { EmptyState } from '../components/EmptyState';
import { FilterChips } from '../components/FilterChips';
import { PageHeader } from '../components/PageHeader';
import { ABILITY_IDS, abilities } from '../data';
import { useBans } from '../hooks/useBans';
import { ATTR_BADGE, ATTR_FILTERS, type AttrFilter } from '../lib/attrs';
import { heroIconUrl, imgUrl } from '../lib/cdn';

export function SkillsPage() {
  const { banned, toggleBan, unban, clearBans } = useBans('skills', ABILITY_IDS);
  const [query, setQuery] = useState('');
  const [attr, setAttr] = useState<AttrFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return abilities.filter(
      (ability) =>
        (attr === 'all' || ability.heroAttr === attr) &&
        (!q ||
          ability.name.toLowerCase().includes(q) ||
          ability.heroName.toLowerCase().includes(q)),
    );
  }, [query, attr]);

  const bannedCards = useMemo(
    () =>
      abilities
        .filter((ability) => banned.has(ability.key))
        .map((ability) => ({ id: ability.key, title: ability.name, image: imgUrl(ability.img) })),
    [banned],
  );

  return (
    <div className="page">
      <PageHeader
        eyebrow="Dota Cards · Draft Board"
        title="Skills"
        description="Every hero ability in the game. Click a card to ban the skill, click again to unban it. Use the attribute filter to narrow the board down to one hero group."
      />
      <BoardToolbar
        total={abilities.length}
        banned={banned.size}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search skills or heroes…"
        onClear={clearBans}
        filters={
          <FilterChips
            label="Filter by hero attribute"
            options={ATTR_FILTERS}
            value={attr}
            onChange={setAttr}
          />
        }
      />
      <BannedTray items={bannedCards} onUnban={unban} onClear={clearBans} />
      {filtered.length > 0 ? (
        <div className="grid grid--dense">
          {filtered.map((ability) => (
            <DotaCard
              key={ability.key}
              title={ability.name}
              subtitle={
                <>
                  <img
                    className="hero-mini"
                    src={heroIconUrl(ability.hero)}
                    alt=""
                    loading="lazy"
                  />
                  {ability.heroName}
                </>
              }
              image={imgUrl(ability.img)}
              imageAlt={ability.name}
              variant="ability"
              badge={ATTR_BADGE[ability.heroAttr]}
              badgeTone={ability.heroAttr}
              banned={banned.has(ability.key)}
              onToggle={() => toggleBan(ability.key)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No skills match"
          hint="Try a different ability or hero name."
        />
      )}
    </div>
  );
}
