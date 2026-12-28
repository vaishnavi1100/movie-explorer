export type Movie = { id: number; title: string; year: number; genre: string; rating: number; overview: string };

// Made-up sample movies. Review 2 replaces these with TMDB data.
export const movies: Movie[] = [
  { id: 1, title: 'Monsoon Signal', year: 2024, genre: 'Thriller', rating: 8.1, overview: 'A radio operator hears a distress call from a ship that sank years ago.' },
  { id: 2, title: 'The Last Platform', year: 2022, genre: 'Drama', rating: 7.6, overview: 'A station master spends one final night at a closing railway stop.' },
  { id: 3, title: 'Paper Rockets', year: 2023, genre: 'Comedy', rating: 7.2, overview: 'Three friends fake a space programme to win a college prize.' },
  { id: 4, title: 'Orbit Nine', year: 2025, genre: 'Sci-Fi', rating: 8.4, overview: 'A repair crew finds an extra satellite that nobody launched.' },
  { id: 5, title: 'Salt and Mango', year: 2021, genre: 'Drama', rating: 6.9, overview: 'Two sisters try to save their family pickle business.' },
  { id: 6, title: 'Night Shift Heroes', year: 2024, genre: 'Comedy', rating: 6.5, overview: 'Hospital canteen staff accidentally catch a thief.' },
];
