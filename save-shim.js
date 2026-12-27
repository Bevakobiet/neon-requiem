// Neon Requiem static (GitHub Pages) save shim.
// The Muse Space version saves through three server actions
// (getSave / putSave / resetSave) POSTed to ./actions.
// On static hosting there is no server, so this shim intercepts
// those calls and answers from the player's own browser storage.
// Save format is unchanged: one JSON string. NR4 export/import
// codes move saves between the Space, this page, and any APK.
(function () {
  var KEY = "neon-requiem-save-v1";
  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    var isActions = /(^|\/)actions(\?|$)/.test(url);
    if (!isActions || !init || (init.method || "GET").toUpperCase() !== "POST") {
      return realFetch(input, init);
    }
    var body = {};
    try { body = JSON.parse(init.body || "{}"); } catch (e) { /* fall through */ }
    var data = null;
    try {
      if (body.action === "getSave") {
        data = { state: window.localStorage.getItem(KEY) };
      } else if (body.action === "putSave") {
        if (body.args && typeof body.args.state === "string") {
          window.localStorage.setItem(KEY, body.args.state);
        }
        data = { ok: true };
      } else if (body.action === "resetSave") {
        window.localStorage.removeItem(KEY);
        data = { ok: true };
      } else {
        return Promise.resolve(new Response(
          JSON.stringify({ error: "unknown action: " + body.action }),
          { status: 400, headers: { "content-type": "application/json" } }
        ));
      }
    } catch (err) {
      return Promise.resolve(new Response(
        JSON.stringify({ error: String(err) }),
        { status: 500, headers: { "content-type": "application/json" } }
      ));
    }
    return Promise.resolve(new Response(
      JSON.stringify({ data: data }),
      { status: 200, headers: { "content-type": "application/json" } }
    ));
  };
})();
