import http from "k6/http";
import { check, sleep } from "k6";
import { ENV } from "../config/env.js";
import { authHeaders } from "../utils/headers.js";
import { pdfPayload } from "../payloads/pdfPayload.js";

export function pdfTest() {
  const url = `${ENV.BASE_URL}/api/generate-pdf`;

  const res = http.post(url, JSON.stringify(pdfPayload), authHeaders());

  check(res, {
    "status 200/201": (r) => r.status === 200 || r.status === 201,
    "valid PDF binary": (r) => r.body && r.body.length > 100,
  });

  sleep(1);
}
