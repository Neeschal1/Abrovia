import { useNavigate } from "react-router-dom";

const Cards = () => {
  const navigation = useNavigate();
  const CardDetails = [
    {
      id: 1,
      key: "Universities Saved",
      value: "5",
      color: "#EAF0FF",
      navigateTo: "/dashboard/saved",
    },
    {
      id: 2,
      key: "Applications",
      value: "4",
      color: "#FAD08D",
      navigateTo: "/dashboard/applications",
    },
    {
      id: 3,
      key: "Documents",
      value: "8/12",
      color: "#A3F3D2",
      navigateTo: "/dashboard/documents",
    },
    {
      id: 4,
      key: "Profile Completion",
      value: "82%",
      color: "#EAF0FF",
      navigateTo: "/dashboard/profile",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CardDetails.map((card) => (
        <button
          key={card.id}
          onClick={() => navigation(`${card.navigateTo}`)}
          style={{ backgroundColor: card.color }}
          className="flex h-30 cursor-pointer hover:shadow-sm duration-150 w-full flex-col rounded-2xl p-5 "
        >
          <p className="text-sm font-medium text-mutedtext">{card.key}</p>

          <h2 className="mt-2 text-2xl font-semibold text-text">
            {card.value}
          </h2>
        </button>
      ))}
    </div>
  );
};

export default Cards;
