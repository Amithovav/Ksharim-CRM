import { STATUS_LABELS, STATUS_ORDER } from "@/lib/constants";
import type { MenteeStatus } from "@/types";

type Props = {
  current: MenteeStatus | null | undefined;
};

export function StatusBar({ current }: Props) {
  const idx = current ? STATUS_ORDER.indexOf(current) : -1;

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-1 sm:gap-0 sm:justify-between">
        {STATUS_ORDER.map((key, i) => {
          const done = idx >= i;
          const active = idx === i;
          return (
            <div
              key={key}
              className={`flex min-w-0 flex-1 flex-col items-center px-0.5 sm:px-1 ${
                i < STATUS_ORDER.length - 1
                  ? "sm:border-r sm:border-slate-200"
                  : ""
              }`}
            >
              <div
                className={`mb-1 h-2 w-full rounded-full transition-colors ${
                  done ? "bg-accent" : "bg-primary/12"
                } ${active ? "ring-2 ring-accent/80 ring-offset-2 ring-offset-white" : ""}`}
              />
              <span
                className={`text-center text-[10px] font-medium leading-tight sm:text-xs ${
                  active ? "text-primary" : "text-primary/55"
                }`}
              >
                {STATUS_LABELS[key]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
