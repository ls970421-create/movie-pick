// STEP 3. 영화 데이터 구성
import type { CastMember, Movie, Review } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    movieName: "탑건:매버릭",
    rating: "12+",
    genre: "액션",
    status: "상영종료",
  },
  {
    id: 2,
    movieName: "어바웃타임",
    rating: "15+",
    genre: "로맨스",
    status: "상영종료",
  },
  {
    id: 3,
    movieName: "기생충",
    rating: "15+",
    genre: "스릴러",
    status: "상영종료",
  },
  {
    id: 4,
    movieName: "매드맥스:분노의 도로",
    rating: "15+",
    genre: "액션",
    status: "상영종료",
  },
];

export const mainMovie: Movie = movies[0];

export const mainCast: CastMember[] = [
  {
    movie: mainMovie,
    name: "조셉 코신스키",
    role: "감독",
  },
  {
    movie: mainMovie,
    name: "톰 크루즈",
    role: "주연",
  },
  {
    movie: mainMovie,
    name: "마일스 텔러",
    role: "조연",
  },
];

export const mainReview: Review[] = [
  {
    movie: mainMovie,
    author: "영화광1",
    score: 10,
  },
  {
    movie: mainMovie,
    author: "영화광2",
    score: 8,
  },
  {
    movie: mainMovie,
    author: "영화광3",
    score: 6,
  },
];
