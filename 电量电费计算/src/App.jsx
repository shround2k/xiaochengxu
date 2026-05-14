import { useState } from 'react'
import { Zap, Clock, Calendar, TrendingUp, Lightbulb, AirVent, Tv, Refrigerator, Microwave, Wind, Fan, Laptop, Monitor } from 'lucide-react'

const appliances = [
  { id: 1, name: '空调制冷', power: 800, icon: AirVent },
  { id: 2, name: '空调制热', power: 1200, icon: AirVent },
  { id: 3, name: '电视', power: 100, icon: Tv },
  { id: 4, name: '冰箱', power: 150, icon: Refrigerator },
  { id: 5, name: '微波炉', power: 1000, icon: Microwave },
  { id: 6, name: '洗衣机', power: 500, icon: Wind },
  { id: 7, name: '电风扇', power: 60, icon: Fan },
  { id: 8, name: '笔记本电脑', power: 65, icon: Laptop },
  { id: 9, name: '台式显示器', power: 40, icon: Monitor },
]

const timeRanges = [
  { id: 'day', label: '每天', multiplier: 1 },
  { id: 'week', label: '每周', multiplier: 7 },
  { id: 'month', label: '每月', multiplier: 30 },
  { id: 'quarter', label: '每季度', multiplier: 90 },
  { id: 'year', label: '每年', multiplier: 365 },
]

