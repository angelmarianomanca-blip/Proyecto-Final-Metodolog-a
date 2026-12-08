export default function AulaLoading() {
  return (
    <div className="min-h-screen flex bg-[#FAF7F1]">
      <div className="hidden lg:block w-64 shrink-0 bg-[#241A13]" />
      <div className="flex-1 flex flex-col">
        <div className="h-14 bg-white border-b border-[#E3DACB]" />
        <div className="p-6 max-w-[1380px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
          <div className="lg:col-span-8 space-y-5">
            <div className="aspect-video rounded-2xl bg-[#241A13]/80" />
            <div className="h-64 rounded-2xl bg-white border border-[#E3DACB]" />
          </div>
          <div className="lg:col-span-4">
            <div className="h-[460px] rounded-2xl bg-white border border-[#E3DACB]" />
          </div>
        </div>
      </div>
    </div>
  );
}
