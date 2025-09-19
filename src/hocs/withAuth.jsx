import React from "react";

const withAuth = (WrappedComponent) => {
  return ({ isAuthenticated, ...props }) => {
    if (!isAuthenticated) {
      return (
        <div className="flex items-center justify-center w-full h-full bg-gray-100">
          <h1 className="text-2xl font-bold text-red-600">Access Denied 🚫</h1>
        </div>
      );
    }
    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
