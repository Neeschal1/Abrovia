import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../components/componentsLayout";
import dashboardPreview from "../../assets/images/dashboardPreview.png";

const DashboardVision = () => {
  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-start text-center">
          <Tags bgcolor="primarylight" tagText="Your Study Dashboard" />
          <div className="mb-2 flex flex-col items-start lg:flex-row gap-mid sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <BlackHeading text="Everything," />
            <div className="flex -mt-4">
                <BlueHeading text="in One Place :)" />
            </div>
          </div>
          <div className="w-full items-start">
            <Description text="Track universities, discover your best matches, manage applications, save opportunities, and plan your entire study abroad journey from one simple dashboard." />
          </div>
        </div>
        <div className="relative mt-7 sm:mt-8 lg:mt-10">
          <div className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl" />
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-[0_20px_60px_rgba(49,87,232,0.10)] sm:rounded-3xl sm:p-2.5">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={dashboardPreview}
                alt="Abrovia dashboard preview"
                loading="lazy"
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardVision;
