import { type ReactNode } from "react";

type CVEntryProps = {
  title: string;
  employer: string;
  date: string;
  children?: ReactNode;
};

export default function CVEntry(props: CVEntryProps) {
  return (
    <article className="mb-4 p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {props.title} — <span className="text-blue-600">{props.employer}</span>
        </h3>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {props.date}
        </span>
      </div>
      <div className="text-slate-700 dark:text-slate-300">{props.children}</div>
    </article>
  );
}