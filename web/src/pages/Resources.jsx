import { useState } from 'react'
import Header from '../components/common/Header'

function Resources() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const resources = [
    {
      id: 1,
      title: '5-Minute Breathing Exercise',
      category: 'exercise',
      type: 'Free',
      icon: '🫁',
      description: 'Simple breathing technique to reduce anxiety and stress',
      duration: '5 min'
    },
    {
      id: 2,
      title: 'Understanding Anxiety',
      category: 'article',
      type: 'Free',
      icon: '📖',
      description: 'Learn about anxiety disorders and coping mechanisms',
      duration: '10 min read'
    },
    {
      id: 3,
      title: 'Guided Meditation',
      category: 'meditation',
      type: 'Free',
      icon: '🧘',
      description: 'Mindfulness meditation for beginners',
      duration: '15 min'
    },
    {
      id: 4,
      title: 'Sleep Hygiene Guide',
      category: 'article',
      type: 'Free',
      icon: '😴',
      description: 'Improve your sleep quality with these tips',
      duration: '8 min read'
    },
    {
      id: 5,
      title: 'Progressive Muscle Relaxation',
      category: 'exercise',
      type: 'Free',
      icon: '💪',
      description: 'Reduce physical tension and stress',
      duration: '10 min'
    },
    {
      id: 6,
      title: 'Dealing with Depression',
      category: 'article',
      type: 'Free',
      icon: '💙',
      description: 'Understanding and managing depression',
      duration: '12 min read'
    }
  ]

  const categories = [
    { id: 'all', label: 'All Resources', icon: '📚' },
    { id: 'exercise', label: 'Exercises', icon: '🏃' },
    { id: 'article', label: 'Articles', icon: '📖' },
    { id: 'meditation', label: 'Meditation', icon: '🧘' }
  ]

  const filteredResources = selectedCategory === 'all'
    ? resources
    : resources.filter(r => r.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Resource Library</h1>
          <p className="text-gray-600">Explore curated mental health resources and tools</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(resource => (
            <div
              key={resource.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{resource.icon}</div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                  {resource.type}
                </span>
              </div>
              
              <h3 className="font-bold text-lg mb-2 text-gray-800">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4">
                {resource.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  ⏱️ {resource.duration}
                </span>
                <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                  Start →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Section */}
        <div className="mt-12 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Need Immediate Help?</h2>
          <p className="mb-6">If you're in crisis, please reach out for immediate support</p>
          <a
            href="/emergency"
            className="inline-block px-8 py-3 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Crisis Resources
          </a>
        </div>
      </div>
    </div>
  )
}

export default Resources