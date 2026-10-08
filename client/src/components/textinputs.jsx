export const TextInputs = ({
  labelName,
  placeHolder,
  Value,
  changeEffect,
  type = "text",
}) => {
  return (
    <div className="w-full">
      <label className="mb-2 block text-xs font-semibold text-text">
        {labelName}
      </label>

      <input
        type={type}
        value={Value}
        onChange={changeEffect}
        placeholder={placeHolder}
        className="h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm font-regular text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </div>
  );
};

export const SelectOption = ({ label, value, onChange, options }) => (
  <div className="w-full">
    <label className="mb-2 block text-xs font-semibold text-text">
      {label}
    </label>

    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        className={`h-12 w-full cursor-pointer appearance-none rounded-xl border px-4 pr-11 text-sm font-regular outline-none transition
          ${
            value
              ? "border-border bg-primarylight/30 text-text"
              : "border-border bg-background text-mutedtext"
          }
          hover:border-primary/40
          focus:border-primary
          focus:bg-surface
          focus:ring-4
          focus:ring-primary/10
        `}
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mutedtext">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  </div>
);