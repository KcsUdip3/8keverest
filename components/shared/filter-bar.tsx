interface FilterBarProps {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  /** Read out when the result changes. */
  status: string;
}

export function FilterBar({ label, options, value, onChange, status }: FilterBarProps) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
      <div role="group" aria-label={label} className="flex flex-wrap gap-x-6">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === value}
            onClick={() => onChange(option.id)}
            className="min-h-11 border-b-2 border-transparent text-lg text-bone-soft transition-colors hover:text-bone aria-pressed:border-ember aria-pressed:text-bone"
          >
            {option.label}
          </button>
        ))}
      </div>
      <p role="status" className="text-bone-soft">{status}</p>
    </div>
  );
}
