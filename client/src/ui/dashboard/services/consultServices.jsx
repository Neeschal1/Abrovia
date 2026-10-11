import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock3, LockKeyhole, MapPin, MessageCircle } from "lucide-react";
import api from "../../../constants/api";
import { FALLBACK_MATCH_IMAGE } from "../../../constants/universityImages";
import {
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isProUser,
  refreshSubscription,
} from "../../../utils/subscription";
import {
  Description,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const ServiceImage = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed || !src ? FALLBACK_MATCH_IMAGE : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
};

const ServiceCard = ({ service }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
    <div className="relative h-40 shrink-0 overflow-hidden">
      <ServiceImage src={service.image_url} alt={service.provider_name} />
      <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
      {service.service_tag && (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-primary backdrop-blur-sm">
          {service.service_tag}
        </span>
      )}
      {service.availability && (
        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
          <Clock3 size={11} />
          {service.availability}
        </span>
      )}
    </div>
    <div className="flex flex-1 flex-col p-4">
      <SubTitle text={service.provider_name} />
      {service.address && (
        <div className="-mt-2 flex items-center gap-1">
          <MapPin size={13} className="mt-3 shrink-0 text-mutedtext" />
          <div className="flex -mt-2">
            <SmallDescription text={service.address} />
          </div>
        </div>
      )}
      {service.whatsapp_url ? (
        <a
          href={service.whatsapp_url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex h-11 items-center justify-center gap-2 rounded-[20px] bg-[#25D366] px-4 text-[12px] font-bold text-white shadow-sm transition hover:opacity-90"
        >
          <MessageCircle size={15} />
          Chat on WhatsApp
        </a>
      ) : null}
    </div>
  </article>
);

const LockedServices = () => {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden rounded-2xl border border-purple-600/30 bg-gradient-to-br from-purple-600/15 via-surface to-surface p-8 text-center shadow-sm sm:p-12">
      <div className="relative mt-4 flex justify-center">
        <Tags tagText="Pro Feature" />
      </div>
      <h2 className="relative text-2xl font-bold text-text sm:text-3xl">
        Consultants are <span className="text-purple-700">Pro-only</span>
      </h2>
      <p className="relative mx-auto mt-2 max-w-xl text-[13px] leading-6 text-mutedtext">
        Pro members can browse verified consultants and message them directly on
        WhatsApp.
      </p>
      <div className="relative mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => navigate("/dashboard/matched-universities")}
          className="flex h-12 cursor-pointer items-center gap-2 rounded-[20px] bg-gradient-to-r from-purple-600 to-purple-700 px-7 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
        >
          <LockKeyhole size={15} />
          Unlock with Pro
        </button>
      </div>
    </section>
  );
};

const ConsultServices = () => {
  const [subscription, setSubscription] = useState(getSubscription);
  const [services, setServices] = useState(null);

  useEffect(() => {
    const sync = () => setSubscription(getSubscription());
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    refreshSubscription();
    return () => {
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!isProUser(subscription)) return;
    let active = true;
    api
      .get("/services", { timeout: 60000 })
      .then((res) => {
        if (active) setServices(res.data?.data || []);
      })
      .catch(() => {
        if (active) setServices([]);
      });
    return () => {
      active = false;
    };
  }, [subscription.plan]);

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Consult Our" />
          <span className="text-2xl font-bold text-primary">Experts :)</span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription text="Verified consultants for visas, applications and guidance — message them directly." />
        </div>
      </div>

      {!isProUser(subscription) ? (
        <div className="mt-6">
          <LockedServices />
        </div>
      ) : services === null ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl border border-border bg-surface"
            />
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <SubTitle text="No consultants listed yet" />
          <div className="mx-auto mt-1 max-w-md">
            <SmallDescription text="Check back soon — new experts are added regularly." />
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ConsultServices;
