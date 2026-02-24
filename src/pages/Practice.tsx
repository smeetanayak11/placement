export default function Practice() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Practice Problems</h1>
        <p className="text-gray-600 mb-8">
          Solve coding problems and improve your skills.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Problem {i}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Solve this coding challenge
              </p>
              <button className="w-full bg-primary/10 text-primary py-2 rounded hover:bg-primary/20 transition-colors">
                Start Coding
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
