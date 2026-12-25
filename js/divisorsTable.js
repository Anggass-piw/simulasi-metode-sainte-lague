/* Tabel pembagi Sainte-Lague: daftar hasil bagi suara/(2k+1) dan kursi per tahap. */
(function (root) {
  "use strict";

  function buildDivisorsTable(parties, seats, thresholdPct) {
    var core = root.SainteLague || (typeof require !== "undefined" ? require("./sainteLague.js") : null);
    var result = core.allocationStages(parties, seats, thresholdPct);
    var rows = [];
    result.stages.forEach(function (st) {
      rows.push({ tahap: st.seatNumber, partai: st.winner, suara: st.votes, pembagi: st.divisor,
                  hasilBagi: Math.round(st.quotient * 100) / 100 });
    });
    return { rows: rows, parties: result.parties, totalVotes: result.totalVotes, seatsTotal: result.seatsTotal };
  }

  function renderDivisorsTable(container, stages) {
    var rows = stages.rows;
    var html = "<table class='tabel-pembagi'><thead><tr><th>Kursi ke-</th><th>Partai</th><th>Suara</th><th>Pembagi</th><th>Hasil bagi</th></tr></thead><tbody>";
    rows.forEach(function (r) {
      html += "<tr><td>" + r.tahap + "</td><td>" + r.partai + "</td><td>" + r.suara.toLocaleString("id-ID") +
              "</td><td>" + r.pembagi + "</td><td>" + r.hasilBagi.toLocaleString("id-ID") + "</td></tr>";
    });
    html += "</tbody></table>";
    if (rows.length === 0) { html = "<p class='kosong'>Tidak ada partai yang lolos ambang batas.</p>"; }
    if (container) container.innerHTML = html;
  }

  var api = { buildDivisorsTable: buildDivisorsTable, renderDivisorsTable: renderDivisorsTable };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  root.DivisorsTable = api;
})(typeof window !== "undefined" ? window : this);
