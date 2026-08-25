/*
  DIGITAL WORKS — a separate category from the year-based paintings/textile
  portfolio, since these are digital pieces (illustration/daily practice)
  rather than physical exhibited works tied to a gallery year.

  To add a new piece: drop the image into assets/digital/ and add an entry
  below. Order here is a curated visual sequence (color/composition flow),
  not chronological — reorder freely as new pieces come in.
*/

const DIGITAL_WORKS = [
  { file: 'digital-02.jpg', title: 'Daily Painting — 01.06 (II)', medium: 'Digital illustration', date: 'Jan 6' },
  { file: 'digital-04.jpg', title: 'Daily Painting — 01.08 (I)', medium: 'Digital illustration', date: 'Jan 8' },
  { file: 'digital-15.jpg', title: 'Daily Painting — 05.20', medium: 'Digital illustration', date: 'May 20' },
  { file: 'digital-08.jpg', title: 'Daily Painting — 11.04', medium: 'Digital illustration', date: 'Nov 4' },
  { file: 'digital-13.jpg', title: 'Daily Painting — 01.19', medium: 'Digital illustration', date: 'Jan 19' },
  { file: 'digital-07.jpg', title: 'Daily Painting — 12.01 (II)', medium: 'Digital illustration', date: 'Dec 1' },
  { file: 'digital-01.jpg', title: 'Daily Painting — 01.06 (I)', medium: 'Digital illustration', date: 'Jan 6' },
  { file: 'digital-14.jpg', title: 'Daily Painting — 01.20 (II)', medium: 'Digital illustration', date: 'Jan 20' },
  { file: 'digital-03.jpg', title: 'Daily Painting — 01.07', medium: 'Digital illustration', date: 'Jan 7' },
  { file: 'digital-11.jpg', title: 'Digital Painting — 08.22', medium: 'Digital illustration', date: 'Aug 22' },
  { file: 'digital-12.jpg', title: 'Untitled — 07.25', medium: 'Digital illustration', date: 'Jul 25' },
  { file: 'digital-09.jpg', title: 'Daily Painting — 11.05 (II)', medium: 'Digital illustration', date: 'Nov 5' },
  { file: 'digital-05.jpg', title: 'Daily Painting — 01.08 (II)', medium: 'Digital illustration', date: 'Jan 8' },
  { file: 'digital-10.jpg', title: 'Daily Painting — 11.05 (I)', medium: 'Digital illustration', date: 'Nov 5' },
  { file: 'digital-06.jpg', title: 'Daily Painting — 12.18 (II)', medium: 'Digital illustration', date: 'Dec 18' }
];

function digitalPath(file){
  return `assets/digital/${file}`;
}
