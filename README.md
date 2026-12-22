# Priority inbox and maintenance scheduling

Two Express services share a logging module. Both use small synthetic examples when EVALUATION_URL is unset. Node 20 or later is recommended.

## Install and check

From the repository root run

```sh
npm install --prefix logging_middleware
npm install --prefix notification_app_be
npm install --prefix vehicle_maintence_scheduler
node test-local.cjs
```

The tests start temporary loopback servers and verify priority ordering and a capacity-constrained schedule. Start each service in its own terminal for manual use.

| Command | Request | Expected result with example data |
| --- | --- | --- |
| `node notification_app_be/index.js` | GET http://127.0.0.1:3002/api/priority-inbox | Placement ahead of Event |
| `node vehicle_maintence_scheduler/index.js` | POST http://127.0.0.1:3001/api/schedule | Tasks B and C use five hours with impact nine |

For authorized live exercises, set EVALUATION_URL to a trusted HTTPS base URL without a trailing slash and set AUTH_TOKEN privately. This sends authenticated requests and log events to that service. Leave both unset for local testing.
