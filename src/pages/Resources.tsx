export default function Resources() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Resources</h1>
        <p className="text-gray-600 mb-8">
          Access learning materials and study guides.
        </p>

        <div className="space-y-4">
          {[
            { title: 'Data Structures Guide', topics: 'Arrays, Linked Lists, Trees, Graphs' },
            { title: 'Algorithms Tutorial', topics: 'Sorting, Searching, Dynamic Programming' },
            { title: 'System Design', topics: 'Scalability, Architecture, Design Patterns' },
            { title: 'Interview Tips', topics: 'Communication, Problem Solving, Time Management' },
          ].map((resource, i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{resource.topics}</p>
                </div>
                <button className="bg-primary/10 text-primary px-4 py-2 rounded hover:bg-primary/20 transition-colors">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
