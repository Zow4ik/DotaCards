import { useMemo, useState } from 'react';
import { BannedTray } from '../components/BannedTray';
import { BoardToolbar } from '../components/BoardToolbar';
import { DotaCard } from '../components/DotaCard';
import { EmptyState } from '../components/EmptyState';
import { FilterChips, type FilterOption } from '../components/FilterChips';
import { PageHeader } from '../components/PageHeader';
import { ITEM_IDS, items } from '../data';
import { useBans } from '../hooks/useBans';
import { imgUrl } from '../lib/cdn';

type CategoryFilter = 'all' | 'basic' | 'upgraded';

const CATEGORY_FILTERS: readonly FilterOption<CategoryFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'basic', label: 'Basic' },
  { value: 'upgraded', label: 'Upgraded' },
];

const CATEGORY_BADGE: Record<'basic' | 'upgraded', string> = {
  basic: 'Basic',
  upgraded: 'Upgraded',
};

export function ItemsPage() {
  const { banned, toggleBan, unban, clearBans } = useBans('items', ITEM_IDS);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (category === 'all' || item.category === category) &&
        (!q || item.name.toLowerCase().includes(q)),
    );
  }, [query, category]);

  const bannedCards = useMemo(
    () =>
      items
        .filter((item) => banned.has(item.key))
        .map((item) => ({ id: item.key, title: item.name, image: imgUrl(item.img) })),
    [banned],
  );

  return (
    <div className="page">
      <PageHeader
        eyebrow="Dota Cards · Draft Board"
        title="Items"
        description="The shop, card by card. Click an item to ban it, click it again to put it back on the board. Recipes and unpriced items are left out."
      />
      <BoardToolbar
        total={items.length}
        banned={banned.size}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search items…"
        onClear={clearBans}
        filters={
          <FilterChips
            label="Filter by item category"
            options={CATEGORY_FILTERS}
            value={category}
            onChange={setCategory}
          />
        }
      />
      <BannedTray items={bannedCards} onUnban={unban} onClear={clearBans} />
      {filtered.length > 0 ? (
        <div className="grid grid--dense">
          {filtered.map((item) => (
            <DotaCard
              key={item.key}
              title={item.name}
              subtitle={
                <span className="cost">
                  {item.cost.toLocaleString('en-US')}
                  <span className="cost__unit">gold</span>
                </span>
              }
              image={imgUrl(item.img)}
              imageAlt={item.name}
              variant="item"
              badge={CATEGORY_BADGE[item.category]}
              badgeTone={item.category}
              banned={banned.has(item.key)}
              onToggle={() => toggleBan(item.key)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No items match"
          hint="Try another name or switch the category filter."
        />
      )}
    </div>
  );
}
