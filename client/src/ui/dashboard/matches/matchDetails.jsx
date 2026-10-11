import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { getMatches } from "../../../services/matches/matchesApi";
import { fetchUniversities, csvIdOf } from "../../../services/universities/universityCatalog";
import CsvUniversityDetails from "../university/csvUniversityDetails";
import {
  BorderedButton,
  SmallDescription,
  Title,
} from "../../../components/componentsLayout";

const MatchDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [record, setRecord] = useState(null);
  const [similarity, setSimilarity] = useState(
    location.state?.similarity ?? null
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    // 1) Catalog cache (flat and legacy-nested rows alike).
    // 2) Matches list (by id, then legacy index). One of these resolves no
    // matter which backend version is deployed.
    fetchUniversities().then((rows) => {
      if (!active) return;
      const found = rows.find((u) => csvIdOf(u.id) === Number(id));
      if (found?.record) {
        setRecord(found.record);
        if (location.state?.similarity == null) {
          pullSimilarity();
        }
        return;
      }
      getMatches().then(({ status, data }) => {
        if (!active) return;
        const match =
          status === 200
            ? (data?.data || []).find(
                (m) => String(m.id) === String(id) || String(m.index) === String(id)
              )
            : null;
        if (match?.university) {
          setRecord(match.university);
          if (match.similarity_percent != null) setSimilarity(match.similarity_percent);
        } else {
          setFailed(true);
        }
      });
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const pullSimilarity = () => {
    getMatches().then(({ status, data }) => {
      const match =
        status === 200
          ? (data?.data || []).find(
              (m) => String(m.id) === String(id) || String(m.index) === String(id)
            )
          : null;
      if (match?.similarity_percent != null) setSimilarity(match.similarity_percent);
    });
  };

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

  if (!record) {
    return (
      <div className="flex flex-col gap-5">
        <div className="h-72 animate-pulse rounded-3xl border border-border bg-surface" />
        <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
    );
  }

  return (
    <CsvUniversityDetails
      record={record}
      imageIndex={id}
      badge={similarity !== null ? `${similarity}% Match` : null}
      backTo="/dashboard/matches"
      backLabel="Back to Matches"
    />
  );
};

export default MatchDetails;
