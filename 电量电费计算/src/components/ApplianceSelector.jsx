import React from "react";
import {
  AirVent,
  Tv,
  Refrigerator,
  Microwave,
  WashingMachine,
  Fan,
  Laptop,
  Monitor,
} from "lucide-react";

const appliances = [
  {
    id: 1,
    name: "空调制冷",
    power: 800,
    icon: AirVent,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "空调制热",
    power: 1200,
    icon: AirVent,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 3,
    name: "电视",
    power: 100,
    icon: Tv,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    name: "冰箱",
    power: 150,
    icon: Refrigerator,
    color: "from-teal-500 to-emerald-500",
  },
  {
    id: 5,
    name: "微波炉",
    power: 1000,
    icon: Microwave,
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: 6,
    name: "洗衣机",
    power: 500,
    icon: WashingMachine,
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: 7,
    name: "电风扇",
    power: 60,
    icon: Fan,
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 8,
    name: "笔记本电脑",
    power: 65,
    icon: Laptop,
    color: "from-slate-500 to-gray-500",
  },
  {
    id: 9,
    name: "台式显示器",
    power: 40,
    icon: Monitor,
    color: "from-blue-600 to-indigo-600",
  },
];

const ApplianceSelector = ({
  selectedAppliance,
  setSelectedAppliance,
  setCustomPower,
}) => {
  const handleSelect = (appliance) => {
    setSelectedAppliance(appliance);
    setCustomPower("");
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {appliances.map((appliance) => {
        const Icon = appliance.icon;
        const isSelected = selectedAppliance?.id === appliance.id;

        return (
          <button
            key={appliance.id}
            onClick={() => handleSelect(appliance)}
            className={`
              relative p-6 rounded-2xl smooth-transition
              ${
                isSelected
                  ? "bg-gradient-to-br " +
                    appliance.color +
                    " text-white shadow-2xl scale-105"
                  : "bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-lg hover:scale-102"
              }
              border-2 ${isSelected ? "border-transparent" : "border-slate-200/50"}
              group
            `}
          >
            <div className="flex flex-col items-center space-y-3">
              <div
                className={`
                p-3 rounded-xl smooth-transition
                ${
                  isSelected
                    ? "bg-white/20"
                    : "bg-gradient-to-br " +
                      appliance.color +
                      " group-hover:scale-110"
                }
              `}
              >
                <Icon
                  className={`w-8 h-8 ${isSelected ? "text-white" : "text-white"}`}
                />
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm mb-1">{appliance.name}</p>
                <p
                  className={`text-xs ${isSelected ? "text-white/90" : "text-slate-500"}`}
                >
                  {appliance.power}W
                </p>
              </div>
            </div>

            {isSelected && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            )}
          </button>
        );
      })}

      <button
        onClick={() => {
          setSelectedAppliance(null);
          setCustomPower("");
        }}
        className={`
          p-6 rounded-2xl smooth-transition
          ${
            !selectedAppliance
              ? "bg-gradient-to-br from-slate-600 to-slate-700 text-white shadow-2xl scale-105"
              : "bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-lg hover:scale-102"
          }
          border-2 ${!selectedAppliance ? "border-transparent" : "border-slate-200/50"}
          group
        `}
      >
        <div className="flex flex-col items-center space-y-3">
          <div
            className={`
            p-3 rounded-xl smooth-transition
            ${
              !selectedAppliance
                ? "bg-white/20"
                : "bg-gradient-to-br from-slate-600 to-slate-700 group-hover:scale-110"
            }
          `}
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm">自定义</p>
          </div>
        </div>
      </button>
    </div>
  );
};

export default ApplianceSelector;
