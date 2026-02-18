import { useState, useEffect } from 'react'
import { Info, CheckCircle, ChevronDown, Printer, Mail, FileText, AlertCircle, AlertTriangle } from 'lucide-react'

const StrokeRiskEstimator = () => {
  // Central state object for all inputs
  const [formData, setFormData] = useState({
    // Demographics
    age: '',
    sex: '',
    race: '',
    
    // Vitals
    systolicBP: '',
    diastolicBP: '',
    
    // Labs
    totalCholesterol: '',
    hdl: '',
    ldl: '',
    
    // Medical History
    diabetes: false,
    smokingStatus: 'Never',
    hypertensionTreatment: false,
    statinUse: false,
    aspirinTherapy: false,
  })

  // Risk Results
  const [riskResults, setRiskResults] = useState({
    currentRisk: null,
    lifetimeRisk: null,
    optimalRisk: null,
  })

  // Active Tab
  const [activeTab, setActiveTab] = useState('estimate')

  // Tooltip state
  const [tooltip, setTooltip] = useState({ show: false, content: '', x: 0, y: 0 })

  // Calculate risk whenever inputs change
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
    // Placeholder calculation function
    // TODO: Replace with actual Pooled Cohort Equations (PCE) or stroke-risk algorithm
    
    const { age, sex, race, systolicBP, totalCholesterol, hdl, diabetes, smokingStatus, hypertensionTreatment } = formData

    if (!age || !sex || !race || !systolicBP || !totalCholesterol || !hdl) {
      setRiskResults({
        currentRisk: null,
        lifetimeRisk: null,
        optimalRisk: null,
      })
      return
    }

    // Placeholder calculation (this is a simplified example)
    const ageNum = parseInt(age)
    const bpNum = parseInt(systolicBP)
    const cholNum = parseInt(totalCholesterol)
    const hdlNum = parseInt(hdl)

    // Simplified risk calculation (NOT actual medical formula)
    let risk = 0
    risk += (ageNum - 40) * 0.5
    risk += (bpNum - 120) * 0.1
    risk += (cholNum - 200) * 0.05
    risk -= (hdlNum - 50) * 0.1
    if (diabetes) risk += 5
    if (smokingStatus === 'Current') risk += 8
    if (smokingStatus === 'Former') risk += 3
    if (hypertensionTreatment) risk += 2

    // Ensure risk is between 0 and 100
    risk = Math.max(0, Math.min(100, risk))

    // Calculate lifetime risk (typically higher)
    const lifetimeRisk = Math.min(100, risk * 1.5)
    
    // Optimal risk assumes healthy parameters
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
    if (!risk) return { label: 'N/A', color: 'gray' }
    if (risk < 5) return { label: 'Low', color: 'green' }
    if (risk < 7.5) return { label: 'Borderline', color: 'yellow' }
    if (risk < 20) return { label: 'Intermediate', color: 'orange' }
    return { label: 'High', color: 'red' }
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

  const currentRiskCategory = getRiskCategory(riskResults.currentRisk)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Stroke Risk Estimator</h1>
          <p className="text-gray-600 mt-1 text-sm">Calculate your 10-year and lifetime stroke risk</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Risk Summary Dashboard */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Risk Assessment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Current 10-Year Risk */}
            <div className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">Current 10-Year Risk</span>
                <Info className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                {riskResults.currentRisk !== null ? `${riskResults.currentRisk.toFixed(1)}%` : '--'}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                {currentRiskCategory.label !== 'N/A' ? currentRiskCategory.label : 'Enter data to calculate'}
              </div>
            </div>

            {/* Lifetime Risk */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">Lifetime Risk</span>
                <Info className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                {riskResults.lifetimeRisk !== null ? `${riskResults.lifetimeRisk.toFixed(1)}%` : '--'}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                Based on current factors
              </div>
            </div>

            {/* Optimal Risk */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">Optimal Risk</span>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                {riskResults.optimalRisk !== null ? `${riskResults.optimalRisk.toFixed(1)}%` : '--'}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                With optimal parameters
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('estimate')}
                className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'estimate'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Estimate Risk
              </button>
              <button
                onClick={() => setActiveTab('therapy')}
                className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'therapy'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Therapy Impact
              </button>
              <button
                onClick={() => setActiveTab('advice')}
                className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'advice'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Advice
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'estimate' && (
              <div className="space-y-8">
                {/* Demographics Section */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Demographics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Age */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Age (years)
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="20-79"
                      />
                    </div>

                    {/* Sex */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Sex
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
                          className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 appearance-none bg-white"
                        >
                          <option value="">Select...</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Race */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Race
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
                          className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 appearance-none bg-white"
                        >
                          <option value="">Select...</option>
                          <option value="White">White</option>
                          <option value="African American">African American</option>
                          <option value="Other">Other</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Blood Pressure Section */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Blood Pressure</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Systolic BP (mmHg)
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="90-200"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Diastolic BP (mmHg)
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="60-130"
                      />
                    </div>
                  </div>
                </div>

                {/* Cholesterol Levels Section */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Cholesterol Levels (mg/dL)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Total Cholesterol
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="mg/dL"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          HDL Cholesterol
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="mg/dL"
                      />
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                        placeholder="mg/dL"
                      />
                    </div>
                  </div>
                </div>

                {/* Medical History Section */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Medical History</h3>
                  <div className="space-y-6">
                    {/* Diabetes */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Diabetes
                          <Info
                            className="w-4 h-4 text-gray-400 cursor-help"
                            onMouseEnter={(e) => showTooltip('History of diabetes mellitus', e)}
                            onMouseLeave={hideTooltip}
                          />
                        </span>
                      </label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => updateFormData('diabetes', true)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            formData.diabetes
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => updateFormData('diabetes', false)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            !formData.diabetes
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Smoking Status */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          Smoking Status
                          <Info
                            className="w-4 h-4 text-gray-400 cursor-help"
                            onMouseEnter={(e) => showTooltip('Current, former, or never smoker', e)}
                            onMouseLeave={hideTooltip}
                          />
                        </span>
                      </label>
                      <div className="flex gap-4 flex-wrap">
                        {['Never', 'Former', 'Current'].map((status) => (
                          <button
                            key={status}
                            onClick={() => updateFormData('smokingStatus', status)}
                            className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                              formData.smokingStatus === status
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Hypertension Treatment */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          On Hypertension Treatment
                          <Info
                            className="w-4 h-4 text-gray-400 cursor-help"
                            onMouseEnter={(e) => showTooltip('Currently taking medication for high blood pressure', e)}
                            onMouseLeave={hideTooltip}
                          />
                        </span>
                      </label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => updateFormData('hypertensionTreatment', true)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            formData.hypertensionTreatment
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => updateFormData('hypertensionTreatment', false)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            !formData.hypertensionTreatment
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Statin Use */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          On Statin Therapy
                          <Info
                            className="w-4 h-4 text-gray-400 cursor-help"
                            onMouseEnter={(e) => showTooltip('Currently taking statin medication for cholesterol', e)}
                            onMouseLeave={hideTooltip}
                          />
                        </span>
                      </label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => updateFormData('statinUse', true)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            formData.statinUse
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => updateFormData('statinUse', false)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            !formData.statinUse
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Aspirin Therapy */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          On Aspirin Therapy
                          <Info
                            className="w-4 h-4 text-gray-400 cursor-help"
                            onMouseEnter={(e) => showTooltip('Currently taking daily aspirin', e)}
                            onMouseLeave={hideTooltip}
                          />
                        </span>
                      </label>
                      <div className="flex gap-4">
                        <button
                          onClick={() => updateFormData('aspirinTherapy', true)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            formData.aspirinTherapy
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => updateFormData('aspirinTherapy', false)}
                          className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                            !formData.aspirinTherapy
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'therapy' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Therapy Impact Analysis</h3>
                <p className="text-gray-600">
                  This section will show how different therapies can impact your stroke risk. 
                  Complete the risk assessment in the "Estimate Risk" tab to see personalized therapy recommendations.
                </p>
                {riskResults.currentRisk !== null ? (
                  <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-700">
                      <strong>Current Risk:</strong> {riskResults.currentRisk.toFixed(1)}%
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Therapy impact calculations will be implemented here based on your current risk profile.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-800">
                      Please complete the risk assessment in the "Estimate Risk" tab to see therapy impact analysis.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'advice' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Treatment Advice</h3>
                {riskResults.currentRisk !== null ? (
                  <div className="space-y-4">
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-gray-800 mb-2">Risk Level: {currentRiskCategory.label}</h4>
                      <p className="text-sm text-gray-700">
                        Your current 10-year stroke risk is <strong>{riskResults.currentRisk.toFixed(1)}%</strong>.
                      </p>
                    </div>
                    <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-gray-800 mb-2">Recommendations:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        <li>Maintain a healthy blood pressure (target: &lt;120/80 mmHg)</li>
                        <li>Keep cholesterol levels within optimal range</li>
                        <li>If you smoke, consider smoking cessation programs</li>
                        <li>Manage diabetes effectively if applicable</li>
                        <li>Follow your healthcare provider's recommendations for medications</li>
                        <li>Maintain a healthy diet and regular exercise</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-800">
                      Please complete the risk assessment in the "Estimate Risk" tab to receive personalized advice.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip.show && (
        <div
          className="fixed z-50 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg pointer-events-none"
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

export default StrokeRiskEstimator
