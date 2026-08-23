import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Create = () => {

    let navigate = useNavigate()

    let [name, setname] = useState("")
    let [age, setAge] = useState("")
    let [role, setRole] = useState("")
    let [salary, setSalary] = useState("")
    let [experience, setExperince] = useState("")
    let [address, setAddress] = useState("")
    let [isPresent, setIsPresent] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        let employee = {
            "name": name,
            "age": age,
            "role": role,
            "salary": salary,
            "experience": experience,
            "address": address,
            "isPresent": isPresent,
        }
        console.log(employee);
        
        async function addEmp(){
            await axios.post("https://employee-management-system-backend-uvti.onrender.com/employees/",employee)
            navigate("/")
        }
        addEmp()
    }


    return (
        <>
        <h1 className='bg-primary text-center p-2' >Add Employee</h1>
        <div className="d-flex justify-content-center align-items-center vh-90">
            <form className="w-50 pt-5" onSubmit={handleSubmit}>
                <div className="mb-3 border border-dark p-4 rounded">

                    <label className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Name"
                        required
                        value={name}
                        onChange={(e) => setname(e.target.value)}


                    />

                    <label className="form-label">Age</label>
                    <input
                        type="number"
                        className="form-control mb-3"
                        placeholder="Age"
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}

                    />

                    <label className="form-label">Role</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        required
                        placeholder="Role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}

                    />


                    <label className="form-label">Salary</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Salary"
                        required
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}

                    />

                    <label className="form-label">Experience</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        required
                        placeholder="Experience"
                        value={experience}
                        onChange={(e) => setExperince(e.target.value)}
                    />

                    <label className="form-label">Address</label>
                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Address"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                    <label className="form-label">
                        Select Attendance
                    </label>

                    <select
                        className="form-select mb-3"
                        value={isPresent}
                        required
                        onChange={(e) =>
                            setIsPresent(e.target.value === "true")
                        }
                    >
                        <option value="true">Present</option>
                        <option value="false">Absent</option>

                    </select>


                    <button className="btn btn-primary" >
                        Add
                    </button>

                </div>
            </form>
        </div>
        </>
    );
};

export default Create;