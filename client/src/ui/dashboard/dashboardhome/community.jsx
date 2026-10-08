import { PrimaryButton, SmallDescription, SubTitle } from "../../../components/componentsLayout";
import WhatsappQR from "../../../assets/images/whatsappQR.jpg";

const WhatsAppCommunity = () => {
  const whatsappLink = "https://chat.whatsapp.com/D1sfpchqR7dHPTTuMpX4pk"
  const handleJoinCommunity = () => {
    window.open(whatsappLink)
  }
  return (
    <section className="w-full rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 -mt-1  items-start gap-4">
          <div className="min-w-0 flex gap-6 flex-col">
            <div>
              <div className="flex items-center gap-2">
              <SubTitle text="Community" />
                <span className="rounded-full bg-primarylight px-2 py-0.5 text-[9px] font-semibold text-primary"></span>
              </div>
              <div className="flex -mt-4">
                <SmallDescription text=" Connect with fellow Nepali students, discuss universities,
                scholarships, applications, visas, and share your study-abroad
                experiences." />
              </div>
            </div>
            <div className="w-full mb-4 lg:w-[47%] lg:mb-0">
              <PrimaryButton action={handleJoinCommunity} btnText="Join WhatsApp Community" />
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-center sm:pr-2">
          <div className="rounded-xl border h-30 w-30 border-border bg-surface p-1">
            <img src={WhatsappQR} />
          </div>
          <div className="flex -mt-4">
            <SmallDescription text="Scan to join" />
          </div>
        </div>
      </div>
    </section>
  );
};
export default WhatsAppCommunity;
