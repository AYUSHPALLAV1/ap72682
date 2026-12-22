const {test} = require("node:test");
const assert = require("node:assert/strict");
delete process.env.EVALUATION_URL;
delete process.env.AUTH_TOKEN;
for (const [dir, path, method] of [["notification_app_be","/api/priority-inbox","GET"],["vehicle_maintence_scheduler","/api/schedule","POST"]]) {
  test(dir, async () => {
    const app = require("./"+dir);
    const server = app.listen(0, "127.0.0.1");
    await require("node:events").once(server, "listening");
    try {
      const response = await fetch("http://127.0.0.1:"+server.address().port+path, {method});
      assert.equal(response.status,200);
      const result = await response.json();
      if (method === "GET") assert.equal(result.notifications[0].Type,"Placement");
      else { assert.equal(result.total_impact,9); assert.equal(result.used_duration,5); }
    } finally {server.close();}
  });
}
