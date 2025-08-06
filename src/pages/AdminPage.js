

import React from 'react';

const AdminPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">User Management</h2>
          <p className="text-gray-600">Add, remove, or update users in your system.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Quiz Controls</h2>
          <p className="text-gray-600">Create, edit, or delete quizzes for users.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Reports</h2>
          <p className="text-gray-600">View detailed reports of quiz results.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
