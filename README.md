# Amer Karim - Arc and Sector

Circles measured in radians as a working page: the arc length, the area of the sector and of the segment,
the chord, the perimeter of the sector, and the angular speed of something going round.

Every number on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **The sector from a radius and an angle**: the angle can be typed in degrees or radians and is shown in
  both, then the arc, the sector area, the perimeter (arc plus two radii), the chord and the segment area
  (the sector less the triangle).
- **Angular speed**: from the speed at the rim and the radius it gives the angular speed in radians per
  second, the time for one turn, and how many turns happen in a given time.
- **Whole turns work**: a full 2π angle gives the whole circle's circumference and area, and a zero chord.
- Refusals: a radius or speed that is not positive, a zero angle, an angle bigger than one turn, and a
  value that is not a number all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the conversions, the arc, the areas, the chord and the angular speed, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/arc-and-sector.test.mjs` - the suite.

## License

MIT, Amer Karim.