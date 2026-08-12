import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import StatsCard from '../components/StatsCard';
import { HiOutlineUsers, HiOutlineBuildingOffice, HiOutlineDocumentText, HiOutlineChartBar } from 'react-icons/hi2';

const Dashboard = () => {
  const { user, isAdmin } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCompanies: 0,
    totalApplications: 0,
    placementRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/stats');
        setStats(response.data);
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-50">Welcome, {user?.name}! 👋</h1>
        <p className="text-dark-400 mt-2">Here's an overview of the placement activities.</p>
      </div>

      {loading ? (
        <div className="text-primary-400">Loading stats...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatsCard
            title="Total Students"
            value={stats.totalStudents}
            icon={<HiOutlineUsers />}
            gradient="from-blue-500 to-cyan-500"
          />
          <StatsCard
            title="Total Companies"
            value={stats.totalCompanies}
            icon={<HiOutlineBuildingOffice />}
            gradient="from-purple-500 to-pink-500"
          />
          <StatsCard
            title="Total Applications"
            value={stats.totalApplications}
            icon={<HiOutlineDocumentText />}
            gradient="from-amber-500 to-orange-500"
          />
          <StatsCard
            title="Placement Rate"
            value={`${stats.placementRate}%`}
            icon={<HiOutlineChartBar />}
            gradient="from-emerald-500 to-teal-500"
          />
        </div>
      )}

      <h2 className="text-2xl font-bold text-dark-50 mb-6">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isAdmin ? (
          <>
            <div className="card hover:border-primary-500/50 transition-colors">
              <h3 className="text-xl font-semibold mb-2">Manage Companies</h3>
              <p className="text-dark-400 mb-6">Add, edit or remove visiting companies.</p>
              <Link to="/companies" className="btn-primary inline-block">Go to Companies</Link>
            </div>
            <div className="card hover:border-primary-500/50 transition-colors">
              <h3 className="text-xl font-semibold mb-2">Review Applications</h3>
              <p className="text-dark-400 mb-6">View and manage student applications.</p>
              <Link to="/manage-applications" className="btn-primary inline-block">Manage Applications</Link>
            </div>
          </>
        ) : (
          <>
            <div className="card hover:border-primary-500/50 transition-colors">
              <h3 className="text-xl font-semibold mb-2">Browse Companies</h3>
              <p className="text-dark-400 mb-6">View upcoming placements and apply.</p>
              <Link to="/companies" className="btn-primary inline-block">View Companies</Link>
            </div>
            <div className="card hover:border-primary-500/50 transition-colors">
              <h3 className="text-xl font-semibold mb-2">My Applications</h3>
              <p className="text-dark-400 mb-6">Track the status of your applications.</p>
              <Link to="/my-applications" className="btn-primary inline-block">Track Status</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
