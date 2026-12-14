const COLORS = [
  '#FF3B30', '#FF9500', '#FFCC00', '#34C759',
  '#00C7BE', '#007AFF', '#5856D6', '#AF52DE',
  '#FF2D55', '#A2845E', '#8E8E93', '#111111',
  '#FFB3BA', '#BAFFC9', '#BAE1FF', '#FFF5BA'
];

export function ColorPalette({ selected, onSelect }: { selected: string; onSelect: (c: string) => void }) {
  return (
    <div className="palette" dir="rtl" aria-label="اختار لون">
      {COLORS.map(color => (
        <button
          key={color}
          type="button"
          className={`swatch ${selected === color ? 'selected' : ''}`}
          style={{ background: color }}
          onClick={() => onSelect(color)}
          aria-label={`اختيار اللون ${color}`}
          aria-pressed={selected === color}
        />
      ))}
    </div>
  );
}