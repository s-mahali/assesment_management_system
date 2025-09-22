 

export const reportConfig = {
  "as_hr_02": {
    templateName: "standard_report",
    sections: {
      "Key Body Vitals": {
        fields: [
          {
            label: "Overall Score",
            path: "accuracy",
            unit: "%",
            classification: [
              { range: [80, 100], label: "Excellent", color: "green" },
              { range: [60, 79], label: "Good", color: "orange" },
              { range: [0, 59], label: "Needs Improvement", color: "red" }
            ]
          },
          {
            label: "Heart Rate",
            path: "vitalsMap.vitals.heart_rate",
            unit: "bpm",
            classification: [
              { range: [60, 100], label: "Normal", color: "green" },
              { range: [101, 120], label: "Elevated", color: "orange" },
              { range: [0, 59], label: "Low", color: "red" },
              { range: [121, 300], label: "High", color: "red" }
            ]
          },
          {
            label: "BP (Systolic)",
            path: "vitalsMap.vitals.bp_sys",
            unit: "mmHg",
            classification: [
              { range: [90, 120], label: "Normal", color: "green" },
              { range: [121, 139], label: "Elevated", color: "orange" },
              { range: [140, 300], label: "High", color: "red" },
              { range: [0, 89], label: "Low", color: "red" }
            ]
          },
          {
            label: "BP (Diastolic)",
            path: "vitalsMap.vitals.bp_dia",
            unit: "mmHg",
            classification: [
              { range: [60, 80], label: "Normal", color: "green" },
              { range: [81, 89], label: "Elevated", color: "orange" },
              { range: [90, 300], label: "High", color: "red" },
              { range: [0, 59], label: "Low", color: "red" }
            ]
          },
          {
            label: "Respiratory Rate",
            path: "vitalsMap.vitals.resp_rate",
            unit: "br/min",
            classification: [
              { range: [12, 20], label: "Normal", color: "green" },
              { range: [21, 30], label: "Elevated", color: "orange" },
              { range: [0, 11], label: "Low", color: "red" },
              { range: [31, 100], label: "High", color: "red" }
            ]
          },
          {
            label: "Oxygen Saturation",
            path: "vitalsMap.vitals.oxy_sat_prcnt",
            unit: "%",
            classification: [
              { range: [95, 100], label: "Normal", color: "green" },
              { range: [90, 94], label: "Low", color: "orange" },
              { range: [0, 89], label: "Critical", color: "red" }
            ]
          }
        ]
      },
      "Body Composition": {
        fields: [
          {
            label: "BMI",
            path: "bodyCompositionData.BMI",
            unit: "",
            classification: [
              { range: [18.5, 24.9], label: "Normal", color: "green" },
              { range: [25, 29.9], label: "Overweight", color: "orange" },
              { range: [30, 100], label: "Obese", color: "red" },
              { range: [0, 18.4], label: "Underweight", color: "red" }
            ]
          },
          {
            label: "Body Fat %",
            path: "bodyCompositionData.BFC",
            unit: "%",
            classification: [
              { range: [0, 20], label: "Low", color: "green" },
              { range: [20.1, 30], label: "Medium", color: "orange" },
              { range: [30.1, 100], label: "High", color: "red" }
            ]
          }
        ]
      }
    }
  },
  "as_card_01": {
    templateName: "standard_report",
    sections: {
      "Cardiac Summary": {
        fields: [
          {
            label: "Assessment Score",
            path: "accuracy",
            unit: "%",
            classification: [
              { range: [80, 100], label: "Excellent", color: "green" },
              { range: [60, 79], label: "Good", color: "orange" },
              { range: [0, 59], label: "Needs Review", color: "red" }
            ]
          },
          {
            label: "Heart Rate",
            path: "vitalsMap.vitals.heart_rate",
            unit: "bpm",
            classification: [
              { range: [60, 100], label: "Normal", color: "green" },
              { range: [50, 59], label: "Bradycardia", color: "orange" },
              { range: [101, 120], label: "Tachycardia", color: "orange" },
              { range: [0, 49], label: "Critical Low", color: "red" },
              { range: [121, 300], label: "Critical High", color: "red" }
            ]
          },
          {
            label: "Cardiac Output",
            path: "vitalsMap.metadata.cardiovascular.cardiac_out",
            unit: "L/min",
            classification: [
              { range: [4.0, 8.0], label: "Normal", color: "green" },
              { range: [3.0, 3.9], label: "Low", color: "orange" },
              { range: [8.1, 15.0], label: "High", color: "orange" },
              { range: [0, 2.9], label: "Critical Low", color: "red" },
              { range: [15.1, 100], label: "Critical High", color: "red" }
            ]
          }
        ]
      }
    }
  }
};