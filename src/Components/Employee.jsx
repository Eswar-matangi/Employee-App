import axios from 'axios'
import React, { useState } from 'react'
import { Link, useParams } from 'react-router'

const Employee = (props) => {

    let [del , setDel] = useState([])


    function handleDelete(id){
        async function delEmp(){
            await axios.delete(`https://employee-management-system-backend-uvti.onrender.com/employees/${id}`)
            window.location.reload()
        }
        delEmp()

    }

    return (
        <div>
            <div className="card shadow-lg" style={{ width: "18rem" }}>
                <div className="card-body ">
                    <h4 className="card-title">Name : {props.emp.name}</h4>
                    <h5 className="card-text">Age : {props.emp.age}</h5>
                    <h5 className="card-text">Role : {props.emp.role}</h5>
                    {/* <p className="card-text">Salary : {props.emp.salary}</p>
                    <p className="card-text">Exp :{props.emp.experience}</p>
                    <p className="card-text">Address : {props.emp.address}</p>
                    <p className="card-text">isPresent : {props.emp.isPresent}</p> */}

                    <div className='d-flex gap-2 mt-2 justify-content-evenly'>
                        <Link className="btn btn-primary btn-sm  p-2"  to={`view/${props.emp.id}`}><i class="bi bi-eye"></i>View  </Link>
                        <Link className="btn btn-warning btn-sm text-black p-2" to={`edit/${props.emp.id}`}> <i class="bi bi-pencil-square"></i>Edit </Link>
                        <a className='btn btn-danger bt-sm pt-2 '   onClick={()=> handleDelete(props.emp.id)}> <i class="bi bi-trash"></i>Delete</a>
                    </div>




                </div>
            </div>
        </div>
    )
}

export default Employee