import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMatches } from "../../../services/matches/matchesApi";
import CsvUniversityDetails from "../university/csvUniversityDetails";
import {
  BorderedButton,
  SmallDescription,
  Title,
} from "../../../components/componentsLayout";

const MatchDetails = () => {
  const { idx } = useParams();
  const [item, setItem] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getMatches().then(({ status, data }) => {
      if (!active) return;
      const found = status === 200 ? (data?.data || []) : [];
      const pick = found.find((m) => String(m.index) === String(idx));
      if (pick) setItem(pick);
      else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [idx]);

  if (failed) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Title text="Match not found" />
          <SmallDescription text="This match is no longer in your list." />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Back to Matches" navPath="/dashboard/matches" />
          </div>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col gap-5">
        <div className="h-72 animate-pulse rounded-3xl border border-border bg-surface" />
        <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
    );
  }

  return (
    <CsvUniversityDetails
      record={item.university}
      imageIndex={item.index}
      badge={`${item.similarity_percent}% Match`}
      backTo="/dashboard/matches"
      backLabel="Back to Matches"
    />
  );
};

export default MatchDetails;
