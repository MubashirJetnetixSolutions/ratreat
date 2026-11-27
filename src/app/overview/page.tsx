"use client";

import React, { useState } from "react";
import {
  Calendar,
  UserSquare2,
  Contact,
  Home,
  Clock,
  X,
} from "lucide-react";

interface TimelineEvent {
  id: number;
  side: "left" | "right";
  day: string;
  month: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  hasThumbnails?: boolean;
  hasDetailButton?: boolean;
  hasReadMore?: boolean;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 1,
    side: "right",
    day: "25",
    month: "June",
    title: "Timeline Event One",
    description:
      "Perspitis unde omnis it voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae explicabo.",
    icon: Calendar,
  },
  {
    id: 2,
    side: "left",
    day: "25",
    month: "June",
    title: "Timeline Event two",
    description:
      "At vero eos dignissimos ducimus qui dolores chooses to enjoy pleasure that has no annoying.",
    icon: UserSquare2,
    hasThumbnails: true,
  },
  {
    id: 3,
    side: "right",
    day: "28",
    month: "Dec",
    title: "Timeline Event Three",
    description:
      "Vivamus ultrices lacus risus in tincidunt. Pellentesque habitant morbi tristique eget justo sit amet est varius mollis et quis nisi. Suspendisse potenti. Curabitur et nibh et malesuada fames ac turpis egestas.",
    icon: Contact,
  },
  {
    id: 4,
    side: "left",
    day: "25",
    month: "June",
    title: "Timeline Event Four",
    description:
      "Printing and typesetting industry. been the industry's scrambled it make a type specimen book.",
    icon: Home,
    hasDetailButton: true,
  },
  {
    id: 5,
    side: "right",
    day: "22",
    month: "July",
    title: "Timeline Event Five",
    description:
      "Excepteur, obcaecat, qui eaque non molestias eaque asperiores voluptatibus cupiditate non assumenda do ectus odit omnisque con is voluptatum Dili... Itaque, deserunt corporis vero ipsum nisi repellat...",
    icon: Clock,
    hasReadMore: true,
  },
  {
    id: 6,
    side: "left",
    day: "25",
    month: "June",
    title: "Timeline Event End",
    description:
      "Suspendisse tempor porttitor elit nec maximus. Sed suscipit, purus in convallis condimentum, risus ex pellentesque sapien, vel tempor arcu dolor ut est. Nam ac felis id lacus fermentum vel pharetra auctor.",
    icon: Home,
  },
];

export default function OverviewPage() {
  const [detailEvent, setDetailEvent] = useState<TimelineEvent | null>(null);
  const [expandedFive, setExpandedFive] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#EEF0F4] flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[#1E293B]">
          All Activities
        </h2>
        <span className="text-xs font-medium text-[#00A8B5] bg-[#E6F7F9] px-3 py-1 rounded-full">
          {TIMELINE_EVENTS.length} Milestones
        </span>
      </div>

      {/* Timeline Container */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#EEF0F4]">
        <div className="relative max-w-5xl mx-auto">
          {/* Center Vertical Line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-16 w-[2px] -translate-x-1/2 bg-[#00A8B5]/35" />

          {/* START Badge */}
          <div className="flex justify-center mb-8 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#00A8B5] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
              START
            </div>
          </div>

          {/* Timeline Items */}
          <div className="space-y-7">
            {TIMELINE_EVENTS.map((ev) => {
              const Icon = ev.icon;
              const isLeft = ev.side === "left";

              const CardBody = (
                <div className="relative bg-[#FAFBFD] border border-[#EEF0F4] rounded-xl p-4 hover:border-[#00A8B5]/40 transition-colors">
                  {/* Date Ribbon Badge */}
                  <div
                    className={`absolute -top-2 ${
                      isLeft ? "left-4" : "right-4"
                    } bg-[#00A8B5] text-white rounded-b-lg px-2.5 py-1 text-center leading-tight shadow-xs`}
                  >
                    <div className="text-[12px] font-bold">{ev.day}</div>
                    <div className="text-[9px] uppercase opacity-90">
                      {ev.month}
                    </div>
                  </div>

                  <div className={isLeft ? "text-right pt-2" : "text-left pt-2"}>
                    <h3 className="text-[13.5px] font-semibold text-[#1E293B]">
                      {ev.title}
                    </h3>
                    <p className="text-[11.5px] text-[#64748B] mt-1.5 leading-relaxed">
                      {ev.id === 5 && expandedFive
                        ? `${ev.description} Additional project inspection notes and roofing material verification completed on schedule.`
                        : ev.description}
                      {ev.hasReadMore && (
                        <button
                          type="button"
                          onClick={() => setExpandedFive((p) => !p)}
                          className="ml-1.5 text-[#00A8B5] font-medium hover:underline cursor-pointer"
                        >
                          {expandedFive ? "Show less" : "Read more"}
                        </button>
                      )}
                    </p>

                    {ev.hasThumbnails && (
                      <div className="flex items-center justify-end gap-2 mt-3">
                        <div className="w-12 h-9 rounded-lg bg-gradient-to-br from-[#F59E0B]/30 to-[#00A8B5]/30 border border-[#E2E8F0] flex items-center justify-center text-[10px] font-medium text-[#475569]">
                          Site 1
                        </div>
                        <div className="w-12 h-9 rounded-lg bg-gradient-to-br from-[#635BFF]/25 to-[#10B981]/25 border border-[#E2E8F0] flex items-center justify-center text-[10px] font-medium text-[#475569]">
                          Site 2
                        </div>
                      </div>
                    )}

                    {ev.hasDetailButton && (
                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setDetailEvent(ev)}
                          className="bg-[#00A8B5] hover:bg-[#00939F] text-white text-[11px] font-medium px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                        >
                          See more detail
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );

              return (
                <div
                  key={ev.id}
                  className="grid grid-cols-1 md:grid-cols-9 items-center gap-4 relative z-10"
                >
                  {/* Left Column */}
                  <div className="md:col-span-4">
                    {isLeft ? CardBody : null}
                  </div>

                  {/* Center Node */}
                  <div className="hidden md:flex md:col-span-1 justify-center items-center">
                    <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-full border border-[#00A8B5]/30">
                      <Icon className="w-3.5 h-3.5 text-[#00A8B5]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00A8B5]" />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="md:col-span-4">
                    {!isLeft ? CardBody : null}
                  </div>
                </div>
              );
            })}
          </div>

          {/* END Badge */}
          <div className="flex justify-center mt-8 relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#00A8B5] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
              END
            </div>
          </div>

          {/* Bottom Launch Card */}
          <div className="mt-4 flex justify-center">
            <div className="bg-[#FAFBFD] border border-[#EEF0F4] rounded-xl px-6 py-4 text-center max-w-sm">
              <h4 className="text-[13.5px] font-semibold text-[#1E293B]">
                Launched our company on 21 June 2021
              </h4>
              <p className="text-[11.5px] text-[#64748B] mt-1">
                Pellentesque sapien ut est.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {detailEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-[#1E293B]">
                {detailEvent.title}
              </h3>
              <button
                type="button"
                onClick={() => setDetailEvent(null)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-medium text-[#00A8B5] mb-2">
              {detailEvent.day} {detailEvent.month}
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              {detailEvent.description}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailEvent(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-[#00A8B5] text-white hover:bg-[#00939F] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
