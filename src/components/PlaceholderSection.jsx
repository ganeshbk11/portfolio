export default function PlaceholderSection({ id, heading }) {
  return (
    <section id={id} className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto flex min-h-[36vh] max-w-5xl items-center rounded-3xl border border-white/80 bg-white/60 p-8 shadow-[0_12px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
          {heading}
        </h2>
      </div>
    </section>
  );
}
