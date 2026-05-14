import React from "react";
import { Zap } from "lucide-react";

const CustomInput = ({ customPower, setCustomPower }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-3">
        输入电器功率 (瓦特)
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Zap className="w-5 h-5 text-blue-500" />
        </div>
        <input
          type="number"
          value={customPower}
          onChange={(e) => setCustomPower(e.target.value)}
          placeholder="例如: 1500"
          className="
            w-full pl-12 pr-16 py-4 
            bg-white/70 border-2 border-slate-200 
            rounded-2xl 
            focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10
            text-lg font-medium text-slate-800
            placeholder-slate-400
            smooth-transition
          "
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          <span className="text-slate-500 font-medium">W</span>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        💡 提示: 可以在电器铭牌或说明书上找到功率信息
      </p>
    </div>
  );
};

export default CustomInput;
