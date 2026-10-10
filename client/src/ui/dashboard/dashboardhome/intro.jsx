import {
  Description,
  SmallDescription,
  SubHeading,
  Title,
} from "../../../components/componentsLayout";

const Intro = () => {
  const usersdata = JSON.parse(localStorage.getItem("userData") || "{}");
  return (
    <div className="flex items-start flex-col justify-start gap-2">
      <div className="flex flex-row gap-2 items-center">
        <Title text="Welcome back!" />
        <Title text={usersdata.fullName || "Scholar"} />
      </div>
      <div className="flex w-full -mt-8 items-start justify-start">
        <SmallDescription text="Plan Your Study Abroad Journey With Confidence" />
      </div>
    </div>
  );
};

export default Intro;
