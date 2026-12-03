import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto p-8 text-center">
        <h1 className="text-5xl font-bold mb-4">404</h1>
        <p className="text-2xl text-muted-foreground mb-6">Page Not Found</p>
        <p className="text-muted-foreground">
          <Link to="/" className="text-primary hover:underline">
            Return to Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
