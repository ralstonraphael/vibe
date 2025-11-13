import { Link } from 'react-router-dom';
import { useInteractiveButton } from '../hooks/useCursorTracking';

function InteractiveButton({ to, children, variant = 'primary' }) {
  const { buttonRef, transform } = useInteractiveButton();

  const baseClasses = "block w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-2xl";
  const variantClasses = variant === 'primary' 
    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700"
    : "bg-white text-gray-800 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300";

  return (
    <Link
      ref={buttonRef}
      to={to}
      className={`${baseClasses} ${variantClasses}`}
      style={{
        transform,
        transition: 'transform 0.1s ease-out, box-shadow 0.2s, background 0.2s',
      }}
    >
      {children}
    </Link>
  );
}

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      
      <div className="max-w-md w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 text-center relative z-10 transform hover:scale-105 transition-transform duration-300">
        <div className="mb-8">
          <div className="inline-block p-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-4 animate-pulse">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3 animate-fade-in">
            Welcome to Vibe
          </h1>
          <p className="text-gray-600 text-lg">Experience the future of authentication</p>
        </div>
        
        <div className="space-y-4">
          <InteractiveButton to="/register" variant="primary">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Create Account
            </span>
          </InteractiveButton>
          
          <InteractiveButton to="/login" variant="secondary">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Sign In
            </span>
          </InteractiveButton>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Secure • Fast • Modern</span>
        </div>
      </div>
    </div>
  );
}

export default Home;

