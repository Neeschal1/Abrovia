import LoginOauth from "../ui/auth/loginOauth";
import ImageDetails from "../ui/auth/imageDetails";

const Login = () => {
  return (
    <main className="h-screen w-full bg-background">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <LoginOauth />
        <ImageDetails />
      </div>
    </main>
  );
};

export default Login;