import React from "react";
import Oauth from "../ui/login/oauth";
import ImageDetails from "../ui/login/imageDetails";

const Login = () => {
  return (
    <main className="h-screen w-full bg-background">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        {/* Authentication Section */}
        <Oauth />

        {/* Image Section */}
        <ImageDetails />
      </div>
    </main>
  );
};

export default Login;