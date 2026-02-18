# Stroke Risk Estimator

A responsive, web-based Stroke Risk Estimator application built with React.js and Tailwind CSS. This tool calculates 10-year and lifetime stroke risk based on patient demographics, vitals, lab values, and medical history.

## Features

- **Real-time Risk Calculation**: Automatically updates risk percentages as inputs change
- **Comprehensive Input Fields**: 
  - Demographics (Age, Sex, Race)
  - Blood Pressure (Systolic & Diastolic)
  - Cholesterol Levels (Total, HDL, LDL)
  - Medical History (Diabetes, Smoking, Medications)
- **Risk Dashboard**: Displays Current 10-Year Risk, Lifetime Risk, and Optimal Risk
- **Color-coded Risk Categories**: Low, Borderline, Intermediate, High
- **Interactive Tabs**: Estimate Risk, Therapy Impact, and Advice sections
- **Tooltips**: Information icons with helpful explanations
- **Fully Responsive**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool and dev server

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Project Structure

```
cardiac tool/
├── src/
│   ├── components/
│   │   └── StrokeRiskEstimator.jsx  # Main component
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles with Tailwind
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind configuration
└── postcss.config.js                 # PostCSS configuration
```

## Risk Calculation

**Note**: The current implementation uses placeholder calculations. To implement actual medical algorithms:

1. Replace the `calculateStrokeRisk()` function in `StrokeRiskEstimator.jsx`
2. Implement the Pooled Cohort Equations (PCE) or your specific stroke-risk algorithm
3. Ensure calculations follow medical guidelines and are validated

## Input Ranges

- **Age**: 20-79 years
- **Systolic BP**: 90-200 mmHg
- **Diastolic BP**: 60-130 mmHg
- **Total Cholesterol**: 100-400 mg/dL
- **HDL**: 20-150 mg/dL
- **LDL**: 50-300 mg/dL

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for medical/educational purposes. Ensure proper validation before clinical use.
