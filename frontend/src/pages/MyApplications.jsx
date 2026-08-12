import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import { HiOutlineDocumentText } from 'react-icons/hi';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get('/applications/my');
        setApplications(response.data);
      } catch (err) {
        console.error('Error fetching applications', err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'accepted':
        return <span className="badge-accepted">Accepted</span>;
      case 'rejected':
        return <span className="badge-rejected">Rejected</span>;
      default:
        return <span className="badge-pending">Pending</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-50">My Applications</h1>
        <p className="text-dark-400 mt-1">Track the status of all your job applications.</p>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="p-8 text-center text-primary-400">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center text-dark-400 mb-4">
              <HiOutlineDocumentText className="text-3xl" />
            </div>
            <h3 className="text-xl font-medium text-dark-100 mb-2">No applications yet</h3>
            <p className="text-dark-400">You haven't applied to any companies yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-dark-800 border-b border-dark-700">
                  <th className="px-6 py-4 text-sm font-semibold text-dark-200">Company Name</th>
                  <th className="px-6 py-4 text-sm font-semibold text-dark-200">Package (LPA)</th>
                  <th className="px-6 py-4 text-sm font-semibold text-dark-200">Applied Date</th>
                  <th className="px-6 py-4 text-sm font-semibold text-dark-200 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700/50">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-dark-800/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-dark-50">{app.company?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-sm text-dark-300">{app.company?.package || '-'}</td>
                    <td className="px-6 py-4 text-sm text-dark-300">{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm text-right">{getStatusBadge(app.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
