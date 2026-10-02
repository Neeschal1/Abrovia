import ImageDetails from "../ui/auth/imageDetails";
import SignupOauth from "../ui/auth/signupOauth";

const Signup = () => {
  return (
    <main className="h-screen w-full bg-background">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <SignupOauth />
        <ImageDetails />
      </div>
    </main>
  );
};

export default Signup;
