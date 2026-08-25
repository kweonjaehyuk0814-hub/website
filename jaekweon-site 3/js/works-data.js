/*
  WORKS — add new pieces here.
  1. Drop the image file into assets/works/<year>/
  2. Add an entry to the matching year's `pieces` array below
  3. catalog is auto-generated as YEAR-INDEX (edit `catalog` directly to override)

  To open a new year: copy a year block, change `year`, set `active: true`,
  and give it at least one piece.
*/

const WORKS = [
  {
    year: 2021,
    active: true,
    pieces: [
      { file: '2021-06.jpg', title: 'Thermal Camera', medium: 'Mixed media on canvas', size: '120 × 160 cm' },
      { file: '2021-03.jpg', title: 'NGC 4696', medium: 'Mixed media on canvas', size: '117 × 91 cm' },
      { file: '2021-04.jpg', title: 'SN 1006 in a Cube', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-08.jpg', title: 'Weather Painting Series, v.1', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-09.jpg', title: 'Weather Series, Untitled', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-11.jpg', title: 'Summer Trip I', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-05.jpg', title: 'Summer Trip II', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-02.jpg', title: 'Enlarged Replica of Untitled (2019)', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-01.jpg', title: 'Untitled', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-07.jpg', title: 'Untitled', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2021-10.jpg', title: 'Untitled', medium: 'Mixed media on canvas', size: '— × — cm' }
    ]
  },
  {
    year: 2022,
    active: true,
    pieces: [
      { file: '2022-01.jpg', title: 'Meanwhile in the Matrix', medium: 'Mixed media on canvas', size: '130 × 130 cm' },
      { file: '2022-02.jpg', title: 'Archillect III', medium: 'Mixed media on canvas', size: '120 × 160 cm' },
      { file: '2022-03.jpg', title: 'Fragment Pixels', medium: 'Mixed media on canvas', size: '91 × 45.5 cm' },
      { file: '2022-04.jpg', title: 'Parachute Mission', medium: 'Mixed media on canvas', size: '45.5 × 45.5 cm' },
      { file: '2022-05.jpg', title: 'Orbits and an Emoji', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2022-06.jpg', title: 'Untitled (Checker Board)', medium: 'Mixed media on canvas', size: '— × — cm' },
      { file: '2022-07.jpg', title: 'Unfound', medium: 'Mixed media on canvas', size: '160 × 140 cm' }
    ]
  },
  {
    year: 2023,
    active: false,
    pieces: []
  },
  {
    year: 2024,
    active: false,
    pieces: []
  },
  {
    year: 2025,
    active: false,
    pieces: []
  },
  {
    year: 2020,
    active: true,
    pieces: [
      { file: '2020-08.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-01.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-02.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-06.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-03.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-05.jpg', title: 'Untitled', medium: 'Oil on canvas', size: '— × — cm' },
      { file: '2020-07.jpg', title: 'Untitled (Star Chart)', medium: 'Hand embroidery, fabric collage and mixed media on canvas', size: '— × — cm' },
      { file: '2020-04.jpg', title: 'Untitled (Checker Field)', medium: 'Fabric collage and mixed media on canvas', size: '— × — cm' }
    ]
  }
];

// sort newest year first
WORKS.sort((a, b) => b.year - a.year);

function worksPath(year, file){
  return `assets/works/${year}/${file}`;
}
