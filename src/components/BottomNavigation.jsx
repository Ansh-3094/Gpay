import { House, IndianRupee, ShoppingBag, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', Icon: House, end: true },
  { to: '/money', label: 'Money', Icon: IndianRupee },
  { to: '/offers', label: 'Discover', Icon: ShoppingBag },
  { to: '/profile', label: 'You', Icon: UserRound },
]

export default function BottomNavigation() {
  return (
    <nav aria-label="Main navigation" className="bottom-navigation">
      {links.map(({ to, label, Icon, end }) => (
        <NavLink
          className={({ isActive }) => `bottom-nav-item${isActive ? ' is-active' : ''}`}
          end={end}
          key={to}
          to={to}
        >
          <span className="bottom-nav-icon">
            <Icon size={20} strokeWidth={2} />
            {label === 'Discover' && <span className="bottom-nav-new">New</span>}
          </span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
