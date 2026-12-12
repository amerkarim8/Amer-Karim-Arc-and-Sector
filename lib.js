// Amer Karim Arc and Sector - radians, arc length, sector and segment area, chord, and angular speed (no DOM)
(function (root) {
  'use strict';

  var TWO_PI = 2 * Math.PI;

  function positive(v, name) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function angle(theta, allowZero) {
    var t = Number(theta);
    if (!isFinite(t)) throw new Error('الزاوية لازم تكون رقم');
    if (t < 0 || (t === 0 && !allowZero)) throw new Error('الزاوية لازم تكون أكبر من صفر');
    if (t > TWO_PI + 1e-12) throw new Error('الزاوية بالتقدير الدائري لازم تكون لحد 2π');
    return Math.min(t, TWO_PI);
  }

  function degToRad(deg) {
    var d = Number(deg);
    if (!isFinite(d)) throw new Error('الدرجات لازم تكون رقم');
    return d * Math.PI / 180;
  }

  function radToDeg(rad) {
    var r = Number(rad);
    if (!isFinite(r)) throw new Error('الزاوية لازم تكون رقم');
    return r * 180 / Math.PI;
  }

  // The length of the arc: r times theta, with theta in radians.
  function arcLength(r, thetaRad) {
    return positive(r, 'نصف القطر') * angle(thetaRad, false);
  }

  // The area of the sector: half r squared theta.
  function sectorArea(r, thetaRad) {
    var radius = positive(r, 'نصف القطر');
    return 0.5 * radius * radius * angle(thetaRad, false);
  }

  // The perimeter of the sector: the arc plus the two radii.
  function sectorPerimeter(r, thetaRad) {
    return arcLength(r, thetaRad) + 2 * positive(r, 'نصف القطر');
  }

  // The chord across the ends of the arc: 2 r sin(theta/2).
  function chordLength(r, thetaRad) {
    return 2 * positive(r, 'نصف القطر') * Math.sin(angle(thetaRad, false) / 2);
  }

  // The segment between the chord and the arc: the sector minus the triangle.
  function segmentArea(r, thetaRad) {
    var radius = positive(r, 'نصف القطر');
    var t = angle(thetaRad, false);
    return 0.5 * radius * radius * (t - Math.sin(t));
  }

  // Angular speed from the linear speed on the circle: omega = v / r.
  function angularSpeed(speed, r) {
    return positive(speed, 'السرعة') / positive(r, 'نصف القطر');
  }

  // The linear speed at the rim from the angular speed: v = omega r.
  function linearSpeed(omega, r) {
    return positive(omega, 'السرعة الزاوية') * positive(r, 'نصف القطر');
  }

  // The time for one turn, and the number of turns in a given time.
  function period(omega) {
    return TWO_PI / positive(omega, 'السرعة الزاوية');
  }

  function revolutions(omega, seconds) {
    return positive(seconds, 'الزمن') / period(omega);
  }

  // Everything about one sector in a single object.
  function sector(r, thetaRad) {
    return {
      radius: positive(r, 'نصف القطر'),
      radians: angle(thetaRad, false),
      degrees: radToDeg(angle(thetaRad, false)),
      arc: arcLength(r, thetaRad),
      area: sectorArea(r, thetaRad),
      perimeter: sectorPerimeter(r, thetaRad),
      chord: chordLength(r, thetaRad),
      segment: segmentArea(r, thetaRad)
    };
  }

  var api = {
    degToRad: degToRad,
    radToDeg: radToDeg,
    arcLength: arcLength,
    sectorArea: sectorArea,
    sectorPerimeter: sectorPerimeter,
    chordLength: chordLength,
    segmentArea: segmentArea,
    angularSpeed: angularSpeed,
    linearSpeed: linearSpeed,
    period: period,
    revolutions: revolutions,
    sector: sector
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ArcAndSector = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);