import Logo from "../assets/images/logo/pngLogo.png";

export const Brand = () => {
  return (
    <a
      href="/"
      className="flex flex-col items-center"
      aria-label="Abrovia Home"
    >
      <div className="flex h-14 w-14 items-center justify-center">
        <img
          src={Logo}
          alt="Abrovia Logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="mt-3 flex flex-col items-center leading-none">
        <div className="font-sans text-[24px] font-medium tracking-[-0.5px] text-black">
          Abrovia
        </div>
        <div className="mt-2 text-[10px] font-medium tracking-wide text-mutedtext">
          Your Study Abroad Partner
        </div>
      </div>
    </a>
  );
};
