// Flow Designer script to call external risk evaluator
(function execute(inputs, outputs) {
  var change = inputs.change;
  var payload = {
    change_sys_id: change.sys_id,
    short_description: change.short_description,
    planned_start: change.start_date,
    cmdb: change.cmdb_ci
  };
  var r = new sn_ws.RESTMessageV2();
  r.setHttpMethod('POST');
  r.setEndpoint('https://YOUR_RISK_SERVICE_HOST/api/evaluate_change');
  r.setRequestHeader('Content-Type', 'application/json');
  r.setRequestBody(JSON.stringify(payload));
  var resp = r.execute();
  outputs.risk_response = resp.getBody();
})(inputs, outputs);
