import React from "react";
import { Calendar, CalendarDays, CalendarRange } from "lucide-react";

const timeRanges = [
  { id: "day", label: "每天", icon: Calendar, multiplier: 1 },
  { id: "week", label: "每周", icon: CalendarDays, multiplier: 7 },
  { id: "month", label: "每月", icon: CalendarRange, multiplier: 30 },
  { id: "year", label: "每年", icon: CalendarRange, multiplier: 365 },
];

const TimeRangeSelector = ({ timeRange, setTimeRange }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {timeRanges.map((range) => {
        const Icon = range.icon;
        const isSelected = timeRange === range.id;

        return (
          <button
            key={range.id}
            onClick={() => setTimeRange(range.id)}
            className={`
              relative p-5 rounded-2xl smooth-transition
              ${
                isSelected
                  ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105"
                  : "bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-lg"
              }
              border-2 ${isSelected ? "border-transparent" : "border-slate-200/50"}
              group
            `}
          >
            <div className="flex flex-col items-center space-y-2">
              <Icon
                className={`w-6 h-6 smooth-transition ${isSelected ? "scale-110" : "group-hover:scale-110"}`}
              />
              <span className="font-semibold text-sm">{range.label}</span>
            </div>

            {isSelected && (
              <div className="absolute -top-1 -right-1">
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default TimeRangeSelector;
