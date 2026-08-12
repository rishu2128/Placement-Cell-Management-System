import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { HiOutlineAcademicCap } from 'react-icons/hi';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    branch: 'CSE',
    year: 1,
    cgpa: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'year' || name === 'cgpa' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 relative py-12 px-4">
      <div className="absolute top-0 right-0 w-full h-96 bg-primary-600/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="card w-full max-w-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600/20 text-primary-500 mb-4">
            <HiOutlineAcademicCap className="text-3xl" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-dark-400">Join PlaceCell to kickstart your career</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">Full Name</label>
              <input type="text" name="name" required className="input-field" placeholder="John Doe" value={formData.name} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input type="email" name="email" required className="input-field" placeholder="john@example.com" value={formData.email} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" name="password" required className="input-field" placeholder="Create a password" value={formData.password} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Phone Number</label>
              <input type="text" name="phone" required className="input-field" placeholder="+1234567890" value={formData.phone} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Branch</label>
              <select name="branch" required className="input-field" value={formData.branch} onChange={handleChange}>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="ME">ME</option>
                <option value="CE">CE</option>
                <option value="IT">IT</option>
              </select>
            </div>
            <div>
              <label className="label">Year</label>
              <select name="year" required className="input-field" value={formData.year} onChange={handleChange}>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label">CGPA</label>
              <input type="number" name="cgpa" required step="0.01" min="0" max="10" className="input-field" placeholder="e.g. 8.5" value={formData.cgpa} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-6">
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-center text-dark-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
