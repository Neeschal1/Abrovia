import React from "react";
import {
  Description,
  SubHeading,
  OauthButton,
  TextualButton,
  Brand,
} from "../../components/componentsLayout";

const SignupOauth = () => {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-background px-6 py-12 lg:w-1/2 lg:px-12">
      <div className="flex w-full max-w-107.5 flex-col items-center">
        <Brand />
        <div className="mt-14 flex w-full flex-col items-center">
          <SubHeading text="Welcome :)" />
          <div className="mt-0 flex flex-col items-center">
            <Description text="Create a new account in order to continue!" />
          </div>
          <div className="mt-8 w-full">
            <OauthButton btnText="Continue with Google" btnName="signup" />
          </div>
          <div className="my-7 flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[12px] font-medium text-mutedtext">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="flex w-full items-center justify-center gap-1">
            <Description text="Already have an account?" />
            <TextualButton btnText="Sign in" reference="/login" />
          </div>
        </div>
        <div className="mt-10 w-full">
          <p className="text-center text-[10px] lg:text-sm leading-6 text-mutedtext">
            By continuing, you agree to our{" "}
            <a
              href="/terms"
              className="font-regular underline"
            >
              Terms of Service
            </a>{" "}
            and<br/>
            <a
              href="/privacy"
              className="font-regular underline"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignupOauth;
