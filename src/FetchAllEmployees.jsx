import { useEffect, useState } from "react";
import { 
    getAllEmployees,
    deleteEmployee
} from "./employeeService";
import "./FetchAllEmployees.css";
import { useNavigate } from "react-router-dom";


function FetchAllEmployees() {
const [employees, setEmployees] = useState([]);
const [searchEmployeeId, setSearchEmployeeId] = useState("");
const navigate = useNavigate();


const filteredEmployees = employees.filter((employee)=>
    employee.employeeId.toString().includes(searchEmployeeId));

const employeeExists = employees.some(
    (employee) =>
        employee.employeeId.toString() === searchEmployeeId
);        

useEffect(()=>{

        loadEmployees();

    },[]);
    function loadEmployees(){
         getAllEmployees()
         .then((response)=>{
        console.log(response.data);
        setEmployees(response.data);
 })
        .catch((error)=>{
            console.log(error);
 });

 }

 function handleDelete(id) {

    if (id === "") {
        alert("Please enter Employee ID");
        return;
    }

    const employeeExists = employees.some(
        (employee) => employee.employeeId.toString() === id
    );

    if (!employeeExists) {
        alert("Employee ID not found");
        return;
    }

    if (window.confirm("Are you sure you want to delete?")) {

        deleteEmployee(id)
            .then(() => {
                alert("Employee Deleted Successfully");
                setSearchEmployeeId("");
                loadEmployees();
            })
            .catch((error) => {
                console.log(error);
                alert("Delete Failed");
            });
    }
}

    return (


        <div className="table-container">
            <div className="search-container">
                <input

                    type="text"

                    className="search-input"

                    placeholder="Search by Employee ID"

                    value={searchEmployeeId}

                    onChange={
                        (e)=>
                        setSearchEmployeeId(
                            e.target.value
                        )
                    }

                />
                 <button
    className="update-btn"
    onClick={() => {
        if (searchEmployeeId === "") {
            alert("Please enter Employee ID");
            return;
        }

        if (!employeeExists) {
            alert("Employee ID not found");
            return;
        }

        navigate(`/update/${searchEmployeeId}`);
    }}
>
    Update
</button>

                <button

                    className="delete-btn"

                    onClick={()=>{

                        handleDelete(
                            searchEmployeeId
                        );

                    }}

                >

                    Delete
                </button>

            </div>

            <h2>
                Employee List
            </h2>

            <table>
                <thead>
                    <tr>


                        <th>ID</th>

                        <th>First Name</th>

                        <th>Middle Name</th>

                        <th>Last Name</th>

                        <th>Gender</th>

                        <th>DOB</th>

                        <th>Email</th>

                        <th>Mobile</th>

                        <th>Alternate Mobile</th>

                        <th>Address</th>

                        <th>City</th>

                        <th>State</th>

                        <th>Country</th>

                        <th>Pincode</th>

                        <th>Username</th>

                        <th>Department</th>

                        <th>Designation</th>


                    </tr>
               </thead>
               <tbody>
    {filteredEmployees.length > 0 ? (
        filteredEmployees.map((employee) => (
            <tr key={employee.employeeId}>
                <td>{employee.employeeId}</td>
                <td>{employee.firstName}</td>
                <td>{employee.middleName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.gender}</td>
                <td>{employee.dateOfBirth}</td>
                <td>{employee.email}</td>
                <td>{employee.mobileNumber}</td>
                <td>{employee.alternateContactNumber}</td>
                <td>{employee.currentAddress}</td>
                <td>{employee.city}</td>
                <td>{employee.state}</td>
                <td>{employee.country}</td>
                <td>{employee.pincode}</td>
                <td>{employee.username}</td>
                <td>{employee.department?.departmentName}</td>
                <td>{employee.designation?.designationName}</td>
            </tr>
        ))
    ) : (
        <tr>
            <td colSpan="17" style={{ textAlign: "center" }}>
                Employee not found
            </td>
        </tr>
    )}
</tbody>
            </table>
        </div>

    );


}



export default FetchAllEmployees;