import { Fragment } from "react";
import { STATUS_LABELS, STATUS_ORDER } from "@/lib/constants";
import type { MenteeStatus } from "@/types";

type Props = {
  current: MenteeStatus | null | undefined;
};

export function StatusBar({ current }: Props) {
  const idx = current ? STATUS_ORDER.indexOf(current) : -1;

  return (
    <div className="w-full">
      {/* Desktop: horizontal pills with connecting lines */}
      <div className="hidden items-center sm:flex">
        {STATUS_ORDER.map((key, i) => {
          const done = idx >= i;
          const active = idx === i;
          return (
            <Fragment key={key}>
              {i > 0 && (
                <div
                  className={`h-px flex-1 transition-colors ${
                    done ? "bg-primary/30" : "bg-[#e5e7eb]"
                  }`}
                />
              )}
              <div
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#c9a84c] font-bold text-white shadow-sm"
                    : done
                      ? "bg-[#1e3a5f] text-white"
                      : "bg-[#f3f4f6] text-[#6b7280]"
                }`}
              >
                {STATUS_LABELS[key]}
              </div>
            </Fragment>
          );
        })}
      </div>

      {/* Mobile: vertical stack */}
      <div className="flex flex-col gap-2 sm:hidden">
        {STATUS_ORDER.map((key, i) => {
          const done = idx >= i;
          const active = idx === i;
          return (
            <div key={key} className="flex items-center gap-3">
              <div
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  active
                    ? "bg-[#c9a84c]"
                    : done
                      ? "bg-[#1e3a5f]"
                      : "bg-[#e5e7eb]"
                }`}
              />
              <span
                className={`text-sm ${
                  active
                    ? "font-bold text-[#1e3a5f]"
                    : done
                      ? "text-[#1e3a5f]/80"
                      : "text-[#6b7280]"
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
