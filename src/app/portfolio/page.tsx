export default function PortfolioPage() {
  return (
    <section className="space-y-10 text-center">
      <h1 className="text-3xl font-bold text-indigo-700">📂 Portfolio</h1>
      <p className="text-gray-700 max-w-2xl mx-auto">
        🌟 A curated anthology of our ventures — evidence of resilience,
        sophistication, and transformational impact.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-xl font-semibold text-blue-600">🌐 Corporate Website</h2>
          <p className="text-gray-600 mt-3">
            Engineered a multi-tier digital platform for a multinational,
            enhancing scalability by 300%.
          </p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-xl font-semibold text-green-600">📱 Mobile App</h2>
          <p className="text-gray-600 mt-3">
            Designed a consumer-first app ecosystem, pioneering UX elegance with robust back-end stability.
          </p>
        </div>
      </div>
    </section>
  );
}
