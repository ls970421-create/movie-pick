import type { Movie } from "../utils/movie";

type Props = {
  movie: Movie;
};

export default function MovieInfo({ movie }: Props) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4 rounded-xl bg-slate-800 p-10 text-center text-5xl text-white">
        🎬
      </div>

      <h2 className="text-2xl font-bold">{movie.movieName}</h2>
      <p className="mt-2 text-stone-600">장르: {movie.genre}</p>
      <p className="text-stone-600">관람등급: {movie.rating}</p>
      <p className="text-stone-600 border-t">상영상태: {movie.status}</p>
    </section>
  );
}
