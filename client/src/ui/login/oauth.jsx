import React from "react";
import {
  Description,
  SubHeading,
  OauthButton,
  TextualButton,
  Brand,
} from "../../components/componentsLayout";

const Oauth = () => {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-background px-6 py-12 lg:w-1/2 lg:px-12">
      <div className="flex w-full max-w-107.5 flex-col items-center">
        <Brand />
        <div className="mt-14 flex w-full flex-col items-center">
          <SubHeading text="Welcome :)" />
          <div className="mt-0 flex flex-col items-center">
            <Description text="Login to your account in order to continue!" />
          </div>
          <div className="mt-8 w-full">
            <OauthButton btnText="Continue with Google" />
          </div>
          <div className="my-7 flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[12px] font-medium text-mutedtext">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="flex w-full items-center justify-center gap-1">
            <Description text="Don't have an account?" />
            <TextualButton btnText="Sign up" reference="/register" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Oauth;
