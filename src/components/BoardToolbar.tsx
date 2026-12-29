import type { ReactNode } from 'react';
import { SearchInput } from './SearchInput';
import { StatsRow } from './StatsRow';

interface BoardToolbarProps {
  total: number;
  banned: number;
  query: string;
  onQueryChange: (value: string) => void;
  searchPlaceholder: string;
  onClear: () => void;
  filters?: ReactNode;
}

export function BoardToolbar({
  total,
  banned,
  query,
  onQueryChange,
  searchPlaceholder,
  onClear,
  filters,
}: BoardToolbarProps) {
  return (
    <section className="toolbar" aria-label="Board controls">
      <StatsRow total={total} banned={banned} />
      <div className="toolbar__controls">
        <SearchInput value={query} onChange={onQueryChange} placeholder={searchPlaceholder} />
        <button type="button" className="btn btn--ghost" onClick={onClear} disabled={banned === 0}>
          Reset bans
        </button>
      </div>
      {filters}
    </section>
  );
}
