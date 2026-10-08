import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileCheck2, FileText } from "lucide-react";
import {
  Description,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const CHECKLIST = [
  { label: "Statement of Purpose (SOP)", hint: "Your story, goals and why this program" },
  { label: "Recommendation letters × 2", hint: "Academic or professional referees" },
  { label: "Academic transcripts", hint: "Attested mark sheets and degree proof" },
  { label: "Passport copy", hint: "Valid at least 6 months past intake" },
  { label: "English test score", hint: "IELTS, PTE, TOEFL or Duolingo" },
  { label: "Financial documents", hint: "Bank statements for I-20 and visa" },
];

const DocumentsHome = () => {
  const navigate = useNavigate();
  const [checked, setChecked] = useState([]);

  const toggle = (label) =>
    setChecked((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Documents" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your Document" />
          <span className="text-2xl font-bold text-primary">Checklist :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description
            text={`Tick off the essentials as you collect them — ${checked.length} of ${CHECKLIST.length} ready. A secure document vault is coming soon.`}
          />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primarylight text-primary">
            <FileText size={17} />
          </span>
          <SubTitle text="Application essentials" />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CHECKLIST.map((item) => {
            const done = checked.includes(item.label);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => toggle(item.label)}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 ${
                  done
                    ? "border-success/40 bg-success/5"
                    : "border-border bg-background hover:border-primary/40"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                    done ? "border-success bg-success text-white" : "border-border text-transparent"
                  }`}
                >
                  <FileCheck2 size={12} />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-text">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-mutedtext">
                    {item.hint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-primarylight">
          <div
            className="h-full rounded-full bg-success transition-all duration-500"
            style={{ width: `${Math.round((checked.length / CHECKLIST.length) * 100)}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-primarylight p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex -mt-4 flex-col">
          <SmallDescription
            size={16}
            color="text"
            text="Keep drafts and notes per document"
          />
          <div className="flex -mt-4">
            <SmallDescription text="Use Saved notes until the vault arrives." />
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("/dashboard/saved")}
          className="group flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-primary px-6 text-[13px] font-semibold text-white transition hover:bg-primarydark"
        >
          Open Saved Notes
          <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};

export default DocumentsHome;
