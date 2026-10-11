import ImageDetails from "../ui/auth/imageDetails";
import Oauth from "../ui/auth/oauth";
import CookieConsent from "../ui/auth/cookieConsent";

const Continue = () => {
  return (
    <main className="h-screen w-full bg-background">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <Oauth />
        <ImageDetails />
      </div>
      <CookieConsent />
    </main>
  );
};

export default Continue;
