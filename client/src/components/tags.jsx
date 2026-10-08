export const Tags = ({ bgcolor, tagText }) => {
  return (
    <div className={ `mb-6 inline-flex items-center gap-2 rounded-full bg-${bgcolor ? bgcolor : "bg-primarylight"} px-4 py-2 text-[11px] font-semibold text-primary sm:text-[12px] `}>
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
        <svg
          className="h-3 w-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c3 2 7 2 10 0v-5" />
        </svg>
      </span>
      <span>{tagText}</span>
    </div>
  );
};

export const NormalTags = ({ bgcolor, tagText }) => {
  return (
    <div className={`mb-6 inline-flex items-center gap-2 rounded-full bg-${bgcolor ? bgcolor : "bg-primarylight"} px-4 py-2 text-[11px] font-semibold text-primary sm:text-[12px]`}>
      <span>{tagText}</span>
    </div>
  );
};
