import { useState, useEffect } from 'react'
import { 
  Info, 
  CheckCircle, 
  ChevronDown, 
  User, 
  Heart, 
  Activity, 
  FileText,
  TrendingUp,
  Target,
  AlertCircle,
  AlertTriangle,
  BarChart3,
  Play,
  RotateCcw,
  Loader2,
  Mail,
  Printer,
  ChevronRight,
  X
} from 'lucide-react'
import ResultModal from './ResultModal'
import AdviceModal from './AdviceModal'

const ModernStrokeApp = () => {
  // Central state object
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    race: '',
    systolicBP: '',
    diastolicBP: '',
    totalCholesterol: '',
    hdl: '',
    ldl: '',
    diabetes: false,
    smokingStatus: 'Never',
    hypertensionTreatment: false,
    statinUse: false,
    aspirinTherapy: false,
  })

  const [riskResults, setRiskResults] = useState({
    currentRisk: null,
    lifetimeRisk: null,
    optimalRisk: null,
  })

  const [tooltip, setTooltip] = useState({ show: false, content: '', x: 0, y: 0 })
  const [showResultModal, setShowResultModal] = useState(false)
  const [isCalculating, setIsCalculating] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const [showAdviceModal, setShowAdviceModal] = useState(false)
  const [expandedAdvice, setExpandedAdvice] = useState({})

  // Calculate completion progress
  const calculateProgress = () => {
    const requiredFields = ['age', 'sex', 'race', 'systolicBP', 'totalCholesterol', 'hdl']
    const filledFields = requiredFields.filter(field => formData[field] !== '' && formData[field] !== null)
    return Math.round((filledFields.length / requiredFields.length) * 100)
  }

  const progress = calculateProgress()

  useEffect(() => {
    calculateRisk()
  }, [formData])

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const calculateRisk = () => {
    const { age, sex, race, systolicBP, totalCholesterol, hdl, diabetes, smokingStatus, hypertensionTreatment } = formData

    if (!age || !sex || !race || !systolicBP || !totalCholesterol || !hdl) {
      setRiskResults({
        currentRisk: null,
        lifetimeRisk: null,
        optimalRisk: null,
      })
      return
    }

    const ageNum = parseInt(age)
    const bpNum = parseInt(systolicBP)
    const cholNum = parseInt(totalCholesterol)
    const hdlNum = parseInt(hdl)

    let risk = 0
    risk += (ageNum - 40) * 0.5
    risk += (bpNum - 120) * 0.1
    risk += (cholNum - 200) * 0.05
    risk -= (hdlNum - 50) * 0.1
    if (diabetes) risk += 5
    if (smokingStatus === 'Current') risk += 8
    if (smokingStatus === 'Former') risk += 3
    if (hypertensionTreatment) risk += 2

    risk = Math.max(0, Math.min(100, risk))
    const lifetimeRisk = Math.min(100, risk * 1.5)
    
    const optimalAge = ageNum
    const optimalBP = 120
    const optimalChol = 180
    const optimalHDL = 60
    
    let optimal = 0
    optimal += (optimalAge - 40) * 0.5
    optimal += (optimalBP - 120) * 0.1
    optimal += (optimalChol - 200) * 0.05
    optimal -= (optimalHDL - 50) * 0.1
    optimal = Math.max(0, Math.min(100, optimal))

    setRiskResults({
      currentRisk: risk,
      lifetimeRisk: lifetimeRisk,
      optimalRisk: optimal,
    })
  }

  const getRiskCategory = (risk) => {
    if (!risk) return { label: 'N/A', color: '#94A3B8', bgColor: '#F1F5F9' }
    if (risk < 5) return { label: 'Low', color: '#10B981', bgColor: '#D1FAE5' }
    if (risk < 7.5) return { label: 'Borderline', color: '#F59E0B', bgColor: '#FEF3C7' }
    if (risk < 20) return { label: 'Intermediate', color: '#F97316', bgColor: '#FFEDD5' }
    return { label: 'High', color: '#EF4444', bgColor: '#FEE2E2' }
  }

  const showTooltip = (content, event) => {
    setTooltip({
      show: true,
      content,
      x: event.clientX,
      y: event.clientY
    })
  }

  const hideTooltip = () => {
    setTooltip({ show: false, content: '', x: 0, y: 0 })
  }

  const handleReset = () => {
    // Start fade-out animation
    setIsResetting(true)
    
    // Wait for fade-out animation to complete, then reset
    setTimeout(() => {
      setFormData({
        age: '',
        sex: '',
        race: '',
        systolicBP: '',
        diastolicBP: '',
        totalCholesterol: '',
        hdl: '',
        ldl: '',
        diabetes: false,
        smokingStatus: 'Never',
        hypertensionTreatment: false,
        statinUse: false,
        aspirinTherapy: false,
      })
      
      setRiskResults({
        currentRisk: null,
        lifetimeRisk: null,
        optimalRisk: null,
      })
      
      // Fade back in
      setTimeout(() => {
        setIsResetting(false)
      }, 50)
    }, 300)
  }

  const handleCalculateRisk = async () => {
    // Check if required fields are filled
    const requiredFields = ['age', 'sex', 'race', 'systolicBP', 'totalCholesterol', 'hdl']
    const isComplete = requiredFields.every(field => formData[field] !== '' && formData[field] !== null)
    
    if (!isComplete) {
      alert('Please fill in all required fields (marked with *) to calculate risk.')
      return
    }

    setIsCalculating(true)
    
    // Simulate processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsCalculating(false)
    
    // Risk calculation is already handled by useEffect, so we just need to scroll to results
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentRiskCategory = getRiskCategory(riskResults.currentRisk)

  // Circular Gauge Component
  const CircularGauge = ({ value, max = 100, size = 120, strokeWidth = 8 }) => {
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const percentage = value ? (value / max) * 100 : 0
    const offset = circumference - (percentage / 100) * circumference
    
    const getColor = () => {
      if (!value) return '#94A3B8'
      if (value < 5) return '#10B981'
      if (value < 7.5) return '#F59E0B'
      if (value < 20) return '#F97316'
      return '#EF4444'
    }

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getColor()}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-deep-slate">
              {value !== null ? `${value.toFixed(1)}%` : '--'}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Pill Toggle Component
  const PillToggle = ({ options, value, onChange, name }) => {
    return (
      <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
              value === option.value
                ? 'bg-vibrant-indigo text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    )
  }

  // Switch Component
  const Switch = ({ enabled, onChange, label }) => {
    return (
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(!enabled)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:ring-offset-2 ${
            enabled ? 'bg-vibrant-indigo' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
              enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        <span className="text-sm font-medium text-deep-slate">{label}</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-deep-slate">Vidya Pulse</h1>
              <p className="text-gray-500 mt-1 text-xs sm:text-sm">Stroke Risk Assessment</p>
            </div>
            
            {/* Compact Results Display */}
            {riskResults.currentRisk !== null && (
              <div className="flex items-start gap-3 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
                <div className="text-right flex flex-col items-end">
                  <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wide mb-0.5 sm:mb-1">10-Year</div>
                  <div className="text-xl sm:text-2xl font-bold text-deep-slate">
                    {riskResults.currentRisk.toFixed(1)}%
                  </div>
                  <div className={`text-[10px] sm:text-xs font-semibold mt-0.5 min-h-[14px] sm:min-h-[16px] ${
                    riskResults.currentRisk < 5 ? 'text-green-600' :
                    riskResults.currentRisk < 7.5 ? 'text-yellow-600' :
                    riskResults.currentRisk < 20 ? 'text-orange-600' :
                    'text-red-600'
                  }`}>
                    {currentRiskCategory.label}
                  </div>
                </div>
                
                <div className="text-right hidden sm:flex flex-col items-end">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Lifetime</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {riskResults.lifetimeRisk !== null ? `${riskResults.lifetimeRisk.toFixed(1)}%` : '--'}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 min-h-[16px] invisible">Placeholder</div>
                </div>
                
                <div className="text-right hidden sm:flex flex-col items-end">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Optimal</div>
                  <div className="text-2xl font-bold text-green-600">
                    {riskResults.optimalRisk !== null ? `${riskResults.optimalRisk.toFixed(1)}%` : '--'}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 min-h-[16px] invisible">Placeholder</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-600">Assessment Progress</span>
            <span className="text-sm font-semibold text-vibrant-indigo">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-vibrant-indigo to-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Hero Dashboard */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-deep-slate mb-6">Risk Assessment</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current 10-Year Risk - Featured Card */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-soft-md p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-vibrant-indigo via-purple-500 to-pink-500 rounded-t-2xl"></div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-vibrant-indigo" />
                    <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Current 10-Year Risk</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <CircularGauge value={riskResults.currentRisk} size={140} strokeWidth={10} />
                    <div>
                      <div className="text-5xl font-bold text-deep-slate mb-2">
                        {riskResults.currentRisk !== null ? `${riskResults.currentRisk.toFixed(1)}%` : '--'}
                      </div>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold`}
                        style={{ 
                          backgroundColor: currentRiskCategory.bgColor,
                          color: currentRiskCategory.color
                        }}
                      >
                        {currentRiskCategory.label !== 'N/A' ? (
                          <>
                            {riskResults.currentRisk < 5 && <CheckCircle className="w-4 h-4" />}
                            {riskResults.currentRisk >= 5 && riskResults.currentRisk < 7.5 && <AlertCircle className="w-4 h-4" />}
                            {riskResults.currentRisk >= 7.5 && riskResults.currentRisk < 20 && <AlertTriangle className="w-4 h-4" />}
                            {riskResults.currentRisk >= 20 && <AlertCircle className="w-4 h-4" />}
                            {currentRiskCategory.label}
                          </>
                        ) : (
                          'Enter data to calculate'
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lifetime & Optimal Risk - Side by Side */}
            <div className="space-y-6">
              {/* Lifetime Risk */}
              <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-5 h-5 text-blue-500 group-hover:text-blue-600 transition-colors" />
                  <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Lifetime Risk</span>
                </div>
                <div className="text-4xl font-bold text-deep-slate mb-1">
                  {riskResults.lifetimeRisk !== null ? `${riskResults.lifetimeRisk.toFixed(1)}%` : '--'}
                </div>
                <div className="text-xs text-gray-500 mt-2">Based on current factors</div>
              </div>

              {/* Optimal Risk */}
              <div className="bg-white rounded-2xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-soft-emerald group-hover:text-green-600 transition-colors" />
                  <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Optimal Risk</span>
                </div>
                <div className="text-4xl font-bold text-deep-slate mb-1">
                  {riskResults.optimalRisk !== null ? `${riskResults.optimalRisk.toFixed(1)}%` : '--'}
                </div>
                <div className="text-xs text-gray-500 mt-2">With optimal parameters</div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Canvas */}
        <div className={`space-y-6 transition-opacity duration-300 ${isResetting ? 'opacity-30' : 'opacity-100'}`}>
          {/* Demographics Card */}
          <div className="bg-white rounded-2xl shadow-soft-md p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-vibrant-indigo/10 rounded-lg">
                <User className="w-5 h-5 text-vibrant-indigo" />
              </div>
              <h3 className="text-xl font-bold text-deep-slate">Demographics</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Age (years)
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Enter age between 20-79 years', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="20"
                  max="79"
                  value={formData.age}
                  onChange={(e) => updateFormData('age', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="20-79"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Age must be between 20-79</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Sex
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Select biological sex', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="relative">
                  <select
                    value={formData.sex}
                    onChange={(e) => updateFormData('sex', e.target.value)}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg appearance-none bg-white transition-all"
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Race
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Select race/ethnicity', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="relative">
                  <select
                    value={formData.race}
                    onChange={(e) => updateFormData('race', e.target.value)}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg appearance-none bg-white transition-all"
                  >
                    <option value="">Select...</option>
                    <option value="White">White</option>
                    <option value="African American">African American</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Blood Pressure Card */}
          <div className="bg-white rounded-2xl shadow-soft-md p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 rounded-lg">
                <Heart className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-deep-slate">Blood Pressure</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Systolic BP (mmHg)
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Systolic blood pressure: 90-200 mmHg', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="90"
                  max="200"
                  value={formData.systolicBP}
                  onChange={(e) => updateFormData('systolicBP', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="90-200"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Value must be between 90-200</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Diastolic BP (mmHg)
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Diastolic blood pressure: 60-130 mmHg', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="60"
                  max="130"
                  value={formData.diastolicBP}
                  onChange={(e) => updateFormData('diastolicBP', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="60-130"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Value must be between 60-130</p>
              </div>
            </div>
          </div>

          {/* Cholesterol Levels Card */}
          <div className="bg-white rounded-2xl shadow-soft-md p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Activity className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold text-deep-slate">Cholesterol Levels (mg/dL)</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    Total Cholesterol
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Total cholesterol level in mg/dL', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="100"
                  max="400"
                  value={formData.totalCholesterol}
                  onChange={(e) => updateFormData('totalCholesterol', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="mg/dL"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Value must be between 130-320</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    HDL Cholesterol
                    <span className="text-amber-500 font-bold ml-1">*</span>
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('High-density lipoprotein (good cholesterol)', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="20"
                  max="150"
                  value={formData.hdl}
                  onChange={(e) => updateFormData('hdl', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="mg/dL"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Value must be between 20-100</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    LDL Cholesterol
                    <Info
                      className="w-4 h-4 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Low-density lipoprotein (bad cholesterol)', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <input
                  type="number"
                  min="50"
                  max="300"
                  value={formData.ldl}
                  onChange={(e) => updateFormData('ldl', e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vibrant-indigo focus:border-vibrant-indigo hover:border-indigo-400 hover:shadow-sm text-deep-slate text-lg transition-all"
                  placeholder="mg/dL"
                />
                <p className="text-[10px] italic text-slate-400 mt-1 ml-1">Value must be between 30-300</p>
              </div>
            </div>
          </div>

          {/* Medical History Card */}
          <div className="bg-white rounded-2xl shadow-soft-md p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <FileText className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-deep-slate">Medical History</h3>
            </div>
            <div className="flex flex-wrap items-start gap-4 lg:gap-6">
              {/* Diabetes */}
              <div className="flex-shrink-0">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-1">
                    Diabetes
                    <Info
                      className="w-3 h-3 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('History of diabetes mellitus', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="inline-flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => updateFormData('diabetes', false)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      !formData.diabetes
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => updateFormData('diabetes', true)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.diabetes
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Yes
                  </button>
                </div>
              </div>

              {/* Smoking Status */}
              <div className="flex-shrink-0">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-1">
                    Smoking Status
                    <Info
                      className="w-3 h-3 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Current, former, or never smoker', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="inline-flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => updateFormData('smokingStatus', 'Never')}
                    className={`px-2 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.smokingStatus === 'Never'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Never
                  </button>
                  <button
                    onClick={() => updateFormData('smokingStatus', 'Former')}
                    className={`px-2 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.smokingStatus === 'Former'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Former
                  </button>
                  <button
                    onClick={() => updateFormData('smokingStatus', 'Current')}
                    className={`px-2 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.smokingStatus === 'Current'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Current
                  </button>
                </div>
              </div>

              {/* On Hypertension Treatment */}
              <div className="flex-shrink-0">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-1">
                    Hypertension Treatment
                    <Info
                      className="w-3 h-3 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Currently taking medication for high blood pressure', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="inline-flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => updateFormData('hypertensionTreatment', false)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      !formData.hypertensionTreatment
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => updateFormData('hypertensionTreatment', true)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.hypertensionTreatment
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Yes
                  </button>
                </div>
              </div>

              {/* On Statin Therapy */}
              <div className="flex-shrink-0">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-1">
                    Statin Therapy
                    <Info
                      className="w-3 h-3 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Currently taking statin medication for cholesterol', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="inline-flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => updateFormData('statinUse', false)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      !formData.statinUse
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => updateFormData('statinUse', true)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.statinUse
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Yes
                  </button>
                </div>
              </div>

              {/* On Aspirin Therapy */}
              <div className="flex-shrink-0">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-1">
                    Aspirin Therapy
                    <Info
                      className="w-3 h-3 text-gray-400 cursor-help"
                      onMouseEnter={(e) => showTooltip('Currently taking daily aspirin', e)}
                      onMouseLeave={hideTooltip}
                    />
                  </span>
                </label>
                <div className="inline-flex bg-slate-100 rounded-lg p-0.5 gap-0.5">
                  <button
                    onClick={() => updateFormData('aspirinTherapy', false)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      !formData.aspirinTherapy
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => updateFormData('aspirinTherapy', true)}
                    className={`px-3 py-1.5 rounded-md font-semibold text-xs transition-all duration-200 ${
                      formData.aspirinTherapy
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons - All in One Line */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-4">
              {riskResults.currentRisk !== null && (
                <>
                  <button
                    onClick={() => setShowAdviceModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <FileText className="w-5 h-5" />
                    Advice
                  </button>
                  <button
                    onClick={() => setShowResultModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <BarChart3 className="w-5 h-5" />
                    View Full Report
                  </button>
                </>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                Reset Form
              </button>
              <button
                onClick={handleCalculateRisk}
                disabled={isCalculating}
                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isCalculating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing Data...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Calculate Risk
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Result Modal */}
      <ResultModal
        isOpen={showResultModal}
        onClose={() => setShowResultModal(false)}
        riskResults={riskResults}
        formData={formData}
      />

      {/* Advice Modal */}
      <AdviceModal
        isOpen={showAdviceModal}
        onClose={() => setShowAdviceModal(false)}
        riskResults={riskResults}
        formData={formData}
      />

      {/* Tooltip */}
      {tooltip.show && (
        <div
          className="fixed z-50 px-3 py-2 bg-deep-slate text-white text-sm rounded-lg shadow-lg pointer-events-none"
          style={{
            left: `${tooltip.x + 10}px`,
            top: `${tooltip.y + 10}px`,
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  )
}

export default ModernStrokeApp
