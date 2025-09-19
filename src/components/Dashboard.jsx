import React from "react";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-green-50">
      <h1 className="text-3xl font-bold text-green-700">
        Welcome to Dashboard ✅
      </h1>
      <p className="mt-4 text-gray-600">You are successfully authenticated.</p>
    </div>
  );
};

export default Dashboard;
