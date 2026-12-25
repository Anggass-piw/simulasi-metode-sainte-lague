/* Metode Sainte-Lague (pembagi ganjil 1, 3, 5, ...) - logika perhitungan berdiri sendiri. */
(function (root) {
  "use strict";

  function normalizeVotes(parties) {
    return parties
      .map(function (p) { return { name: String(p.name || "").trim() || "Tanpa Nama", votes: Math.max(0, Number(p.votes) || 0) }; })
      .filter(function (p) { return p.name.length > 0; });
  }

  function eligibleParties(parties, thresholdPct) {
    var total = parties.reduce(function (s, p) { return s + p.votes; }, 0);
    if (total <= 0) return [];
    return parties.filter(function (p) { return (p.votes / total) * 100 >= (Number(thresholdPct) || 0); });
  }

  /* Tahap per tahap: kursi ke-k diberikan ke partai dengan suara / (2*kursi + 1) tertinggi. */
  function allocationStages(parties, seats, thresholdPct) {
    var all = normalizeVotes(parties);
    var totalVotes = all.reduce(function (s, p) { return s + p.votes; }, 0);
    var eligible = eligibleParties(all, thresholdPct);
    var byName = eligible.map(function (p) { return { name: p.name, votes: p.votes, seats: 0, passedThreshold: true }; });
    var eliminated = all.filter(function (p) { return eligible.indexOf(p) === -1; }).map(function (p) {
      return { name: p.name, votes: p.votes, seats: 0, passedThreshold: false };
    });
    var stages = [];
    var remaining = Math.max(0, Math.floor(Number(seats) || 0));
    if (eligible.length === 0 || totalVotes <= 0) {
      return { totalVotes: totalVotes, stages: stages, parties: byName.concat(eliminated), seatsTotal: remaining, rows: eliminated };
    }
    for (var k = 1; k <= remaining; k++) {
      var best = 0;
      var bestQuotient = -1;
      for (var i = 0; i < byName.length; i++) {
        var q = byName[i].votes / (2 * byName[i].seats + 1);
        if (q > bestQuotient + 1e-12) { bestQuotient = q; best = i; }
      }
      byName[best].seats += 1;
      stages.push({
        seatNumber: k,
        winner: byName[best].name,
        votes: byName[best].votes,
        divisor: 2 * (byName[best].seats - 1) + 1,
        quotient: bestQuotient,
        seatsAfter: byName.map(function (p) { return { name: p.name, seats: p.seats }; })
      });
    }
    return { totalVotes: totalVotes, stages: stages, parties: byName.concat(eliminated), seatsTotal: remaining, rows: byName.concat(eliminated) };
  }

  function sainteLagueAllocation(parties, seats, thresholdPct) {
    var r = allocationStages(parties, seats, thresholdPct);
    return r.parties.map(function (p) {
      return { name: p.name, votes: p.votes, seats: p.seats, votePct: r.totalVotes ? (p.votes / r.totalVotes) * 100 : 0,
               seatPct: r.seatsTotal ? (p.seats / r.seatsTotal) * 100 : 0, passedThreshold: p.passedThreshold };
    }).sort(function (a, b) { return b.seats - a.seats || b.votes - a.votes; });
  }

  /* Perbandingan dengan metode Hamilton (kuota terbesar) untuk diskusi keadilan. */
  function hamiltonAllocation(parties, seats, thresholdPct) {
    var all = normalizeVotes(parties);
    var totalVotes = all.reduce(function (s, p) { return s + p.votes; }, 0);
    var eligible = eligibleParties(all, thresholdPct);
    var n = Math.max(0, Math.floor(Number(seats) || 0));
    var quotas = eligible.map(function (p) { return { name: p.name, votes: p.votes, exact: totalVotes ? (p.votes / totalVotes) * n : 0 }; });
    var assigned = quotas.map(function (q) { return Math.floor(q.exact + 1e-12); });
    var left = n - assigned.reduce(function (s, v) { return s + v; }, 0);
    var order = quotas.map(function (q, i) { return { i: i, rem: q.exact - Math.floor(q.exact) }; })
      .sort(function (a, b) { return b.rem - a.rem; });
    for (var k = 0; k < left; k++) { assigned[order[k % Math.max(order.length, 1)].i] += 1; }
    var result = {};
    quotas.forEach(function (q, i) { result[q.name] = assigned[i]; });
    return result;
  }

  var api = { normalizeVotes: normalizeVotes, eligibleParties: eligibleParties, allocationStages: allocationStages,
              sainteLagueAllocation: sainteLagueAllocation, hamiltonAllocation: hamiltonAllocation };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  root.SainteLague = api;
})(typeof window !== "undefined" ? window : this);
