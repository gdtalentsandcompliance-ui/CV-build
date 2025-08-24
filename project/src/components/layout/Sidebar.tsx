import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  User, 
  FileText, 
  Layout, 
  CreditCard, 
  Settings,
  LogOut,
  Crown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import { cn } from '../../utils/helpers';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  premium?: boolean;
}

const sidebarItems: SidebarItem[] = [
  {
    icon: <Layout className="w-5 h-5" />,
    label: 'Templates',
    path: ROUTES.TEMPLATES,
  },
  {
    icon: <FileText className="w-5 h-5" />,
    label: 'My Resumes',
    path: ROUTES.MY_RESUMES,
  },
  {
    icon: <User className="w-5 h-5" />,
    label: 'Profile',
    path: ROUTES.PROFILE,
  },
  {
    icon: <CreditCard className="w-5 h-5" />,
    label: 'Payments',
    path: ROUTES.PAYMENTS,
    premium: true,
  },
];

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg h-screen flex flex-col fixed left-0 top-0 z-40">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-gray-800">ResumeAI</span>
        </div>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-medium">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <div className="flex items-center space-x-1">
              {user?.subscription === 'premium' && (
                <Crown className="w-3 h-3 text-yellow-500" />
              )}
              <p className="text-xs text-gray-500 capitalize">
                {user?.subscription}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.path;
          const canAccess = !item.premium || user?.subscription === 'premium';
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                !canAccess && 'opacity-50 cursor-not-allowed'
              )}
              onClick={(e) => {
                if (!canAccess) {
                  e.preventDefault();
                }
              }}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
              {item.premium && user?.subscription !== 'premium' && (
                <Crown className="w-4 h-4 text-yellow-500 ml-auto" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-100 space-y-2">
        <Link
          to={ROUTES.PROFILE}
          className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200"
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;