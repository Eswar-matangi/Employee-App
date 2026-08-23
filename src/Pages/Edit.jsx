import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'

const Edit = (props) => {

  let navigate = useNavigate()

  let [empl, setEmply] = useState({})
  let { id } = useParams()

  let [name, setname] = useState("")
  let [age, setAge] = useState("")
  let [role, setRole] = useState("")
  let [salary, setSalary] = useState("")
  let [experience, setExperince] = useState("")
  let [address, setAddress] = useState("")
  let [isPresent, setIsPresent] = useState(false)

  async function getEmployee(){
    let res = await axios.get( `https://employee-management-system-backend-uvti.onrender.com/employees/${id}`)
    setEmply(res.data)
    setname(res.data.name)
    setAge(res.data.age)
    setRole(res.data.role)
    setSalary(res.data.salary)
    setAddress(res.data.address)
    setIsPresent(res.data.isPresent)
    setExperince(res.data.experience)



  }
  useEffect(()=>{
    getEmployee()

  },[])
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
            await axios.put("https://employee-management-system-backend-uvti.onrender.com/employees/" +id,employee)
            navigate("/")
        }
        addEmp()
    }


  return (
    <div>
      <h1 className="text-center p-2 text-white" style={{ backgroundColor: "#091540" }} >Edit Page of  {empl.name}</h1>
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
              Update
            </button>

          </div>
        </form>
      </div>
    </div>
  )
}

export default Edit