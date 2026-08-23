import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

const View = () => {

  let [emp, setEmp] = useState({});

  let { id } = useParams();

  async function getEmp() {
    let res = await axios.get(
      `https://employee-management-system-backend-uvti.onrender.com/employees/${id}`
    );

    setEmp(res.data);
  }

  useEffect(() => {
    getEmp();
  }, [id]);

  return (
    <div>

      <h1 className="text-center p-2 text-white" style={{ backgroundColor: "#091540" }}>
        Details Page of {emp.name}
      </h1>

      <div className="d-flex justify-content-center">

        <div className="card w-25 m-4 shadow-lg">

          <div className="card-body">

  <span className="text-secondary">Name</span>
  <p className="fs-5 fw-semibold">{emp.name}</p>

  <span className="text-secondary">Role</span>
  <p className="fs-5 fw-semibold">{emp.role}</p>

  <span className="text-secondary">Age</span>
  <p className="fs-5 fw-semibold">{emp.age}</p>

  <span className="text-secondary">Salary</span>
  <p className="fs-5 fw-semibold">₹{emp.salary}</p>

  <span className="text-secondary">Address</span>
  <p className="fs-5 fw-semibold">{emp.address}</p>

  <span className="text-secondary">Experience</span>
  <p className="fs-5 fw-semibold">{emp.experience} Years</p>

  <span className="text-secondary">Attendance Status</span>
  <p>
    {emp.isPresent ? (
      <span className="badge text-bg-success fs-6">
        Present
      </span>
    ) : (
      <span className="badge text-bg-danger fs-6">
        Absent
      </span>
    )}
  </p>

  <Link className="btn btn-primary btn-sm w-100" to="/">
  Go to Home
</Link>

</div>
        </div>

      </div>

    </div>
  );
};

export default View;