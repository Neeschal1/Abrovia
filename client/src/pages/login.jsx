import React from "react";
import Oauth from "../ui/login/oauth";
import ImageDetails from "../ui/login/imageDetails";

const Login = () => {
  return (
    <div className="w-full flex h-screen items-center justify-center flex-row">
      <Oauth />
      <ImageDetails />
    </div>
  );
};

export default Login;
