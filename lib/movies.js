export const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: ["Sci-Fi", " Thriller"],
    rating: 8.8,
    director: "Christopher Nolan",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    trending: true,
    duration: "148 min",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", " Crime"],
    rating: 9.0,
    director: "Christopher Nolan",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    trending: true,
    duration: "152 min",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: ["Sci-Fi", " Drama"],
    rating: 8.7,
    director: "Christopher Nolan",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    trending: true,
    duration: "169 min",
  },
  {
    id: 4,
    title: "Parasite",
    year: 2019,
    genre: ["Thriller", " Drama"],
    rating: 8.6,
    director: "Bong Joon-ho",
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    trending: true,
    duration: "132 min",
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: ["Drama"],
    rating: 9.3,
    director: "Frank Darabont",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    poster: "https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg",
    trending: false,
    duration: "142 min",
  },
  {
    id: 6,
    title: "Pulp Fiction",
    year: 1994,
    genre: ["Crime", " Drama"],
    rating: 8.9,
    director: "Quentin Tarantino",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    trending: false,
    duration: "154 min",
  },
  {
    id: 7,
    title: "Whiplash",
    year: 2014,
    genre: ["Drama", " Music"],
    rating: 8.5,
    director: "Damien Chazelle",
    description:
      "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    trending: true,
    duration: "106 min",
  },
  {
    id: 8,
    title: "1917",
    year: 2019,
    genre: ["War", " Drama"],
    rating: 8.3,
    director: "Sam Mendes",
    description:
      "Two British soldiers are sent on a seemingly impossible mission: to deliver a message deep in enemy territory that will stop 1,600 men from walking into a deadly trap.",
    poster: "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
    trending: false,
    duration: "119 min",
  },
  {
    id: 9,
    title: "Everything Everywhere All at Once",
    year: 2022,
    genre: ["Sci-Fi", " Comedy"],
    rating: 8.1,
    director: "Daniel Kwan, Daniel Scheinert",
    description:
      "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save what's important to her by connecting with the lives she could have led in other universes.",
    poster: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    trending: true,
    duration: "139 min",
  },
  {
    id: 10,
    title: "Oppenheimer",
    year: 2023,
    genre: ["Drama", " History"],
    rating: 8.5,
    director: "Christopher Nolan",
    description:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    trending: true,
    duration: "180 min",
  },
  {
    id: 11,
    title: "La La Land",
    year: 2016,
    genre: ["Romance", " Music"],
    rating: 8.0,
    director: "Damien Chazelle",
    description:
      "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
    poster: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    trending: false,
    duration: "128 min",
  },
  {
    id: 12,
    title: "Mad Max: Fury Road",
    year: 2015,
    genre: ["Action", " Sci-Fi"],
    rating: 8.1,
    director: "George Miller",
    description:
      "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners.",
    poster: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
    trending: false,
    duration: "120 min",
  },
  {
    id: 13,
    title: "Dune",
    year: 2021,
    genre: ["Sci-Fi", " Adventure"],
    rating: 8.0,
    director: "Denis Villeneuve",
    description:
      "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
    poster: "https://image.tmdb.org/t/p/w500/d5NXSklpcvweasjes7KOkrggZkQ.jpg",
    trending: true,
    duration: "155 min",
  },
  {
    id: 14,
    title: "The Godfather",
    year: 1972,
    genre: ["Crime", " Drama"],
    rating: 9.2,
    director: "Francis Ford Coppola",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeBHka8CXpE.jpg",
    trending: false,
    duration: "175 min",
  },
  {
    id: 15,
    title: "Spirited Away",
    year: 2001,
    genre: ["Animation", " Fantasy"],
    rating: 8.6,
    director: "Hayao Miyazaki",
    description:
      "During her family's move to the suburbs, a sulky 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    trending: false,
    duration: "125 min",
  },
  {
    id: 16,
    title: "Blade Runner 2049",
    year: 2017,
    genre: ["Sci-Fi", " Drama"],
    rating: 8.0,
    director: "Denis Villeneuve",
    description:
      "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.",
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    trending: true,
    duration: "164 min",
  },
  {
    id: 17,
    title: "The Matrix",
    year: 1999,
    genre: ["Sci-Fi", " Action"],
    rating: 8.7,
    director: "Lana Wachowski, Lilly Wachowski",
    description:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    poster: "https://image.tmdb.org/t/p/w500/aoiZPjv0rYyqD3sHnQZsE6wL5.jpg",
    trending: true,
    duration: "136 min",
  },
  {
    id: 18,
    title: "Project Hail Mary",
    year: 2026,
    genre: ["Sci-Fi",  " Adventure"],
    rating: 8.0,
    director: "Andrés Muschietti",
    description:
      "A lone astronaut must save the earth from an alien threat after being stranded on a mission.",
    poster: "https://image.tmdb.org/t/p/w500/Jh-OMSe2LPYPruUMJ19OqR7xFG.jpg",
    trending: true,
    duration: "120 min",
  }
];

export function getMovies() {
  return movies;
}

export function getTrendingMovies() {
  return movies.filter((m) => m.trending);
}

export function getMovieById(id) {
  return movies.find((m) => m.id === parseInt(id));
}

export function getAllGenres() {
  const genres = new Set();
  movies.forEach((m) => m.genre.forEach((g) => genres.add(g)));
  return Array.from(genres).sort();
}

export function posterBg(genres) {
  const baseColors = {
    "Sci-Fi": "radial-gradient(circle at top, rgba(79, 70, 229, 0.55), rgba(15, 23, 42, 0.95))",
    Action: "radial-gradient(circle at top, rgba(220, 38, 38, 0.55), rgba(15, 23, 42, 0.95))",
    Drama: "radial-gradient(circle at top, rgba(234, 179, 8, 0.55), rgba(15, 23, 42, 0.95))",
    Thriller: "radial-gradient(circle at top, rgba(14, 165, 233, 0.55), rgba(15, 23, 42, 0.95))",
    Comedy: "radial-gradient(circle at top, rgba(34, 197, 94, 0.55), rgba(15, 23, 42, 0.95))",
    Romance: "radial-gradient(circle at top, rgba(236, 72, 153, 0.55), rgba(15, 23, 42, 0.95))",
    Music: "radial-gradient(circle at top, rgba(168, 85, 247, 0.55), rgba(15, 23, 42, 0.95))",
    War: "radial-gradient(circle at top, rgba(120, 113, 23, 0.55), rgba(15, 23, 42, 0.95))",
    History: "radial-gradient(circle at top, rgba(10, 132, 255, 0.55), rgba(15, 23, 42, 0.95))",
    Fantasy: "radial-gradient(circle at top, rgba(168, 85, 247, 0.55), rgba(15, 23, 42, 0.95))",
  };

  const genreKey = Array.isArray(genres) ? genres[0] : genres;
  return baseColors[genreKey] || "radial-gradient(circle at top, rgba(100, 116, 139, 0.55), rgba(15, 23, 42, 0.95))";
}

export function getStats() {
  const ratings = movies.map((m) => m.rating);
  return {
    totalFilms: movies.length,
    topRating: Math.max(...ratings).toFixed(1),
    genres: getAllGenres().length,
  };
}