import React from 'react';
import IPConfigDisplay from '../components/IPConfigDisplay';

const IPConfigPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">IP Configuration</h1>
          <p className="text-gray-600">View system network configuration and IP details</p>
        </div>
        <IPConfigDisplay />
      </div>
    </div>
  );
};

export default IPConfigPage;
