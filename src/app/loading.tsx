export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-[#FAF7F1] flex flex-col">
      <div className="h-16 bg-[#241A13] border-b border-white/10" />
      <div className="max-w-6xl w-full mx-auto px-4 py-8 space-y-6 animate-pulse">
        <div className="h-32 rounded-2xl bg-[#E9E1D3]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="h-44 rounded-2xl bg-white border border-[#E3DACB]" />
          <div className="h-44 rounded-2xl bg-white border border-[#E3DACB]" />
          <div className="h-44 rounded-2xl bg-white border border-[#E3DACB]" />
          <div className="h-44 rounded-2xl bg-white border border-[#E3DACB]" />
        </div>
      </div>
    </div>
  );
}
