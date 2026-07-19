import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPanel.css";

function AdminPanel() {

    const [departmentName, setDepartmentName] = useState("");

    const [designationName, setDesignationName] = useState("");

    const [departments, setDepartments] = useState([]);

    const [selectedDepartment, setSelectedDepartment] = useState("");

    // Load all departments
    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = () => {
        axios.get("http://localhost:8081/departments")
            .then((response) => {
                setDepartments(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // Save Department
    const saveDepartment = () => {

        if (departmentName.trim() === "") {
            alert("Enter Department Name");
            return;
        }

        axios.post("http://localhost:8081/departments", {

            departmentName: departmentName

        }).then(() => {

            alert("Department Added Successfully");

            setDepartmentName("");

            fetchDepartments();

        }).catch((error) => {

            console.log(error);

        });

    };

    // Save Designation
    const saveDesignation = () => {

        if (selectedDepartment === "") {

            alert("Select Department");

            return;

        }

        if (designationName.trim() === "") {

            alert("Enter Designation");

            return;

        }

        axios.post("http://localhost:8081/designations", {

            designationName: designationName,

            department: {

                departmentId: selectedDepartment

            }

        }).then(() => {

            alert("Designation Added Successfully");

            setDesignationName("");

        }).catch((error) => {

            console.log(error);

        });

    };

    return (

    <div className="admin-container">

        <h2 className="admin-title">
            Admin Panel
        </h2>

        <hr />

        <h3 className="section-title">
            Add Department
        </h3>

        <input
            type="text"
            placeholder="Enter Department Name"
            value={departmentName}
            onChange={(e)=>setDepartmentName(e.target.value)}
        />

        <button
            className="save-btn"
            onClick={saveDepartment}
        >
            Save Department
        </button>

        <hr />

        <h3 className="section-title">
            Add Designation
        </h3>

        <select
            value={selectedDepartment}
            onChange={(e)=>setSelectedDepartment(e.target.value)}
        >

            <option value="">
                Select Department
            </option>

            {
                departments.map((department)=>(
                    <option
                        key={department.departmentId}
                        value={department.departmentId}
                    >
                        {department.departmentName}
                    </option>
                ))
            }

        </select>

        <input
            type="text"
            placeholder="Enter Designation Name"
            value={designationName}
            onChange={(e)=>setDesignationName(e.target.value)}
        />

        <button
            className="save-btn"
            onClick={saveDesignation}
        >
            Save Designation
        </button>

    </div>

);

}

export default AdminPanel;