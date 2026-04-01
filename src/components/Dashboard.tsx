import React from 'react';
import TodoList from './TodoList';

interface DashboardProps {
  user: { username: string; role: string };
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-black text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-amber-400">
              Planet 09 AI - Dashboard
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">
                Welcome, {user.username} ({user.role})
              </span>
              <button
                onClick={onLogout}
                className="bg-amber-500 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold text-black mb-4">Dashboard</h1>
          <p className="text-gray-700 mb-6">
            Welcome to your dashboard, {user.username}! You are logged in as a {user.role}.
          </p>

          {user.role === 'admin' && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-black mb-2">Admin Panel</h2>
              <p className="text-gray-700 mb-4">
                As an admin, you have access to additional features:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Manage users</li>
                <li>View system logs</li>
                <li>Configure settings</li>
                <li>Access all user data</li>
              </ul>
              <button className="mt-4 bg-amber-500 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded">
                Admin Actions
              </button>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-black mb-2">User Features</h2>
            <p className="text-gray-700 mb-4">
              Available to all users:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>View profile</li>
              <li>Update settings</li>
              <li>Access personal data</li>
              {user.role === 'user' && <li>Request admin privileges</li>}
            </ul>
            <button className="mt-4 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
              User Actions
            </button>
          </div>
        </div>

        <TodoList currentUser={user} />
      </main>
    </div>
  );
};

export default Dashboard;