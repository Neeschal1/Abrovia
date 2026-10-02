import React from "react";
import LoginImage from "../../assets/images/auth.jpg";

const ImageDetails = () => {
  return (
    <section className="relative hidden h-screen w-9/12 lg:flex">
      <div
        className="h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${LoginImage})`,
        }}
      />
    </section>
  );
};

export default ImageDetails;