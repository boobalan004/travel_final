import React, { useState, useEffect } from 'react';
import { BACKEND_URL } from '../config/api';

const IPConfigDisplay = () => {
  const [ipData, setIpData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    fetchIPConfig();
  }, []);

  const fetchIPConfig = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/api/ipconfig`);
      const data = await response.json();
      setIpData(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch IP configuration: ' + err.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const fetchIPCommand = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/api/ipconfig/command`);
      const data = await response.json();
      setIpData(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch ipconfig command: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchLocalAddresses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/api/ipconfig/local`);
      const data = await response.json();
      setIpData(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch local addresses: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => {
            setActiveTab('info');
            fetchIPConfig();
          }}
          className={`flex-1 py-3 px-4 text-center font-medium ${
            activeTab === 'info'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Network Info
        </button>
        <button
          onClick={() => {
            setActiveTab('command');
            fetchIPCommand();
          }}
          className={`flex-1 py-3 px-4 text-center font-medium ${
            activeTab === 'command'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          IPConfig Command
        </button>
        <button
          onClick={() => {
            setActiveTab('local');
            fetchLocalAddresses();
          }}
          className={`flex-1 py-3 px-4 text-center font-medium ${
            activeTab === 'local'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Local Addresses
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'info' && ipData && ipData.data && (
          <div>
            <div className="mb-4 p-3 bg-gray-100 rounded">
              <p><strong>Hostname:</strong> {ipData.hostname}</p>
              <p><strong>Platform:</strong> {ipData.platform}</p>
              <p><strong>Architecture:</strong> {ipData.arch}</p>
            </div>
            {Object.entries(ipData.data).map(([interfaceName, interfaces]) => (
              <div key={interfaceName} className="mb-4 border border-gray-200 rounded p-3">
                <h3 className="font-bold text-lg mb-2 text-blue-600">{interfaceName}</h3>
                {interfaces.map((iface, idx) => (
                  <div key={idx} className="ml-4 mb-2 text-sm">
                    <p><strong>Family:</strong> {iface.family}</p>
                    <p><strong>Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{iface.address}</code></p>
                    <p><strong>Netmask:</strong> {iface.netmask}</p>
                    <p><strong>MAC:</strong> {iface.mac}</p>
                    <p><strong>Internal:</strong> {iface.internal ? 'Yes' : 'No'}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'command' && ipData && ipData.output && (
          <div>
            <p className="text-sm text-gray-600 mb-3">
              <strong>Command:</strong> {ipData.command} | <strong>Platform:</strong> {ipData.platform}
            </p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-xs">
              {ipData.output}
            </pre>
          </div>
        )}

        {activeTab === 'local' && ipData && ipData.data && (
          <div>
            <p className="text-sm text-gray-600 mb-4">
              <strong>Hostname:</strong> {ipData.hostname}
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg mb-2 text-blue-600">IPv4 Addresses</h3>
                {ipData.data.ipv4.length > 0 ? (
                  ipData.data.ipv4.map((addr, idx) => (
                    <div key={idx} className="ml-4 mb-2 p-2 bg-blue-50 rounded">
                      <p><strong>Interface:</strong> {addr.interface}</p>
                      <p><strong>Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{addr.address}</code></p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No IPv4 addresses found</p>
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-green-600">IPv6 Addresses</h3>
                {ipData.data.ipv6.length > 0 ? (
                  ipData.data.ipv6.map((addr, idx) => (
                    <div key={idx} className="ml-4 mb-2 p-2 bg-green-50 rounded">
                      <p><strong>Interface:</strong> {addr.interface}</p>
                      <p><strong>Address:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{addr.address}</code></p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No IPv6 addresses found</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Refresh Button */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <button
          onClick={() => {
            if (activeTab === 'info') fetchIPConfig();
            else if (activeTab === 'command') fetchIPCommand();
            else fetchLocalAddresses();
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition"
        >
          Refresh
        </button>
      </div>
    </div>
  );
};

export default IPConfigDisplay;
