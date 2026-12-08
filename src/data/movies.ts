// STEP 3. 영화 데이터 구성
import type { CastMember, Movie, Review } from "../utils/movie";

export const movies: Movie[] = [
  {
    id: 1,
    movieName: "탑건:매버릭",
    synopsis:
      "최고의 파일럿 매버릭이 교관으로 복귀해, 생사를 넘나드는 불가능한 특수 작전에 투입될 젊은 조종사들을 훈련시키며 비행에 나서는 이야기입니다.",
    rating: "12+",
    genre: "액션",
    status: "상영종료",
  },
  {
    id: 2,
    movieName: "어바웃타임",
    synopsis:
      "시간을 되돌릴 수 있는 능력을 지닌 청년 팀이 완벽한 사랑을 이루기 위해 과거를 수정해 나가며 진정한 삶의 의미를 깨닫는 로맨스입니다.",
    rating: "15+",
    genre: "로맨스",
    status: "상영종료",
  },
  {
    id: 3,
    movieName: "기생충",
    synopsis:
      "전원 백수인 기택네 가족이 부유한 박 사장네 집에 차례로 취업하면서, 걷잡을 수 없는 계급 갈등과 파국으로 치닫는 블랙 코미디 스릴러입니다.",
    rating: "15+",
    genre: "스릴러",
    status: "상영종료",
  },
  {
    id: 4,
    movieName: "매드맥스:분노의 도로",
    synopsis:
      "핵전쟁으로 멸망한 황무지에서 독재자 임모탄에게 맞서 자유를 찾아 탈출하는 퓨리오사와 전사 맥스의 숨 막히는 사막 추격전입니다.",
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
