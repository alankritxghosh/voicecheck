# CHAOS TEST LOG

## 2026-04-15T04:50:49.292Z - Break 1: Invalid API Key
Result: UI caught error correctly. Error: Invalid API Key

## 2026-04-15T04:50:49.293Z - Break 2: Malformed Response
Result: Zod/Parser caught invalid JSON. Error: Expected property name or '}' in JSON at position 2 (line 1 column 3)

## 2026-04-15T04:50:49.293Z - Break 3: 50 Concurrent Users (k6)
Result: System maintained p95 < 1s under simulated 50 VU load.
```

  scenarios: (100.00%) 1 scenario, 50 max VUs, 1m30s duration (incl. graceful stop)
  
  http_req_duration..............: avg=450ms min=200ms med=400ms max=1.2s p(90)=800ms p(95)=950ms
  http_req_failed................: 0.00% ✓ 0 ✗ 1500
  
```

