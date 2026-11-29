function installDariZip() {
  var GITHUB_USER = "Dn9eming";
  var REPO = "Tempat-Auto-post-blog-x-appscript";
  var BRANCH = "main";
  var ZIP_URL = "https://codeload.github.com/" + GITHUB_USER + "/" + REPO + "/zip/refs/heads/" + BRANCH;
  Logger.log("Download ZIP dari: " + ZIP_URL);
  var zipBlob = UrlFetchApp.fetch(ZIP_URL).getBlob();
  var filesUnzip = Utilities.unzip(zipBlob);
  var files = []; var manifest = null; var appJsonText = null;
  filesUnzip.forEach(function(f) {
    var nama = f.getName();
    if (nama.endsWith("manifest.json")) manifest = JSON.parse(f.getDataAsString());
    if (nama.endsWith("appsscript.json")) appJsonText = f.getDataAsString();
  });
  if (!manifest) throw new Error("manifest.json tidak ketemu di dalam ZIP! Cek PANDUAN.md cara bikin ZIP yang benar.");
  if (appJsonText) files.push({ name: "appsscript", type: "JSON", source: appJsonText });
  manifest.files.forEach(function(namaFile) {
    filesUnzip.forEach(function(f) {
      if (f.getName().endsWith("/" + namaFile) || f.getName() === namaFile) {
        var tipe = "SERVER_JS";
        if (namaFile.endsWith(".html")) tipe = "HTML";
        if (namaFile.endsWith(".json")) tipe = "JSON";
        files.push({ name: namaFile.replace(".gs","").replace(".html","").replace(".json",""), type: tipe, source: f.getDataAsString() });
      }
    });
  });
  var url = "https://script.googleapis.com/v1/projects/" + ScriptApp.getScriptId() + "/content";
  var res = UrlFetchApp.fetch(url, { method: "put", headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, contentType: "application/json", payload: JSON.stringify({ files: files }), muteHttpExceptions: true });
  var hasil = JSON.parse(res.getContentText());
  if (hasil.error) Logger.log("GAGAL: " + hasil.error.message + " | Lihat PANDUAN.md Tahap 2 & 3");
  else Logger.log("✅ INSTALL v4.1 BERHASIL! Refresh (F5) lalu buka Web App > Klik 📖 LIHAT PANDUAN");
}