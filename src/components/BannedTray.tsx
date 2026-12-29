export interface BannedItem {
  id: string;
  title: string;
  image: string;
}

interface BannedTrayProps {
  items: BannedItem[];
  onUnban: (id: string) => void;
  onClear: () => void;
}

/** Yellow "Banned" tray, like the banned pile in the board game. */
export function BannedTray({ items, onUnban, onClear }: BannedTrayProps) {
  if (items.length === 0) return null;

  return (
    <section className="tray" aria-label="Banned cards">
      <header className="tray__head">
        <span className="tray__title">
          Banned <span className="tray__count">{items.length}</span>
        </span>
        <button type="button" className="tray__clear" onClick={onClear}>
          Clear all
        </button>
      </header>
      <ul className="tray__list">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="ban-chip"
              title={`Unban ${item.title}`}
              onClick={() => onUnban(item.id)}
            >
              <img src={item.image} alt="" loading="lazy" />
              <span className="ban-chip__name">{item.title}</span>
              <span className="ban-chip__x" aria-hidden="true">
                ×
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
