import { useLocation, useNavigate } from 'react-router-dom'
import { Flame, Grid3X3, MessageCircle, User } from 'lucide-react'
import './Navigation.css'

const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const tabs = [
    { name: 'Home', path: '/', icon: Flame },
    { name: 'Discover', path: '/discover', icon: Grid3X3 },
    { name: 'Matches', path: '/matches', icon: MessageCircle },
    { name: 'Profile', path: '/profile', icon: User }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark border-t border-gray-800 safe-bottom">
      <div className="flex justify-around items-center h-20 max-w-md mx-auto">
        {tabs.map(tab => {
          const Icon = tab.icon
          const isActive = location.pathname === tab.path
          return (
            <button
              key={tab.name}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center w-16 h-16 transition-all duration-300 ${
                isActive 
                  ? 'text-primary' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              aria-label={tab.name}
            >
              <Icon size={24} />
              <span className="text-xs mt-1 font-medium">{tab.name}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default Navigation
