import React from "react";
import { Zap, DollarSign, TrendingUp, Leaf } from "lucide-react";

const timeRangeLabels = {
  day: "每天",
  week: "每周",
  month: "每月",
  year: "每年",
};

const ResultDisplay = ({ result, timeRange }) => {
  const { kwh, cost, power } = result;

  const getCarbonEmission = (kwh) => {
    // 平均每度电产生约0.785kg二氧化碳
    return (kwh * 0.785).toFixed(2);
  };

  const getTreeEquivalent = (carbon) => {
    // 一棵树每年吸收约18.3kg二氧化碳
    return (carbon / 18.3).toFixed(2);
  };

  const carbon = getCarbonEmission(kwh);
  const trees = getTreeEquivalent(carbon);

  return (
    <div className="space-y-6">
      {/* Power Display */}
      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
        <div className="flex items-center mb-2">
          <Zap className="w-5 h-5 mr-2" />
          <span className="text-sm font-medium opacity-90">电器功率</span>
        </div>
        <div className="text-4xl font-bold mb-1">{power}</div>
        <div className="text-sm opacity-90">瓦特 (W)</div>
      </div>

      {/* Electricity Consumption */}
      <div className="bg-white/70 rounded-2xl p-6 border-2 border-blue-200">
        <div className="flex items-center mb-2">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          <span className="text-sm font-medium text-slate-700">用电量</span>
        </div>
        <div className="text-3xl font-bold text-slate-800 mb-1">
          {kwh.toFixed(2)}
        </div>
        <div className="text-sm text-slate-600">
          度 (kWh) · {timeRangeLabels[timeRange]}
        </div>
      </div>

      {/* Cost */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
        <div className="flex items-center mb-2">
          <DollarSign className="w-5 h-5 mr-2" />
          <span className="text-sm font-medium opacity-90">电费</span>
        </div>
        <div className="text-4xl font-bold mb-1">¥{cost.toFixed(2)}</div>
        <div className="text-sm opacity-90">{timeRangeLabels[timeRange]}</div>
      </div>

      {/* Environmental Impact */}
      <div className="bg-white/70 rounded-2xl p-6 border-2 border-green-200">
        <div className="flex items-center mb-4">
          <Leaf className="w-5 h-5 mr-2 text-green-600" />
          <span className="text-sm font-medium text-slate-700">环境影响</span>
        </div>

        <div className="space-y-4">
          <div>
            <div className="text-xs text-slate-500 mb-1">碳排放量</div>
            <div className="text-2xl font-bold text-slate-800">
              {carbon}{" "}
              <span className="text-sm font-normal text-slate-600">kg CO₂</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs text-slate-500 mb-1">相当于需要</div>
            <div className="text-2xl font-bold text-green-600">
              {trees}{" "}
              <span className="text-sm font-normal text-slate-600">棵树</span>
            </div>
            <div className="text-xs text-slate-500 mt-1">来抵消碳排放</div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 border-2 border-amber-200">
        <div className="text-sm text-amber-800">
          <p className="font-semibold mb-2">💡 节能小贴士</p>
          <ul className="space-y-1 text-xs">
            <li>• 不使用时及时关闭电器</li>
            <li>• 选择节能型电器产品</li>
            <li>• 合理设置空调温度</li>
            <li>• 定期清洁电器提高效率</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
