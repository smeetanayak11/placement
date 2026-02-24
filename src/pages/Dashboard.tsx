export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Welcome to your placement preparation dashboard.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">
              Problems Solved
            </h3>
            <p className="text-4xl font-bold text-primary">0</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">
              Mock Interviews
            </h3>
            <p className="text-4xl font-bold text-primary">0</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">
              Accuracy
            </h3>
            <p className="text-4xl font-bold text-primary">0%</p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <p className="text-gray-500">No recent activity yet.</p>
        </div>
      </div>
    </div>
  )
}
