import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'

const AdminDashboard = () => {
  return (
    <>
    <AdminHeader/>

<div className="grid grid-cols-[1fr_3fr]">

    <AdminSideBar/>

    <div></div>

</div>

    </>
  )
}

export default AdminDashboard