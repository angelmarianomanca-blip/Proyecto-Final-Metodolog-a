export default function CursosLoading() {
  return (
    <div className="min-h-screen bg-[#FAF7F1] flex flex-col">
      <div className="h-16 bg-[#241A13] border-b border-white/10" />
      <div className="max-w-6xl w-full mx-auto px-4 py-8 space-y-6 animate-pulse">
        <div className="h-36 rounded-2xl bg-[#241A13]/90" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-48 rounded-2xl bg-white border border-[#E3DACB] p-6 space-y-3"
            >
              <div className="h-4 w-32 bg-[#E9E1D3] rounded-full" />
              <div className="h-6 w-3/4 bg-[#E9E1D3] rounded-lg" />
              <div className="h-4 w-full bg-[#F3EDE2] rounded" />
              <div className="h-4 w-2/3 bg-[#F3EDE2] rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
