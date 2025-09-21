export default function HomePage() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-10">
      {/* Left side text */}
      <div className="text-center md:text-left max-w-xl space-y-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Welcome to <span className="text-blue-600">Visionary Hub</span>
        </h1>
        <p className="text-lg text-gray-700">
          🚀 Forging the digital horizon with uncompromised rigor and relentless
          innovation — a confluence of intellect, precision, and scalability.
        </p>
        <p className="italic text-gray-600">
          ⚡ Tenacity | 🌐 Ingenuity | ✨ Transformation
        </p>
      </div>

      {/* Right side image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/khan.jpg"
          alt="Innovation"
          className="w-72 h-auto rounded-2xl shadow-lg border-2 border-blue-200 hover:scale-105 transition-transform duration-300"
        />
      </div>
    </section>
  );
}
