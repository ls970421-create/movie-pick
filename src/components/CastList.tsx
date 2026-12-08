import type { CastMember } from "../utils/movie";

type Props = {
  movie: CastMember;
};

export default function CastList({ movie }: Props) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">줄거리</h2>
      <p className="text-stone-600 border-t">{movie.synopsis}</p>
    </section>
  );
}
