import { useNavigate } from 'react-router-dom'
import { Code, Video, BarChart3 } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ace Your Placement
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-10">
            Practice, assess, and prepare for your dream job
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Practice Problems Card */}
            <div className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-200">
              <div className="flex justify-center mb-4">
                <Code className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">
                Practice Problems
              </h3>
              <p className="text-gray-600 text-center">
                Solve coding problems from multiple domains
              </p>
            </div>

            {/* Mock Interviews Card */}
            <div className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-200">
              <div className="flex justify-center mb-4">
                <Video className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">
                Mock Interviews
              </h3>
              <p className="text-gray-600 text-center">
                Practice with realistic interview scenarios
              </p>
            </div>

            {/* Track Progress Card */}
            <div className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-200">
              <div className="flex justify-center mb-4">
                <BarChart3 className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">
                Track Progress
              </h3>
              <p className="text-gray-600 text-center">
                Monitor your improvement over time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 Placement Readiness Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
