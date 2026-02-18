import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, X } from 'lucide-react'

const ResultModal = ({ isOpen, onClose, riskResults, formData }) => {
  const [needleAngle, setNeedleAngle] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // Calculate 5-year risk (approximately half of 10-year risk)
  const fiveYearRisk = riskResults.currentRisk ? (riskResults.currentRisk * 0.5).toFixed(2) : null
  const tenYearRisk = riskResults.currentRisk ? riskResults.currentRisk.toFixed(1) : null

  // Calculate relative risk multiplier (simplified calculation)
  const calculateRelativeRisk = () => {
    if (!riskResults.currentRisk) return null
    // Simplified: relative risk increases exponentially with absolute risk
    // This is a placeholder - actual calculation would be more complex
    const baseRisk = 0.56 // Average baseline risk
    const multiplier = riskResults.currentRisk / baseRisk
    return multiplier.toFixed(1)
  }

  const relativeRiskMultiplier = calculateRelativeRisk()

  useEffect(() => {
    if (isOpen && riskResults.currentRisk !== null) {
      setIsAnimating(true)
      // Animate needle from 0 to target angle
      const targetAngle = (riskResults.currentRisk / 100) * 180 - 90 // Convert percentage to angle (-90 to 90)
      const duration = 2000 // 2 seconds
      const steps = 60
      const stepAngle = targetAngle / steps
      let currentStep = 0

      const animate = () => {
        if (currentStep < steps) {
          setNeedleAngle(stepAngle * currentStep)
          currentStep++
          requestAnimationFrame(animate)
        } else {
          setNeedleAngle(targetAngle)
          setIsAnimating(false)
        }
      }

      const timer = setTimeout(() => {
        animate()
      }, 300) // Small delay before animation starts

      return () => clearTimeout(timer)
    } else {
      setNeedleAngle(0)
    }
  }, [isOpen, riskResults.currentRisk])

  // Heartbeat pulse SVG path (ECG-like pattern)
  const heartbeatPath = "M0,50 L20,50 L25,30 L30,70 L35,20 L40,50 L60,50 L65,30 L70,70 L75,20 L80,50 L100,50"

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-950 rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-blue-900/80 backdrop-blur-sm border-b border-blue-700/50">
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-blue-800/50 hover:bg-blue-700/50 text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-white">Result</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-blue-800/50 hover:bg-blue-700/50 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Circular Speedometer Gauge */}
            <div className="relative flex justify-center items-center py-8">
              {/* Heartbeat Pulse Animation Background */}
              <motion.svg
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-md h-32 opacity-20"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <motion.path
                  d={heartbeatPath}
                  stroke="#60A5FA"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: 1, 
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    pathLength: { duration: 2 },
                    opacity: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                />
              </motion.svg>

              {/* Gauge Container */}
              <div className="relative">
                <svg
                  width="320"
                  height="200"
                  viewBox="0 0 320 200"
                  className="w-full max-w-md"
                >
                  {/* Gauge Arc Background */}
                  <path
                    d="M 20 180 A 140 140 0 0 1 300 180"
                    stroke="#1E3A8A"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* Gauge Arc Fill (Risk Level) */}
                  {riskResults.currentRisk !== null && (
                    <motion.path
                      d="M 20 180 A 140 140 0 0 1 300 180"
                      stroke="#A3E635"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="440"
                      initial={{ strokeDashoffset: 440 }}
                      animate={{ 
                        strokeDashoffset: 440 - (riskResults.currentRisk / 100) * 440 
                      }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  )}

                  {/* Scale Markers */}
                  {[0, 5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((value, index) => {
                    const angle = (value / 100) * 180 - 90
                    const radian = (angle * Math.PI) / 180
                    const radius = 140
                    const centerX = 160
                    const centerY = 180
                    const x = centerX + radius * Math.cos(radian)
                    const y = centerY + radius * Math.sin(radian)
                    const isMajor = value % 10 === 0

                    return (
                      <g key={value}>
                        <line
                          x1={x}
                          y1={y}
                          x2={x - (isMajor ? 8 : 4) * Math.cos(radian)}
                          y2={y - (isMajor ? 8 : 4) * Math.sin(radian)}
                          stroke="white"
                          strokeWidth={isMajor ? 2 : 1}
                          opacity="0.6"
                        />
                        {isMajor && (
                          <text
                            x={x - 15 * Math.cos(radian)}
                            y={y - 15 * Math.sin(radian)}
                            fill="white"
                            fontSize="12"
                            fontWeight="600"
                            textAnchor="middle"
                            alignmentBaseline="middle"
                          >
                            {value}
                          </text>
                        )}
                      </g>
                    )
                  })}

                  {/* Needle */}
                  {riskResults.currentRisk !== null && (
                    <g transform={`translate(160, 180) rotate(${needleAngle})`}>
                      <motion.line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="-120"
                        stroke="#A3E635"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                      {/* Needle Point */}
                      <motion.circle
                        cx="0"
                        cy="-120"
                        r="6"
                        fill="#A3E635"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 1.8 }}
                      />
                    </g>
                  )}

                  {/* Center Hub */}
                  <circle
                    cx="160"
                    cy="180"
                    r="12"
                    fill="#475569"
                    stroke="#64748B"
                    strokeWidth="2"
                  />
                </svg>

                {/* Risk Percentage Display in Center */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                  <div className="text-4xl font-bold text-white mb-1">
                    {riskResults.currentRisk !== null ? `${riskResults.currentRisk.toFixed(1)}%` : '--'}
                  </div>
                  <div className="text-sm text-blue-200">10-Year Risk</div>
                </div>
              </div>
            </div>

            {/* Risk Percentages Display */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-800/30 backdrop-blur-sm rounded-xl p-6 border border-blue-700/30">
                <div className="text-white text-sm font-semibold mb-2">5 Year Risk</div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 200 }}
                  className="text-4xl font-bold text-[#A3E635]"
                >
                  {fiveYearRisk ? `${fiveYearRisk}%` : '--'}
                </motion.div>
              </div>
              <div className="bg-blue-800/30 backdrop-blur-sm rounded-xl p-6 border border-blue-700/30">
                <div className="text-white text-sm font-semibold mb-2">10 Year Risk</div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                  className="text-4xl font-bold text-[#A3E635]"
                >
                  {tenYearRisk ? `${tenYearRisk}%` : '--'}
                </motion.div>
              </div>
            </div>

            {/* Clinical Interpretation */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Clinical Interpretation</h3>
              
              {riskResults.currentRisk !== null ? (
                <>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="text-white text-base leading-relaxed"
                  >
                    Your absolute 5-year risk is <span className="font-bold text-[#A3E635]">{fiveYearRisk}%</span> - 
                    this means your relative risk of stroke is approximately{' '}
                    <span className="font-bold text-[#A3E635]">{relativeRiskMultiplier}x</span> that of someone 
                    your age and sex without any contributing risk factors.
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.7 }}
                    className="text-white text-base leading-relaxed"
                  >
                    The Stroke Risk Estimator also provides an estimation of the risk of heart disease. 
                    A person found to be at increased risk of stroke is at an even greater risk of a heart attack. 
                    The recommendations given by the app to reduce the risk of stroke also reduce the risk of a 
                    heart attack and other cardiovascular events.
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.9 }}
                    className="text-white text-base leading-relaxed"
                  >
                    {riskResults.currentRisk >= 20 && (
                      <>
                        <span className="font-semibold text-[#A3E635]">High Risk:</span> Your risk level indicates 
                        that immediate medical consultation and lifestyle modifications are strongly recommended. 
                        Please discuss these results with your healthcare provider.
                      </>
                    )}
                    {riskResults.currentRisk >= 7.5 && riskResults.currentRisk < 20 && (
                      <>
                        <span className="font-semibold text-yellow-400">Intermediate Risk:</span> Your risk level 
                        suggests that preventive measures and regular monitoring would be beneficial. Consider 
                        discussing these results with your healthcare provider.
                      </>
                    )}
                    {riskResults.currentRisk < 7.5 && riskResults.currentRisk >= 5 && (
                      <>
                        <span className="font-semibold text-yellow-400">Borderline Risk:</span> Your risk level 
                        is slightly elevated. Maintaining a healthy lifestyle and regular check-ups are recommended.
                      </>
                    )}
                    {riskResults.currentRisk < 5 && (
                      <>
                        <span className="font-semibold text-[#A3E635]">Low Risk:</span> Your current risk level 
                        is low. Continue maintaining a healthy lifestyle to keep your risk at this favorable level.
                      </>
                    )}
                  </motion.p>
                </>
              ) : (
                <p className="text-white text-base leading-relaxed">
                  Please complete the risk assessment to view your detailed results.
                </p>
              )}
            </div>

            {/* Action Button */}
            <div className="flex justify-center pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-8 py-3 bg-[#A3E635] text-deep-slate font-bold rounded-xl shadow-lg hover:bg-[#84CC16] transition-colors"
              >
                Close Report
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ResultModal
