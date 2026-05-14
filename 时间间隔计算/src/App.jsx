import React, { useState } from "react";
import {
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import DatePicker, { registerLocale } from "react-datepicker";
import zhCN from "date-fns/locale/zh-CN";
import "react-datepicker/dist/react-datepicker.css";
import ResultDisplay from "./components/ResultDisplay";

// 注册中文语言包
registerLocale("zh-CN", zhCN);

// 自定义日历头部组件
const CustomHeader = ({
  date,
  decreaseMonth,
  increaseMonth,
  decreaseYear,
  increaseYear,
  prevMonthButtonDisabled,
  nextMonthButtonDisabled,
}) => {
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const yearPickerRef = React.useRef(null);

  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();

  const months = [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月",
  ];

  // 生成年份列表（当前年份前后50年）
  const years = Array.from({ length: 101 }, (_, i) => currentYear - 50 + i);

  // 当年份选择器打开时，立即定位到当前年份
  React.useEffect(() => {
    if (showYearPicker && yearPickerRef.current) {
      const currentYearButton = yearPickerRef.current.querySelector(
        `[data-year="${currentYear}"]`,
      );
      if (currentYearButton) {
        currentYearButton.scrollIntoView({
          behavior: "auto",
          block: "center",
        });
      }
    }
  }, [showYearPicker, currentYear]);

  return (
    <div className="relative">
      {/* 默认头部 */}
      {!showYearPicker && !showMonthPicker && (
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={decreaseMonth}
            disabled={prevMonthButtonDisabled}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowYearPicker(true)}
              className="px-3 py-1 hover:bg-white/20 rounded-lg transition-colors text-white font-semibold"
            >
              {currentYear}年
            </button>
            <button
              onClick={() => setShowMonthPicker(true)}
              className="px-3 py-1 hover:bg-white/20 rounded-lg transition-colors text-white font-semibold"
            >
              {months[currentMonth]}
            </button>
          </div>

          <button
            onClick={increaseMonth}
            disabled={nextMonthButtonDisabled}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      )}

      {/* 年份选择器 */}
      {showYearPicker && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-t-2xl z-10">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
            <button
              onClick={() => setShowYearPicker(false)}
              className="text-white font-medium hover:bg-white/20 px-3 py-1 rounded-lg transition-colors"
            >
              取消
            </button>
            <span className="text-white font-semibold">选择年份</span>
            <div className="w-12"></div>
          </div>
          <div
            ref={yearPickerRef}
            className="grid grid-cols-4 gap-2 p-4 max-h-64 overflow-y-auto custom-scrollbar"
          >
            {years.map((year) => (
              <button
                key={year}
                data-year={year}
                onClick={() => {
                  const newDate = new Date(date);
                  newDate.setFullYear(year);
                  if (year < currentYear) {
                    decreaseYear();
                  } else if (year > currentYear) {
                    increaseYear();
                  }
                  // 直接设置年份
                  const diff = year - currentYear;
                  for (let i = 0; i < Math.abs(diff); i++) {
                    if (diff > 0) increaseYear();
                    else decreaseYear();
                  }
                  setShowYearPicker(false);
                }}
                className={`py-2 px-3 rounded-lg font-medium transition-colors ${
                  year === currentYear
                    ? "bg-white text-blue-600 font-bold"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 月份选择器 */}
      {showMonthPicker && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-t-2xl z-10">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
            <button
              onClick={() => setShowMonthPicker(false)}
              className="text-white font-medium hover:bg-white/20 px-3 py-1 rounded-lg transition-colors"
            >
              取消
            </button>
            <span className="text-white font-semibold">选择月份</span>
            <div className="w-12"></div>
          </div>
          <div className="grid grid-cols-3 gap-3 p-4">
            {months.map((month, index) => (
              <button
                key={month}
                onClick={() => {
                  const diff = index - currentMonth;
                  for (let i = 0; i < Math.abs(diff); i++) {
                    if (diff > 0) increaseMonth();
                    else decreaseMonth();
                  }
                  setShowMonthPicker(false);
                }}
                className={`py-3 px-4 rounded-xl font-medium transition-colors ${
                  index === currentMonth
                    ? "bg-white text-blue-600 font-bold"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {month}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [result, setResult] = useState(null);

  const calculateInterval = () => {
    if (!startDate || !endDate) {
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // 计算时间差（毫秒）
    const diffTime = Math.abs(end - start);

    // 计算各种时间单位
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    const diffSeconds = Math.floor(diffTime / 1000);

    // 计算年月日
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = Math.floor((diffDays % 365) % 30);

    // 计算剩余的小时和分钟
    const remainingHours = Math.floor(
      (diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const remainingMinutes = Math.floor(
      (diffTime % (1000 * 60 * 60)) / (1000 * 60),
    );

    setResult({
      days: diffDays,
      hours: diffHours,
      minutes: diffMinutes,
      seconds: diffSeconds,
      years,
      months,
      remainingDays: days,
      remainingHours,
      remainingMinutes,
      isForward: end >= start,
    });
  };

  // 自动计算
  React.useEffect(() => {
    calculateInterval();
  }, [startDate, endDate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 标题区域 */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4 shadow-lg">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            时间间隔计算器
          </h1>
          <p className="text-slate-500 text-lg">
            精确计算两个日期之间的时间间隔
          </p>
        </div>

        {/* 主要内容卡片 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-6 animate-slide-up">
          {/* 日期选择区域 */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* 开始日期 */}
            <div className="space-y-3">
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                开始日期
              </label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                dateFormat="yyyy年MM月dd日"
                className="custom-datepicker"
                locale="zh-CN"
                renderCustomHeader={(props) => <CustomHeader {...props} />}
              />
            </div>

            {/* 结束日期 */}
            <div className="space-y-3">
              <label className="flex items-center text-sm font-semibold text-slate-700 mb-2">
                <Calendar className="w-4 h-4 mr-2 text-cyan-500" />
                结束日期
              </label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                dateFormat="yyyy年MM月dd日"
                className="custom-datepicker"
                locale="zh-CN"
                renderCustomHeader={(props) => <CustomHeader {...props} />}
              />
            </div>
          </div>

          {/* 日期显示和箭头 */}
          <div className="flex items-center justify-center gap-4 mb-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl">
            <div className="text-center">
              <div className="text-sm text-slate-500 mb-1">起始</div>
              <div className="text-lg font-semibold text-slate-700">
                {startDate.toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-blue-400 flex-shrink-0" />

            <div className="text-center">
              <div className="text-sm text-slate-500 mb-1">结束</div>
              <div className="text-lg font-semibold text-slate-700">
                {endDate.toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>

          {/* 结果显示 */}
          {result && <ResultDisplay result={result} />}
        </div>

        {/* 底部说明 */}
        <div className="text-center text-sm text-slate-400 animate-fade-in">
          <p>💡 选择两个日期即可自动计算时间间隔</p>
        </div>
      </div>
    </div>
  );
}

export default App;
