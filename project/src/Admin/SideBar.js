import React from 'react'
import './css/SideBar.css'
import { Link } from 'react-router-dom'

const SideBar = () => {
    return (
        <div className='a3'>
            <aside className='a1'>
                <img src='https://t3.ftcdn.net/jpg/01/00/57/26/360_F_100572672_6eerkmT3J2ekUtGCFP54FiGRAT9VhYsd.jpg' className='a4' />


                <ul className='a2'>
                    <li><Link to="/DashBoard">Dashboard</Link></li>
                    <li><Link to="/ExamCreation">Exam Creation</Link></li>
                    <li>Questions Manual Evalution</li>
                    <li><Link to="/register">Student Creation</Link></li>
                    <li>Reports</li>

                </ul>
            </aside>
        </div>
    )
}

export default SideBar