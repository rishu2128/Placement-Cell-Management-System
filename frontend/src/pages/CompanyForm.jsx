import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import { HiArrowLeft } from 'react-icons/hi';

const CompanyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    package: '',
    eligibilityCriteria: '',
    lastDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchCompany = async () => {
        try {
          const res = await API.get(`/companies/${id}`);
          const company = res.data;
          // Format date to YYYY-MM-DD for input type="date"
          const dateStr = new Date(company.lastDate).toISOString().split('T')[0];
          setFormData({
            name: company.name,
            description: company.description,
            package: company.package,
            eligibilityCriteria: company.eligibilityCriteria,
            lastDate: dateStr,
          });
        } catch (err) {
          setError('Failed to fetch company details');
        }
      };
      fetchCompany();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'package' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await API.put(`/companies/${id}`, formData);
      } else {
        await API.post('/companies', formData);
      }
      navigate('/companies');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save company');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/companies" className="p-2 text-dark-300 hover:text-white bg-dark-800 rounded-lg transition-colors">
          <HiArrowLeft />
        </Link>
        <h1 className="text-2xl font-bold text-dark-50">{isEdit ? 'Edit Company' : 'Add New Company'}</h1>
      </div>

      <div className="card">
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Company Name</label>
            <input
              type="text"
              name="name"
              required
              className="input-field"
              placeholder="e.g. Google"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Package (LPA)</label>
            <input
              type="number"
              name="package"
              required
              step="0.1"
              min="0"
              className="input-field"
              placeholder="e.g. 15.5"
              value={formData.package}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Eligibility Criteria</label>
            <input
              type="text"
              name="eligibilityCriteria"
              required
              className="input-field"
              placeholder="e.g. CGPA > 8.0, No active backlogs"
              value={formData.eligibilityCriteria}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Last Date to Apply</label>
            <input
              type="date"
              name="lastDate"
              required
              className="input-field"
              value={formData.lastDate}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Description / Roles</label>
            <textarea
              name="description"
              required
              rows="4"
              className="input-field resize-none"
              placeholder="Provide details about the role, interview process, etc."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t border-dark-700">
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Saving...' : isEdit ? 'Update Company' : 'Add Company'}
            </button>
            <Link to="/companies" className="btn-secondary flex-1 text-center">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyForm;
