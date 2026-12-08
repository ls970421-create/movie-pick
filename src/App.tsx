import { movies, mainCast, mainReview, mainMovie } from "./data/movies";
import type { Movie, CastMember, Review } from "./utils/movie";
import Header from "./components/Header";
import Movieinfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";

function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <Header />

      <main className="mx-auto max-w-5xl p-6">
        <Movieinfo movie={mainMovie} />
        <Synopsis movie={mainMovie} />
      </main>
    </div>
  );
}

export default App;
