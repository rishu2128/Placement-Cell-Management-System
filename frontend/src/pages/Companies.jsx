import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { HiOutlineCurrencyRupee, HiOutlineCalendar, HiOutlineTrash, HiOutlinePencil } from 'react-icons/hi';

const Companies = () => {
  const { isAdmin } = useContext(AuthContext);
  const [companies, setCompanies] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const compRes = await API.get('/companies');
      setCompanies(compRes.data);

      if (!isAdmin) {
        const appRes = await API.get('/applications/my');
        setMyApplications(appRes.data);
      }
    } catch (err) {
      console.error('Error fetching data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (companyId) => {
    try {
      await API.post('/applications', { companyId });
      fetchData(); // Refresh to update applied status
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to apply');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await API.delete(`/companies/${id}`);
        setCompanies(companies.filter((c) => c._id !== id));
      } catch (err) {
        alert('Failed to delete company');
      }
    }
  };

  const hasApplied = (companyId) => {
    return myApplications.some((app) => app.company?._id === companyId || app.company === companyId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-50">Companies</h1>
          <p className="text-dark-400 mt-1">Explore and manage placement opportunities.</p>
        </div>
        {isAdmin && (
          <Link to="/companies/new" className="btn-primary">
            Add Company
          </Link>
        )}
      </div>

      {loading ? (
        <div className="text-primary-400">Loading companies...</div>
      ) : companies.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-dark-400">No companies found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => {
            const isDeadlinePassed = new Date(company.lastDate) < new Date();
            const applied = hasApplied(company._id);

            return (
              <div key={company._id} className="card flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-dark-50">{company.name}</h3>
                  {isAdmin && (
                    <div className="flex gap-2">
                      <Link to={`/companies/edit/${company._id}`} className="p-2 text-dark-300 hover:text-primary-400 bg-dark-800 rounded-lg transition-colors">
                        <HiOutlinePencil />
                      </Link>
                      <button onClick={() => handleDelete(company._id)} className="p-2 text-dark-300 hover:text-red-400 bg-dark-800 rounded-lg transition-colors">
                        <HiOutlineTrash />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-2 mb-4 flex-grow">
                  <div className="flex items-center gap-2 text-dark-300">
                    <HiOutlineCurrencyRupee className="text-lg text-emerald-400" />
                    <span>{company.package} LPA</span>
                  </div>
                  <div className="flex items-center gap-2 text-dark-300">
                    <HiOutlineCalendar className={`text-lg ${isDeadlinePassed ? 'text-red-400' : 'text-primary-400'}`} />
                    <span className={isDeadlinePassed ? 'text-red-400' : ''}>
                      Deadline: {new Date(company.lastDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="mt-4">
                    <span className="text-sm font-semibold text-dark-200">Eligibility:</span>
                    <p className="text-sm text-dark-400 mt-1">{company.eligibilityCriteria}</p>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-dark-400 line-clamp-3">{company.description}</p>
                  </div>
                </div>

                {!isAdmin && (
                  <div className="mt-4 pt-4 border-t border-dark-700">
                    {applied ? (
                      <div className="w-full text-center py-2 bg-emerald-500/10 text-emerald-400 font-semibold rounded-xl">
                        Already Applied
                      </div>
                    ) : (
                      <button
                        onClick={() => handleApply(company._id)}
                        disabled={isDeadlinePassed}
                        className={`w-full ${
                          isDeadlinePassed
                            ? 'bg-dark-800 text-dark-500 cursor-not-allowed font-semibold py-2 px-4 rounded-xl'
                            : 'btn-primary'
                        }`}
                      >
                        {isDeadlinePassed ? 'Deadline Passed' : 'Apply Now'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Companies;
