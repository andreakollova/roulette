interface InputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  label?: string;
}

export function Input({ value, onChange, placeholder, label }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium tracking-label uppercase" style={{ color: '#777D73' }}>
          {label}
        </label>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-12 px-4 rounded-lg border text-[15px] outline-none transition-colors focus:border-[#123B28]"
        style={{ borderColor: '#E5E0D7', color: '#172B20' }}
      />
    </div>
  );
}
