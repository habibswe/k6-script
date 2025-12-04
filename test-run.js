import { pdfTest } from "./tests/pdfTest.js";
export { pdfTest };

export const options = {
  thresholds: {
    http_req_duration: ["p(95) < 8000"],   // 8s max for PDF generation
    http_req_failed: ["rate < 0.02"],      // < 2% failures allowed
  },

  scenarios: {
    load_test: {
      executor: "ramping-vus",
      stages: [
        { duration: "20s", target: 10 },   // ramp-up
        { duration: "40s", target: 10 },   // constant load
        { duration: "20s", target: 0 },    // ramp-down
      ],
      exec: "pdfTest",
    },

    spike_test: {
      executor: "constant-vus",
      vus: 50,
      duration: "30s",
      exec: "pdfTest",
      startTime: "1m",
    },

    soak_test: {
      executor: "constant-vus",
      vus: 5,
      duration: "3m",
      exec: "pdfTest",
      startTime: "1m30s",
    },
  },
};
