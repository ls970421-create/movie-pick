function Header() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      {/* 상단 헤더: 가게 이름과 페이지 제목 */}
      <header className="bg-stone-900 px-6 py-5 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-widest text-amber-300">
            MOVIE PICK
          </p>
          {/* <h1 className="text-2xl font-bold">MOVIE PICK</h1> */}
        </div>
      </header>
    </div>
  );
}

export default Header;
