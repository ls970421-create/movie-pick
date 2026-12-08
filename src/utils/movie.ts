// STEP 2. 타입 설계
export type Genre = "액션" | "로맨스" | "스릴러";
export type AgeRating = "전체" | "12+" | "15+";
export type ShowStatus = "상영중" | "상영예정" | "상영종료";

export type Movie = {
  id: number;
  movieName: string;
  synopsis: string;
  rating: AgeRating;
  genre: Genre;
  status: ShowStatus;
};

export type CastMember = {
  movie: Movie;
  name: string;
  role: string;
};

export type Review = {
  movie: Movie;
  author: string;
  score: number;
};
