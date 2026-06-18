export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Never Miss a Transit Update Again
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Real-time visual alerts and vibration patterns for deaf and hard-of-hearing commuters.
          </p>
          <a href="#alerts" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors">
            Get Started
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-flex items-center justify-center">
                  <span className="text-2xl text-blue-600">📱</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Instant Push Notifications</h3>
                  <p className="text-gray-600">
                    Receive immediate visual alerts when service changes occur, delivered directly to your phone.
                  </p>
                </div>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-flex items-center justify-center">
                  <span className="text-2xl text-blue-600">📳</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Customizable Vibration Patterns</h3>
                  <p className="text-gray-600">
                    Choose from various vibration patterns to distinguish between different types of alerts (delays, cancellations, etc.).
                  </p>
                </div>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-flex items-center justify-center">
                  <span className="text-2xl text-blue-600">🚇</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Integration with Major Transit Systems</h3>
                  <p className="text-gray-600">
                    Works with MTA, WMATA, BART, and other transit agencies using their real-time APIs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to experience accessible transit?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our waitlist to be notified when we launch in your city.
          </p>
          <form className="space-y-4 sm:flex sm:max-w-xl sm:mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
            >
              Notify Me
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}