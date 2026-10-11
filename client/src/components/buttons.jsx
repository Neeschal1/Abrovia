import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider, fbProvider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import AuthUser from "../services/auth/authorize";
import { saveToken, saveRefreshToken } from "../utils/authToken";
import { getNotice, NOTICE_CHANGED_EVENT } from "../utils/notice";
import api from "../constants/api";

export const PrimaryButton = ({ btnText, navPath, action, busy = false, disabled = false }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    if (busy || disabled) return;
    if (navPath) {
      navigation(navPath);
      return;
    }

    if (action) {
      action();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={busy || disabled}
      className="group cursor-pointer flex h-12 items-center w-full justify-center gap-3 rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primarydark hover:shadow-md disabled:cursor-wait disabled:opacity-70"
    >
      {btnText}
      {busy ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : (
        <svg
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      )}
    </button>
  );
};

export const SecondaryButton = ({ btnText, navPath, action }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    if (navPath) {
      navigation(navPath);
      return;
    }

    if (action) {
      action();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="group cursor-pointer flex h-12 items-center w-full justify-center gap-3 rounded-[20px] bg-secondary px-7 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-secondarydark hover:shadow-md"
    >
      {btnText}
      <svg
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </button>
  );
};

export const BorderedButton = ({ btnText, navPath, action }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    if (navPath) {
      navigation(navPath);
      return;
    }

    if (action) {
      action();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex h-11 items-center justify-center cursor-pointer rounded-[20px] border border-border bg-surface px-6 text-[14px] font-medium text-text transition-all duration-200 hover:border-primary hover:text-primary"
    >
      {btnText}
    </button>
  );
};

export const OauthButton = ({ btnText = "Continue with Google" }) => {
  const navigation = useNavigate();
  const [busy, setBusy] = useState(false);
  const [consent, setConsentState] = useState(getNotice);

  useEffect(() => {
    const sync = () => setConsentState(getNotice());
    window.addEventListener(NOTICE_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(NOTICE_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const handleClick = async () => {
    if (busy) return;
    if (!consent) {
      alert("Please accept or reject cookies below to continue.");
      return;
    }
    setBusy(true);
    try {
      const response = await signInWithPopup(auth, googleProvider);
      const responseEmail = response.user.email;
      const responseFullName = response.user.displayName;
      const responsePhotoURL = response.user.photoURL;

      if (response.user.emailVerified !== true) {
        alert("Please verify your Google email first.");
        return;
      }

      const UsersOauthData = {
        email: responseEmail,
        fullName: responseFullName,
        photoURL: responsePhotoURL,
      };

      localStorage.setItem("userData", JSON.stringify(UsersOauthData));

      const { status, token, refreshToken } = await AuthUser(responseEmail, responseFullName)
      if (token) saveToken(token);
      if (refreshToken) saveRefreshToken(refreshToken);
      if (status === 200){
        navigation("/dashboard")
        return
      } else if (status === 201) {
        navigation("/profile-setup")
        return
      } else if (status === 0) {
        alert(
          "Cannot reach the Abrovia server. Start the backend, then try again."
        );
        return;
      } else {
        alert("Failed to authenticate. Try again!")
      }
    } catch (err) {
      console.error("Google sign-in failed:", err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="flex h-12 items-center w-full justify-center cursor-pointer rounded-[20px] border border-border bg-surface lg:w-full px-6 text-[14px] font-medium text-text transition-all duration-200 hover:shadow disabled:cursor-wait disabled:opacity-60 "
    >
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M21.35 12.23c0-.79-.07-1.55-.22-2.27H12v4.3h5.22a4.47 4.47 0 0 1-1.94 2.93v2.43h3.14c1.84-1.7 2.93-4.2 2.93-7.39Z"
        />

        <path
          fill="#34A853"
          d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.43c-.87.58-1.98.93-3.31.93-2.54 0-4.7-1.72-5.47-4.03H3.28v2.5A9.74 9.74 0 0 0 12 21.75Z"
        />

        <path
          fill="#FBBC05"
          d="M6.53 13.86a5.86 5.86 0 0 1 0-3.72v-2.5H3.28a9.74 9.74 0 0 0 0 8.72l3.25-2.5Z"
        />

        <path
          fill="#EA4335"
          d="M12 6.11c1.43 0 2.72.49 3.73 1.45l2.8-2.8C16.84 3.16 14.63 2.25 12 2.25a9.74 9.74 0 0 0-8.72 5.39l3.25 2.5C7.3 7.83 9.46 6.11 12 6.11Z"
        />
      </svg>

      <span>{busy ? "Connecting…" : btnText}</span>
    </button>
  );
};

export const TextualButton = ({ btnText, reference }) => {
  return (
    <a
      href={`${reference}`}
      className="font-semibold text-primary transition-colors hover:text-primarydark"
    >
      {btnText}
    </a>
  );
};

export const SmallTextualButton = ({ btnText, reference }) => {
  return (
    <a
      href={`${reference}`}
      className="items-center gap-1 text-[13px] font-semibold text-primary transition hover:text-primarydark sm:flex"
    >
      {btnText}
    </a>
  );
};

export const ProfileButton = ({ data }) => {
  const navigation = useNavigate();
  const handleClick = () => {
    navigation("/dashboard/profile");
  };
  // Google OAuth stores the photo under `photoURL` (see OauthButton).
  const photo = data?.photoURL || data?.imageURL;
  const name = data?.fullName || data?.name || "User";
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${name}'s profile`}
      className="flex h-11 cursor-pointer items-center gap-2 rounded-xl px-1.5 transition-colors hover:bg-primarylight"
    >
      {photo ? (
        <img
          src={photo}
          alt={name}
          referrerPolicy="no-referrer"
          className="h-9 w-9 rounded-full object-cover ring-2 ring-primary/25"
        />
      ) : (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primarylight text-sm font-semibold text-primary">
          {name?.charAt(0)?.toUpperCase() || "U"}
        </div>
      )}
    </button>
  );
};
