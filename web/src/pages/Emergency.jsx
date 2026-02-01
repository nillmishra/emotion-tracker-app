import { Link } from 'react-router-dom'

function Emergency() {
  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 free and confidential support',
      type: 'call'
    },
    {
      name: 'Crisis Text Line',
      number: '741741',
      description: 'Text HOME to connect with a counselor',
      type: 'text'
    },
    {
      name: 'Emergency Services',
      number: '911',
      description: 'For immediate life-threatening emergencies',
      type: 'call'
    }
  ]

  const handleCall = (number) => {
    window.location.href = `tel:${number}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🆘</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Crisis Support Resources
          </h1>
          <p className="text-xl text-gray-600">
            You are not alone. Help is available 24/7.
          </p>
        </div>

        {/* Emergency Contacts */}
        <div className="space-y-4 mb-12">
          {emergencyContacts.map((contact, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {contact.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{contact.description}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-bold text-blue-600">
                      {contact.number}
                    </span>
                    {contact.type === 'call' && (
                      <span className="text-sm text-gray-500">📞 Call</span>
                    )}
                    {contact.type === 'text' && (
                      <span className="text-sm text-gray-500">💬 Text</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleCall(contact.number)}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold transition-colors"
                >
                  Contact Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Additional Support</h2>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🏥</span>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Find a Therapist</h3>
                <p className="text-gray-600 text-sm">
                  Visit Psychology Today's therapist finder to connect with a licensed professional
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-2xl">💊</span>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">SAMHSA Helpline</h3>
                <p className="text-gray-600 text-sm">
                  1-800-662-4357 - Substance abuse and mental health services
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-2xl">🌐</span>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Online Support Groups</h3>
                <p className="text-gray-600 text-sm">
                  Connect with others who understand what you're going through
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">If You're in Crisis</h2>
          <ul className="space-y-2">
            <li>✓ Call one of the numbers above immediately</li>
            <li>✓ Remove any means of self-harm from your environment</li>
            <li>✓ Stay with someone you trust or go to a safe place</li>
            <li>✓ Avoid alcohol and drugs</li>
            <li>✓ Remember: This feeling is temporary, and help is available</li>
          </ul>
        </div>

        {/* Return Home */}
        <div className="text-center">
          <Link
            to="/dashboard"
            className="inline-block px-8 py-3 bg-white text-gray-800 rounded-lg hover:bg-gray-100 font-semibold shadow-lg transition-colors"
          >
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Emergency