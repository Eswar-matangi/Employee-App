import React, { useEffect, useState } from 'react'
import { data, Link } from 'react-router'
import Employee from '../Components/Employee'
import axios from 'axios'
import Edit from './Edit'

const Home = () => {
    //2.usestate for storing change of state of each comp
    let [employee, setEmployee] = useState([])



    //1.fetch data from backend
    async function getEmp() {
        let res = await axios.get("https://employee-management-system-backend-uvti.onrender.com/employees/")
        console.log(res);
        setEmployee(res.data)

    }

    useEffect(() => {
        getEmp()
    }, [])

    return (
        
        <div>
            <h1 className="text-center p-2 text-white" style={{ backgroundColor: "#091540" }}>
                Employee Management System
            </h1>
            <div className='text-center'>

                <Link className="btn btn-outline-success me-5" to="/create">Add Employee</Link>
            </div>
            <div className='container d-flex justify-content-center'>
                <div className="row ">
                    {
                        employee.map((emp) => (
                            <div className="col-12 col-md-6 col-lg-4 mt-4">
                                <Employee emp={emp} />
                            </div>
                        ))
                    }
                </div>
            </div>



        </div>
    )
}

export default Home