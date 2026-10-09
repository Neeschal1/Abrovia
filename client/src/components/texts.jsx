export const BlackHeading = ({ text }) => {
  return (
    <h1
      className={`max-w-162.5 text-[44px] font-bold leading-[1.04] tracking-[-2px] text-text sm:text-[54px] md:text-[62px] lg:text-[64px] xl:text-[72px]`}
    >
      {text}
    </h1>
  );
};

export const BlueHeading = ({ text }) => {
  return (
    <h1
      className={`max-w-162.5 text-[44px] font-bold leading-[1.04] tracking-[-2px] text-primary sm:text-[54px] md:text-[62px] lg:text-[64px] xl:text-[72px]`}
    >
      {text}
    </h1>
  );
};

export const YellowHeading = ({ text }) => {
  return (
    <h1
      className={`max-w-162.5 text-[44px] font-bold leading-[1.04] tracking-[-2px] text-secondary sm:text-[54px] md:text-[62px] lg:text-[64px] xl:text-[72px]`}
    >
      {text}
    </h1>
  );
};

export const SubHeading = ({ text }) => {
  return (
    <h1
      className={`max-w-150 text-[32px] font-semibold leading-[1.04] tracking-[-2px] text-text sm:text-[54px] md:text-[62px] lg:text-[52px] xl:text-[72px]`}
    >
      {text}
    </h1>
  );
};

export const Title = ({ text }) => {
  return <h1 className="text-2xl font-bold text-text">{text}</h1>;
};

export const SubTitle = ({ text, color }) => {
  return <h1 className={`text-lg font-semibold text-${color ? color : "text"} sm:text-xl`}>{text}</h1>;
};


export const Description = ({ centeralign = "start", text }) => {
  return (
    <h1
      className="max-w-142.5 text-center lg:text-start text-[14px] font-regular leading-[1.8] text-mutedtext sm:text-[15px] md:text-[16px]"
      style={centeralign === "center" ? { textAlign: "center" } : undefined}
    >
      {text}
    </h1>
  );
};

export const SmallDescription = ({
  text,
  color = "mutedtext",
  size = 12,
}) => {
  const colorClasses = {
    mutedtext: "text-mutedtext",
    text: "text-text",
    primary: "text-primary",
    secondary: "text-secondary",
    success: "text-success",
    error: "text-error",
    white: "text-background"
  };

  return (
    <p
      className={`mt-5 text-start ${
        colorClasses[color] || "text-mutedtext"
      }`}
      style={{ fontSize: `${size}px` }}
    >
      {text}
    </p>
  );
};