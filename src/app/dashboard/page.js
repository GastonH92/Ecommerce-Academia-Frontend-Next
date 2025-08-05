
import React from 'react'
import AdminGuard from '@/components/AdminGuard';
import Dashboard from '@/components/Dashboard/Dashboard';


export default async function dashboardAdmin() {
  
  return (
    <AdminGuard>
      
    <div className="p-4">
     <Dashboard />
    </div>




    </AdminGuard>
  );
}
