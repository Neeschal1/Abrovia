import {
  Description,
  SubHeading,
  OauthButton,
  Brand,
  BlueHeading,
} from "../../components/componentsLayout";

const Oauth = () => {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-background px-6 py-12 lg:w-1/2 lg:px-12">
      <div className="flex w-full max-w-107.5 flex-col items-center">
        <Brand />
        <div className="mt-10 flex w-full flex-col items-center gap-mid">
          <div className="flex flex-row gap-2 items-center justify-center">
            <SubHeading text="Welcome" />
          <BlueHeading text=" :)" />
          </div>
          <div className="mt-0 flex flex-col items-center">
            <Description centeralign="center" text="Your journey abroad starts here. Sign in to turn your dreams into reality." />
          </div>
          <div className="mt-8 w-full">
            <OauthButton btnText="Continue with Google" btnName="signup" />
          </div>
        </div>
        <div className="mt-10 w-full">
          <p className="text-center text-[10px] lg:text-sm leading-6 text-mutedtext">
            By continuing, you agree to our{" "}
            <a href="/terms-and-conditions" className="font-regular underline hover:text-primary duration-200">
              Terms of Service
            </a>{" "}
            and
            <br />
            <a href="/privacy-policies" className="font-regular hover:text-primary duration-200 underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default Oauth;