function App() {
  const [selectedAppliance, setSelectedAppliance] = useState(null)
  const [customPower, setCustomPower] = useState('')
  const [hoursPerDay, setHoursPerDay] = useState(8)
  const [customHours, setCustomHours] = useState('')
  const [timeRange, setTimeRange] = useState('day')
  const [customDays, setCustomDays] = useState('')
  const [electricityRate, setElectricityRate] = useState(0.6)
  const [customRate, setCustomRate] = useState('')

  const power = selectedAppliance ? selectedAppliance.power : parseFloat(customPower) || 0
  const actualHours = customHours ? parseFloat(customHours) : hoursPerDay
  const actualRate = customRate ? (parseFloat(customRate) || 0) : electricityRate
  
  let timeMultiplier = 1
  if (customDays) {
    timeMultiplier = parseFloat(customDays) || 1
  } else {
    timeMultiplier = timeRanges.find(t => t.id === timeRange)?.multiplier || 1
  }
  
  const totalHours = actualHours * timeMultiplier
  const kwh = (power * totalHours) / 1000
  const cost = kwh * actualRate
  const carbon = (kwh * 0.785).toFixed(2)
  const trees = (carbon / 18.3).toFixed(2)

  const getCurrentPeriodLabel = () => {
    if (customDays) return customDays + '天'
    return timeRanges.find(t => t.id === timeRange)?.label || '每天'
  }

  const getHoursProgress = () => {
    const hours = customHours ? (parseFloat(customHours) || 0) : hoursPerDay
    return Math.max(0, Math.min(100, ((hours - 0.5) / (24 - 0.5)) * 100))
  }

  const getRateProgress = () => {
    const rate = customRate ? (parseFloat(customRate) || 0) : electricityRate
    return Math.max(0, Math.min(100, ((rate - 0.3) / (2 - 0.3)) * 100))
  }

  const getDisplayRate = () => {
    if (customRate === '') return electricityRate.toFixed(2)
    const rate = parseFloat(customRate)
    return isNaN(rate) ? '0.00' : rate.toFixed(2)
  }

  const getDisplayHours = () => {
    if (customHours === '') return hoursPerDay
    const hours = parseFloat(customHours)
    return isNaN(hours) ? 0 : hours
  }

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-3">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            电量电费计算器
          </h1>
          <p className="text-slate-600 text-base">精准计算您的用电成本，助力节能减排</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <Lightbulb className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-slate-800">选择电器</h2>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-3 pr-2 custom-scrollbar">
                {appliances.map((appliance) => {
                  const Icon = appliance.icon
                  const isSelected = selectedAppliance?.id === appliance.id
                  return (
                    <button
                      key={appliance.id}
                      onClick={() => {
                        setSelectedAppliance(appliance)
                        setCustomPower('')
                      }}
                      className={'flex-shrink-0 p-4 rounded-xl transition-all duration-300 ' + (isSelected ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg scale-105' : 'bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-md') + ' border ' + (isSelected ? 'border-transparent' : 'border-slate-200/50')}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <div className={'p-3 rounded-lg ' + (isSelected ? 'bg-white/20' : 'bg-gradient-to-br from-blue-500 to-cyan-500')}>
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-sm mb-0.5 whitespace-nowrap">{appliance.name}</p>
                          <p className={'text-xs ' + (isSelected ? 'text-white/90' : 'text-slate-500')}>{appliance.power}W</p>
                        </div>
                      </div>
                    </button>
                  )
                })}
                <button
                  onClick={() => {
                    setSelectedAppliance(null)
                    setCustomPower('')
                  }}
                  className={'flex-shrink-0 p-4 rounded-xl transition-all duration-300 ' + (!selectedAppliance ? 'bg-gradient-to-br from-slate-600 to-slate-700 text-white shadow-lg scale-105' : 'bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-md') + ' border ' + (!selectedAppliance ? 'border-transparent' : 'border-slate-200/50')}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className={'p-3 rounded-lg ' + (!selectedAppliance ? 'bg-white/20' : 'bg-gradient-to-br from-slate-600 to-slate-700')}>
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-sm whitespace-nowrap">自定义</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {!selectedAppliance && (
              <div className="glass-effect rounded-2xl p-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">输入电器功率 (瓦特)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Zap className="w-4 h-4 text-blue-500" />
                  </div>
                  <input
                    type="number"
                    value={customPower}
                    onChange={(e) => setCustomPower(e.target.value)}
                    placeholder="例如: 1500"
                    className="w-full pl-10 pr-12 py-3 bg-white/70 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 text-base font-medium text-slate-800 placeholder-slate-400 transition-all duration-300"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 font-medium text-sm">W</span>
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">💡 提示: 可以在电器铭牌或说明书上找到功率信息</p>
              </div>
            )}

            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <Clock className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-slate-800">使用时长</h2>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  每天使用时长: <span className="text-blue-600 font-bold">{getDisplayHours()}</span> 小时
                </label>
                <div className="relative">
                  <div className="absolute h-2 bg-blue-200 rounded-lg pointer-events-none transition-all duration-200" style={{width: getHoursProgress() + '%'}}></div>
                  <input
                    type="range"
                    min="0.5"
                    max="24"
                    step="0.5"
                    value={hoursPerDay}
                    onChange={(e) => {
                      setHoursPerDay(parseFloat(e.target.value))
                      setCustomHours('')
                    }}
                    className="relative w-full mb-2"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500 mb-3">
                  <span>0.5h</span>
                  <span>24h</span>
                </div>
                <input
                  type="number"
                  value={customHours}
                  onChange={(e) => setCustomHours(e.target.value)}
                  placeholder="或输入自定义小时数"
                  step="0.5"
                  className="w-full px-3 py-2 bg-white/70 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 text-sm text-slate-800 placeholder-slate-400 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  电费单价: <span className="text-blue-600 font-bold">¥{getDisplayRate()}</span> /度
                </label>
                <div className="relative">
                  <div className="absolute h-2 bg-blue-200 rounded-lg pointer-events-none transition-all duration-200" style={{width: getRateProgress() + '%'}}></div>
                  <input
                    type="range"
                    min="0.3"
                    max="2"
                    step="0.05"
                    value={electricityRate}
                    onChange={(e) => {
                      setElectricityRate(parseFloat(e.target.value))
                      setCustomRate('')
                    }}
                    className="relative w-full mb-2"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500 mb-3">
                  <span>¥0.30</span>
                  <span>¥2.00</span>
                </div>
                <input
                  type="number"
                  value={customRate}
                  onChange={(e) => setCustomRate(e.target.value)}
                  placeholder="或输入自定义电价"
                  step="0.01"
                  className="w-full px-3 py-2 bg-white/70 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 text-sm text-slate-800 placeholder-slate-400 transition-all duration-300"
                />
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-slate-800">计算周期</h2>
              </div>
              <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
                {timeRanges.map((range) => {
                  const isSelected = timeRange === range.id && !customDays
                  return (
                    <button
                      key={range.id}
                      onClick={() => {
                        setTimeRange(range.id)
                        setCustomDays('')
                      }}
                      className={'flex-shrink-0 px-6 py-3 rounded-xl transition-all duration-300 ' + (isSelected ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg scale-105' : 'bg-white/50 hover:bg-white/80 text-slate-700 hover:shadow-md') + ' border ' + (isSelected ? 'border-transparent' : 'border-slate-200/50')}
                    >
                      <span className="font-medium text-sm whitespace-nowrap">{range.label}</span>
                    </button>
                  )
                })}
              </div>
              <input
                type="number"
                value={customDays}
                onChange={(e) => setCustomDays(e.target.value)}
                placeholder="或输入自定义天数"
                className="w-full px-3 py-2 bg-white/70 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 text-sm text-slate-800 placeholder-slate-400 transition-all duration-300"
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-6 sticky top-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold text-slate-800">计算结果</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-5 text-white">
                  <div className="flex items-center mb-2">
                    <Zap className="w-4 h-4 mr-2" />
                    <span className="text-xs font-medium opacity-90">电器功率</span>
                  </div>
                  <div className="text-3xl font-bold mb-1">{power}</div>
                  <div className="text-xs opacity-90">瓦特 (W)</div>
                </div>
                <div className="bg-white/70 rounded-xl p-5 border-2 border-blue-200">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="text-xs font-medium text-slate-700">用电量</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-800 mb-1">{kwh.toFixed(2)}</div>
                  <div className="text-xs text-slate-600">度 (kWh) · {getCurrentPeriodLabel()}</div>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl p-5 text-white">
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-medium opacity-90">电费</span>
                  </div>
                  <div className="text-3xl font-bold mb-1">¥{cost.toFixed(2)}</div>
                  <div className="text-xs opacity-90">{getCurrentPeriodLabel()}</div>
                </div>
                <div className="bg-white/70 rounded-xl p-5 border-2 border-green-200">
                  <div className="flex items-center mb-3">
                    <span className="text-xs font-medium text-slate-700">环境影响</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="text-[10px] text-slate-500 mb-1">碳排放量</div>
                      <div className="text-xl font-bold text-slate-800">{carbon} <span className="text-xs font-normal text-slate-600">kg CO₂</span></div>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <div className="text-[10px] text-slate-500 mb-1">相当于需要</div>
                      <div className="text-xl font-bold text-green-600">{trees} <span className="text-xs font-normal text-slate-600">棵树</span></div>
                      <div className="text-[10px] text-slate-500 mt-1">来抵消碳排放</div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
                  <div className="text-xs text-amber-800">
                    <p className="font-semibold mb-2">💡 节能小贴士</p>
                    <ul className="space-y-1 text-[10px]">
                      <li>• 不使用时及时关闭电器</li>
                      <li>• 选择节能型电器产品</li>
                      <li>• 合理设置空调温度</li>
                      <li>• 定期清洁电器提高效率</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-8 text-center text-slate-500 text-sm">
          <p>💡 节约用电，从了解开始</p>
        </footer>
      </div>
    </div>
  )
}

export default App
