export default function PredicasLoading() {
  return (
    <div className="min-h-screen bg-[#FAF7F1] flex flex-col">
      <div className="h-16 bg-[#241A13] border-b border-white/10" />
      <div className="max-w-6xl w-full mx-auto px-4 py-8 space-y-5 animate-pulse">
        <div className="h-36 rounded-2xl bg-[#241A13]/90" />
        <div className="h-16 rounded-2xl bg-white border border-[#E3DACB]" />
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-24 rounded-2xl bg-white border border-[#E3DACB]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
