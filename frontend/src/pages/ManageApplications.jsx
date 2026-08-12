import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import { HiOutlineBuildingOffice } from 'react-icons/hi2';

const ManageApplications = () => {
  const [companies, setCompanies] = useState([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loadingComps, setLoadingComps] = useState(true);
  const [loadingApps, setLoadingApps] = useState(false);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await API.get('/companies');
        setCompanies(response.data);
      } catch (err) {
        console.error('Failed to fetch companies', err);
      } finally {
        setLoadingComps(false);
      }
    };
    fetchCompanies();
  }, []);

  useEffect(() => {
    if (selectedCompanyId) {
      const fetchApps = async () => {
        setLoadingApps(true);
        try {
          const response = await API.get(`/applications/company/${selectedCompanyId}`);
          setApplications(response.data);
        } catch (err) {
          console.error('Failed to fetch applications', err);
        } finally {
          setLoadingApps(false);
        }
      };
      fetchApps();
    }
  }, [selectedCompanyId]);

  const handleUpdateStatus = async (appId, status) => {
    try {
      await API.put(`/applications/${appId}`, { status });
      setApplications(applications.map((app) => (app._id === appId ? { ...app, status } : app)));
    } catch (err) {
      alert('Failed to update status');
    }
  };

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
        <h1 className="text-3xl font-bold text-dark-50">Manage Applications</h1>
        <p className="text-dark-400 mt-1">Review student applications for each company.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar: Companies */}
        <div className="lg:col-span-1">
          <div className="card p-4 h-[calc(100vh-12rem)] overflow-y-auto">
            <h3 className="font-semibold text-dark-200 mb-4 px-2 uppercase text-xs tracking-wider">Select Company</h3>
            {loadingComps ? (
              <div className="p-4 text-primary-400 text-sm">Loading...</div>
            ) : companies.length === 0 ? (
              <div className="p-4 text-dark-400 text-sm">No companies available.</div>
            ) : (
              <div className="space-y-2">
                {companies.map((company) => (
                  <button
                    key={company._id}
                    onClick={() => setSelectedCompanyId(company._id)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      selectedCompanyId === company._id
                        ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                        : 'text-dark-300 hover:bg-dark-800 hover:text-dark-100 border border-transparent'
                    }`}
                  >
                    <HiOutlineBuildingOffice className="text-xl flex-shrink-0" />
                    <div className="truncate">
                      <div className="font-medium text-sm truncate">{company.name}</div>
                      <div className="text-xs opacity-70 truncate">{company.package} LPA</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Content: Applications */}
        <div className="lg:col-span-3">
          <div className="card overflow-hidden p-0 h-[calc(100vh-12rem)] flex flex-col">
            {!selectedCompanyId ? (
              <div className="flex-1 flex flex-col items-center justify-center text-dark-400 p-8">
                <HiOutlineBuildingOffice className="text-6xl mb-4 opacity-20" />
                <p>Select a company from the list to view its applications.</p>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-dark-700 bg-dark-800/30">
                  <h2 className="text-xl font-bold text-white">
                    Applications for {companies.find((c) => c._id === selectedCompanyId)?.name}
                  </h2>
                </div>
                
                <div className="flex-1 overflow-x-auto overflow-y-auto">
                  {loadingApps ? (
                    <div className="p-8 text-center text-primary-400">Loading applications...</div>
                  ) : applications.length === 0 ? (
                    <div className="p-12 text-center text-dark-400">No applications received yet.</div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-dark-800/80 sticky top-0 backdrop-blur-sm">
                        <tr>
                          <th className="px-6 py-4 text-xs font-semibold text-dark-200 uppercase tracking-wider">Student Info</th>
                          <th className="px-6 py-4 text-xs font-semibold text-dark-200 uppercase tracking-wider">Academics</th>
                          <th className="px-6 py-4 text-xs font-semibold text-dark-200 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-xs font-semibold text-dark-200 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dark-700/50">
                        {applications.map((app) => (
                          <tr key={app._id} className="hover:bg-dark-800/50 transition-colors group">
                            <td className="px-6 py-4">
                              <div className="font-medium text-dark-50">{app.student?.name}</div>
                              <div className="text-xs text-dark-400">{app.student?.email}</div>
                              <div className="text-xs text-dark-400">{app.student?.phone}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-dark-300">{app.student?.branch} - Year {app.student?.year}</div>
                              <div className="text-xs font-semibold text-emerald-400">CGPA: {app.student?.cgpa}</div>
                            </td>
                            <td className="px-6 py-4">
                              {getStatusBadge(app.status)}
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                              {app.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleUpdateStatus(app._id, 'accepted')}
                                    className="btn-success text-xs py-1.5 px-3"
                                  >
                                    Accept
                                  </button>
                                  <button
                                    onClick={() => handleUpdateStatus(app._id, 'rejected')}
                                    className="btn-danger text-xs py-1.5 px-3"
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageApplications;
