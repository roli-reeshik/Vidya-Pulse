import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Printer, ChevronRight, FileText } from 'lucide-react'

const AdviceModal = ({ isOpen, onClose, riskResults, formData }) => {
  const [expandedAdvice, setExpandedAdvice] = useState({})

  const toggleAdviceSection = (sectionId) => {
    setExpandedAdvice(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const expandAllAdvice = () => {
    const allSections = ['ldl', 'tobacco', 'diabetes', 'lifestyle', 'aspirin', 'immunization', 'safety']
    const newState = {}
    allSections.forEach(section => {
      newState[section] = true
    })
    setExpandedAdvice(newState)
  }

  const openTreatmentAdvicePdf = () => {
    const pdfPath = '/TREATMENT ADVICE.pdf'
    const pdfWindow = window.open(pdfPath, '_blank')
    
    if (!pdfWindow || pdfWindow.closed || typeof pdfWindow.closed === 'undefined') {
      const link = document.createElement('a')
      link.href = pdfPath
      link.download = 'TREATMENT ADVICE.pdf'
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const emailTreatmentAdvice = () => {
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })

    const emailSubject = encodeURIComponent('Stroke Risk Estimator - Treatment Advice')
    
    const emailBody = encodeURIComponent(`Visit Summary - Treatment Advice
Generated: ${currentDate}

PATIENT INFORMATION
Age: ${formData.age} years
Sex: ${formData.sex}
Race: ${formData.race}
Blood Pressure: ${formData.systolicBP}/${formData.diastolicBP} mmHg
Total Cholesterol: ${formData.totalCholesterol} mg/dL
HDL: ${formData.hdl} mg/dL
LDL: ${formData.ldl || 'Not provided'} mg/dL
Diabetes: ${formData.diabetes ? 'Yes' : 'No'}
Smoking Status: ${formData.smokingStatus}
Hypertension Treatment: ${formData.hypertensionTreatment ? 'Yes' : 'No'}
Statin Use: ${formData.statinUse ? 'Yes' : 'No'}
Aspirin Therapy: ${formData.aspirinTherapy ? 'Yes' : 'No'}

RISK ASSESSMENT SUMMARY
Current 10-Year Stroke Risk: ${riskResults.currentRisk !== null ? riskResults.currentRisk.toFixed(1) + '%' : 'N/A'}
Lifetime Risk: ${riskResults.lifetimeRisk !== null ? riskResults.lifetimeRisk.toFixed(1) + '%' : 'N/A'}
Optimal Risk: ${riskResults.optimalRisk !== null ? riskResults.optimalRisk.toFixed(1) + '%' : 'N/A'}

COMPLETE TREATMENT ADVICE
Please see the attached PDF document for detailed treatment advice.

Disclaimer: This information is for educational purposes only and should not replace professional medical advice.`)

    const mailtoLink = `mailto:?subject=${emailSubject}&body=${emailBody}`
    window.location.href = mailtoLink
  }

  const printTreatmentAdvice = () => {
    const printWindow = window.open('', '_blank')
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Visit Summary - Treatment Advice</title>
          <style>
            @media print {
              @page { margin: 1in; }
            }
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            .header { border-bottom: 3px solid #2980b9; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #2980b9; margin: 0; font-size: 28px; }
            .patient-info { background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 30px; }
            .risk-summary { background-color: #e8f4f8; padding: 20px; border-left: 4px solid #2980b9; margin-bottom: 30px; }
            .advice-section { margin-bottom: 25px; page-break-inside: avoid; }
            .advice-section h3 { color: #2980b9; border-bottom: 2px solid #2980b9; padding-bottom: 10px; margin-bottom: 15px; }
            .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Visit Summary</h1>
            <p>Below is a summary of patient's risk, treatment options, and treatment advice based on the data provided.</p>
            <div class="date">Generated: ${currentDate}</div>
          </div>
          <div class="patient-info">
            <h2>Patient Information</h2>
            <p><strong>Age:</strong> ${formData.age} years</p>
            <p><strong>Sex:</strong> ${formData.sex}</p>
            <p><strong>Race:</strong> ${formData.race}</p>
            <p><strong>Blood Pressure:</strong> ${formData.systolicBP}/${formData.diastolicBP} mmHg</p>
            <p><strong>Total Cholesterol:</strong> ${formData.totalCholesterol} mg/dL</p>
            <p><strong>HDL:</strong> ${formData.hdl} mg/dL</p>
            <p><strong>LDL:</strong> ${formData.ldl || 'Not provided'} mg/dL</p>
            <p><strong>Diabetes:</strong> ${formData.diabetes ? 'Yes' : 'No'}</p>
            <p><strong>Smoking Status:</strong> ${formData.smokingStatus}</p>
            <p><strong>Hypertension Treatment:</strong> ${formData.hypertensionTreatment ? 'Yes' : 'No'}</p>
            <p><strong>Statin Use:</strong> ${formData.statinUse ? 'Yes' : 'No'}</p>
            <p><strong>Aspirin Therapy:</strong> ${formData.aspirinTherapy ? 'Yes' : 'No'}</p>
          </div>
          <div class="risk-summary">
            <h2>Risk Assessment Summary</h2>
            <p><strong>Current 10-Year Stroke Risk:</strong> ${riskResults.currentRisk !== null ? riskResults.currentRisk.toFixed(1) + '%' : 'N/A'}</p>
            <p><strong>Lifetime Risk:</strong> ${riskResults.lifetimeRisk !== null ? riskResults.lifetimeRisk.toFixed(1) + '%' : 'N/A'}</p>
            <p><strong>Optimal Risk:</strong> ${riskResults.optimalRisk !== null ? riskResults.optimalRisk.toFixed(1) + '%' : 'N/A'}</p>
          </div>
          <h2 style="color: #2980b9; border-bottom: 2px solid #2980b9; padding-bottom: 10px; margin-top: 40px;">Complete Treatment Advice</h2>
          <p>Please refer to the TREATMENT ADVICE.pdf document for detailed treatment recommendations.</p>
          <div class="footer">
            <p><strong>Disclaimer:</strong> This information is for educational purposes only and should not replace professional medical advice.</p>
          </div>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
    
    setTimeout(() => {
      printWindow.focus()
      printWindow.print()
    }, 250)
  }

  const printWithCompleteAdvice = () => {
    printTreatmentAdvice()
  }

  if (!isOpen) return null

  const getRiskCategory = (risk) => {
    if (!risk) return { label: 'N/A', color: 'gray' }
    if (risk < 5) return { label: 'Low', color: 'green' }
    if (risk < 7.5) return { label: 'Borderline', color: 'yellow' }
    if (risk < 20) return { label: 'Intermediate', color: 'orange' }
    return { label: 'High', color: 'red' }
  }

  const currentRiskCategory = getRiskCategory(riskResults.currentRisk)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-8 py-6 rounded-t-2xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-deep-slate mb-2">Visit Summary</h2>
                <p className="text-gray-600 text-sm">
                  Below is a summary of patient's risk, treatment options, and treatment advice based on the data provided.
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-4">
              <button
                onClick={emailTreatmentAdvice}
                className="flex items-center gap-2 px-6 py-3 bg-[#2980b9] hover:bg-[#2471a3] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <Mail className="w-5 h-5" />
                Email Advice
              </button>
              <button
                onClick={printWithCompleteAdvice}
                className="flex items-center gap-2 px-6 py-3 bg-[#2980b9] hover:bg-[#2471a3] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <Printer className="w-5 h-5" />
                Print with Complete Treatment Advice
              </button>
              <button
                onClick={printTreatmentAdvice}
                className="flex items-center gap-2 px-6 py-3 bg-[#2980b9] hover:bg-[#2471a3] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <Printer className="w-5 h-5" />
                Print
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Treatment Advice Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-deep-slate">Treatment Advice*</h3>
                <button
                  onClick={expandAllAdvice}
                  className="text-[#2980b9] hover:text-[#2471a3] text-sm font-medium underline"
                >
                  Expand All
                </button>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
                {/* LDL-C Management */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('ldl')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.ldl ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">LDL-C Management (for this Patient)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.ldl && (
                    <div className="px-4 pb-4 text-sm text-gray-700 space-y-2">
                      <p className="font-semibold">Target LDL-C Levels:</p>
                      <p>Current LDL-C: {formData.ldl || 'Not provided'} mg/dL</p>
                      {riskResults.currentRisk !== null && (
                        <p>Based on your {riskResults.currentRisk.toFixed(1)}% risk, target LDL-C should be &lt;100 mg/dL (or &lt;70 mg/dL if high risk factors present).</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Tobacco Cessation */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('tobacco')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.tobacco ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Tobacco Cessation (for this Patient)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.tobacco && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      {formData.smokingStatus === 'Current' ? (
                        <p className="text-red-600 font-semibold">Smoking cessation is strongly recommended to reduce your stroke risk.</p>
                      ) : (
                        <p className="text-green-600 font-semibold">Continue to avoid tobacco products.</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Diabetes Management */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('diabetes')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.diabetes ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Diabetes Mellitus Management (General)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.diabetes && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      <p>Target HbA1c: &lt;7% for most patients. Work with your healthcare provider to optimize diabetes management.</p>
                    </div>
                  )}
                </div>

                {/* Lifestyle Recommendations */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('lifestyle')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.lifestyle ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Lifestyle Recommendations (General)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.lifestyle && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      <p>Maintain a heart-healthy diet, regular physical activity (150 min/week), and healthy weight.</p>
                    </div>
                  )}
                </div>

                {/* Aspirin Use Recommendations */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('aspirin')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.aspirin ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Aspirin Use Recommendations (for this Patient)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.aspirin && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      {riskResults.currentRisk >= 7.5 ? (
                        <p>Low-dose aspirin may be considered. Discuss with your healthcare provider.</p>
                      ) : (
                        <p>Low-dose aspirin is generally not recommended for low-risk patients.</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Immunization Practice */}
                <div className="border-b border-gray-200">
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('immunization')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.immunization ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Immunization Practice (General)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.immunization && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      <p>Stay up-to-date with recommended vaccinations: Influenza, COVID-19, Pneumococcal, Shingles, Tdap.</p>
                    </div>
                  )}
                </div>

                {/* Therapy Safety Information */}
                <div>
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => {
                        toggleAdviceSection('safety')
                        openTreatmentAdvicePdf()
                      }}
                      className="flex-1 flex items-center gap-3 text-left"
                    >
                      <ChevronRight 
                        className={`w-5 h-5 text-[#2980b9] transition-transform ${
                          expandedAdvice.safety ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-semibold text-gray-800">Therapy Safety Information (General)</span>
                    </button>
                    <button
                      onClick={openTreatmentAdvicePdf}
                      className="ml-2 p-2 text-[#2980b9] hover:bg-blue-50 rounded transition-colors"
                      title="View PDF"
                    >
                      <FileText className="w-5 h-5" />
                    </button>
                  </div>
                  {expandedAdvice.safety && (
                    <div className="px-4 pb-4 text-sm text-gray-700">
                      <p>Always consult with your healthcare provider before making changes to your treatment plan.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="text-xs text-gray-600 mt-4">
              <p>* Treatment advice should be individualized based on patient-specific factors and discussed with a healthcare provider.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default AdviceModal
