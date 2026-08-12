import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Companies from './pages/Companies';
import CompanyForm from './pages/CompanyForm';
import MyApplications from './pages/MyApplications';
import ManageApplications from './pages/ManageApplications';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-950 text-dark-50">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Navbar />
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/companies" element={
            <ProtectedRoute>
              <Navbar />
              <Companies />
            </ProtectedRoute>
          } />
          
          <Route path="/companies/new" element={
            <ProtectedRoute requireAdmin={true}>
              <Navbar />
              <CompanyForm />
            </ProtectedRoute>
          } />
          
          <Route path="/companies/edit/:id" element={
            <ProtectedRoute requireAdmin={true}>
              <Navbar />
              <CompanyForm />
            </ProtectedRoute>
          } />
          
          <Route path="/my-applications" element={
            <ProtectedRoute>
              <Navbar />
              <MyApplications />
            </ProtectedRoute>
          } />
          
          <Route path="/manage-applications" element={
            <ProtectedRoute requireAdmin={true}>
              <Navbar />
              <ManageApplications />
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
