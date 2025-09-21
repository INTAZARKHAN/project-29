export default function ServicesPage() {
  return (
    <section className="space-y-10 text-center">
      <h1 className="text-3xl font-bold text-green-700">🛠 Our Services</h1>
      <p className="text-gray-700 max-w-2xl mx-auto">
        ⚡ Catalyzing enterprises with resilient architectures and future-proof
        strategies. Each service is engineered with visionary rigor.
      </p>

      {/* Grid services */}
      <div className="grid gap-8 md:grid-cols-3">
        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-xl font-semibold text-blue-600">⚡ Web Engineering</h2>
          <p className="text-gray-600 mt-3">
            Robust, scalable applications crafted with a fusion of velocity and precision.
          </p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-xl font-semibold text-green-600">🌐 Strategy & Consulting</h2>
          <p className="text-gray-600 mt-3">
            Vision-driven consulting that transforms complexities into actionable digital roadmaps.
          </p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-xl font-semibold text-purple-600">🚀 Innovation Labs</h2>
          <p className="text-gray-600 mt-3">
            Harnessing disruptive paradigms to ignite sustained corporate evolution.
          </p>
        </div>
      </div>
    </section>
  );
}
