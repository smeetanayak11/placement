export default function Assessments() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessments</h1>
        <p className="text-gray-600 mb-8">
          Take assessments and track your progress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Assessment {i}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Duration: 60 minutes | Questions: 20
              </p>
              <button className="w-full bg-primary/10 text-primary py-2 rounded hover:bg-primary/20 transition-colors">
                Start Assessment
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
