import React from "react";
import { Calendar, Clock, Hourglass, Timer } from "lucide-react";

const ResultDisplay = ({ result }) => {
  if (!result) return null;

  const {
    days,
    hours,
    minutes,
    seconds,
    years,
    months,
    remainingDays,
    remainingHours,
    remainingMinutes,
  } = result;

  return (
    <div className="space-y-6 animate-scale-in">
      {/* 主要结果 - 天数 */}
      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-center mb-3">
          <Calendar className="w-8 h-8 mr-3" />
          <h2 className="text-2xl font-bold">时间间隔</h2>
        </div>
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">{days}</div>
          <div className="text-xl opacity-90">天</div>
        </div>
      </div>

      {/* 详细分解 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center border-2 border-blue-200">
          <div className="text-3xl font-bold text-blue-600 mb-1">{years}</div>
          <div className="text-sm text-slate-600 font-medium">年</div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-4 text-center border-2 border-cyan-200">
          <div className="text-3xl font-bold text-cyan-600 mb-1">{months}</div>
          <div className="text-sm text-slate-600 font-medium">月</div>
        </div>

        <div className="bg-gradient-to-br from-sky-50 to-sky-100 rounded-xl p-4 text-center border-2 border-sky-200">
          <div className="text-3xl font-bold text-sky-600 mb-1">
            {remainingDays}
          </div>
          <div className="text-sm text-slate-600 font-medium">日</div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 text-center border-2 border-indigo-200">
          <div className="text-3xl font-bold text-indigo-600 mb-1">
            {remainingHours}
          </div>
          <div className="text-sm text-slate-600 font-medium">小时</div>
        </div>
      </div>

      {/* 其他单位换算 */}
      <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-slate-700 mb-4 flex items-center">
          <Hourglass className="w-5 h-5 mr-2 text-slate-500" />
          换算为其他单位
        </h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-blue-500 mr-3" />
              <span className="text-slate-600 font-medium">小时</span>
            </div>
            <span className="text-xl font-bold text-slate-800">
              {hours.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center">
              <Timer className="w-5 h-5 text-cyan-500 mr-3" />
              <span className="text-slate-600 font-medium">分钟</span>
            </div>
            <span className="text-xl font-bold text-slate-800">
              {minutes.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
            <div className="flex items-center">
              <Hourglass className="w-5 h-5 text-indigo-500 mr-3" />
              <span className="text-slate-600 font-medium">秒</span>
            </div>
            <span className="text-xl font-bold text-slate-800">
              {seconds.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* 人性化描述 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
        <p className="text-center text-slate-700 text-lg leading-relaxed">
          {years > 0 && (
            <>
              <span className="font-bold text-blue-600">{years}</span> 年
            </>
          )}
          {months > 0 && (
            <>
              <span className="font-bold text-cyan-600"> {months}</span> 个月
            </>
          )}
          {remainingDays > 0 && (
            <>
              <span className="font-bold text-sky-600"> {remainingDays}</span>{" "}
              天
            </>
          )}
          {remainingHours > 0 && (
            <>
              <span className="font-bold text-indigo-600">
                {" "}
                {remainingHours}
              </span>{" "}
              小时
            </>
          )}
          {remainingMinutes > 0 && (
            <>
              <span className="font-bold text-purple-600">
                {" "}
                {remainingMinutes}
              </span>{" "}
              分钟
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default ResultDisplay;
