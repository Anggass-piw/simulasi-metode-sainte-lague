/* Wiring antarmuka simulasi Sainte-Lague: input suara, ambang batas, kursi, tabel, dan grafik batang. */
(function () {
  "use strict";
  var DEFAULT_DAPIL = {
    nama: "Dapil Contoh - Kota X", kursi: 8, ambang_batas_persen: 4,
    partai: [{ nama: "Partai A", suara: 120000 }, { nama: "Partai B", suara: 95000 }, { nama: "Partai C", suara: 78000 },
             { nama: "Partai D", suara: 62000 }, { nama: "Partai E", suara: 41000 }, { nama: "Partai F", suara: 18000 }]
  };
  var state = { dapil: DEFAULT_DAPIL };

  function el(id) { return document.getElementById(id); }

  function readInputs() {
    var rows = document.querySelectorAll("#baris-partai .baris");
    var parties = [];
    rows.forEach(function (row) {
      var nama = row.querySelector(".nama").value;
      var suara = Number(row.querySelector(".suara").value) || 0;
      parties.push({ name: nama, votes: suara });
    });
    return { parties: parties, seats: Number(el("jumlah-kursi").value) || 0, threshold: Number(el("ambang-batas").value) || 0 };
  }

  function renderPartyInputs(parties) {
    var wrap = el("baris-partai");
    wrap.innerHTML = "";
    parties.forEach(function (p) {
      var div = document.createElement("div");
      div.className = "baris";
      div.innerHTML = "<input class='nama' type='text' value='" + p.nama + "' aria-label='Nama partai'>" +
                      "<input class='suara' type='number' min='0' step='1000' value='" + p.suara + "' aria-label='Jumlah suara'>" +
                      "<button type='button' class='hapus' title='Hapus partai'>&times;</button>";
      div.querySelector(".hapus").addEventListener("click", function () { div.remove(); hitung(); });
      wrap.appendChild(div);
    });
  }

  function renderSeats(parties, totalSeats) {
    var wrap = el("grafik-kursi");
    wrap.innerHTML = "";
    var maxSeats = Math.max.apply(null, parties.map(function (p) { return p.seats; }).concat([1]));
    parties.forEach(function (p) {
      var row = document.createElement("div");
      row.className = "baris-kursi" + (p.passedThreshold ? "" : " gugur");
      var width = (p.seats / Math.max(totalSeats, 1)) * 100;
      row.innerHTML = "<span class='label-partai'>" + p.name + (p.passedThreshold ? "" : " <em>(di bawah ambang)</em>") + "</span>" +
                      "<div class='track'><div class='isi' style='width:" + width + "%'></div></div>" +
                      "<span class='nilai'>" + p.seats + " kursi (" + p.votePct.toFixed(1) + "% suara)</span>";
      wrap.appendChild(row);
    });
    if (maxSeats === 0) wrap.innerHTML = "<p class='kosong'>Masukkan suara partai untuk memulai simulasi.</p>";
  }

  function hitung() {
    var inp = readInputs();
    var SL = window.SainteLague, DT = window.DivisorsTable;
    if (!SL || !DT) return;
    var result = SL.sainteLagueAllocation(inp.parties, inp.seats, inp.threshold);
    var stages = DT.buildDivisorsTable(inp.parties, inp.seats, inp.threshold);
    var totalSuara = result.reduce(function (s, p) { return s + p.votes; }, 0);
    el("ringkasan").textContent = result.length
      ? "Total suara sah: " + totalSuara.toLocaleString("id-ID") + " | " + inp.seats + " kursi dibagi ke " +
        result.filter(function (p) { return p.seats > 0; }).length + " partai (ambang batas " + inp.threshold + "%)."
      : "Belum ada data partai.";
    renderSeats(result, inp.seats);
    DT.renderDivisorsTable(el("tabel-pembagi"), stages);
  }

  function loadDemo() {
    fetch("data/sample_dapil.json").then(function (r) { if (!r.ok) throw new Error("gagal"); return r.json(); })
      .then(function (d) {
        state.dapil = { nama: d.nama, kursi: d.kursi, ambang_batas_persen: d.ambang_batas_persen,
                        partai: d.partai.map(function (p) { return { nama: p.nama, suara: p.suara }; }) };
        applyDemo();
      }).catch(function () { applyDemo(); });
  }

  function applyDemo() {
    var d = state.dapil;
    el("judul-dapil").textContent = d.nama || "Simulasi Dapil";
    el("jumlah-kursi").value = d.kursi;
    el("ambang-batas").value = d.ambang_batas_persen;
    renderPartyInputs(d.partai);
    hitung();
  }

  function init() {
    if (!el("baris-partai")) return;
    el("tombol-hitung").addEventListener("click", hitung);
    el("jumlah-kursi").addEventListener("input", hitung);
    el("ambang-batas").addEventListener("input", hitung);
    el("baris-partai").addEventListener("input", hitung);
    el("tombol-tambah").addEventListener("click", function () {
      var div = document.createElement("div"); div.className = "baris";
      div.innerHTML = "<input class='nama' type='text' placeholder='Nama partai baru' value='Partai Baru' aria-label='Nama partai'>" +
                      "<input class='suara' type='number' min='0' step='1000' value='10000' aria-label='Jumlah suara'>" +
                      "<button type='button' class='hapus' title='Hapus partai'>&times;</button>";
      div.querySelector(".hapus").addEventListener("click", function () { div.remove(); hitung(); });
      el("baris-partai").appendChild(div); hitung();
    });
    el("tombol-reset").addEventListener("click", loadDemo);
    loadDemo();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
