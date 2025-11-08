import { Link, Outlet, useLocation } from 'react-router-dom';
import { Sparkles, GitBranch, Home, Brain } from 'lucide-react';

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">DevInsight AI</span>
              </Link>
            </div>

            <div className="flex items-center space-x-1">
              <NavLink to="/" icon={<Home className="w-4 h-4" />} isActive={isActive('/')}>
                Home
              </NavLink>
              <NavLink to="/github" icon={<GitBranch className="w-4 h-4" />} isActive={isActive('/github')}>
                GitHub
              </NavLink>
              <NavLink to="/ai-insights" icon={<Brain className="w-4 h-4" />} isActive={isActive('/ai-insights')}>
                AI Insights
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              <strong>DevInsight AI</strong> - Intelligent Engineering Insights
            </p>
            <p className="text-sm">
              Built with React, NestJS, Azure OpenAI, and MongoDB
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Capstone Project © 2025
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  isActive: boolean;
}

function NavLink({ to, icon, children, isActive }: NavLinkProps) {
  return (
    <Link
      to={to}
      className={`
        flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors
        ${isActive
          ? 'bg-primary-50 text-primary-700 font-medium'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }
      `}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}

