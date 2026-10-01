import { useNavigate } from "react-router-dom";

export const PrimaryButton = ({ btnText, navPath, action }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    if (navPath) {
      navigation(navPath);
      return;
    }

    if (action) {
      action();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="group cursor-pointer flex h-12 items-center justify-center gap-3 rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primarydark hover:shadow-md"
    >
      {btnText}
      <svg
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </button>
  );
};

export const BorderedButton = ({ btnText, navPath, action }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    if (navPath) {
      navigation(navPath);
      return;
    }

    if (action) {
      action();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex h-11 items-center justify-center cursor-pointer rounded-[20px] border border-border bg-white px-6 text-[14px] font-medium text-text transition-all duration-200 hover:border-primary hover:text-primary"
    >
      {btnText}
    </button>
  );
};
