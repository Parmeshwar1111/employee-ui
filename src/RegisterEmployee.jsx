import { useState, useEffect } from "react";
import {
    registerEmployee,
    getEmployeeById,
    updateEmployee,
    getAllDepartments,
    getAllDesignations
} from "./employeeService";

import {
    useParams,
    useNavigate
} from "react-router-dom";
import "./App.css";


function RegisterEmployee() {


    const { id } = useParams();
    const [errors,setErrors] = useState({});
    const [departments, setDepartments] = useState([]);
const [designations, setDesignations] = useState([]);

    const navigate = useNavigate();


    const initialEmployee = {

        firstName: "",
        middleName: "",
        lastName: "",
        gender: "",
        dateOfBirth: "",
        email: "",
        mobileNumber: "",
        alternateContactNumber: "",
        currentAddress: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
        username: "",
        password: "",
        employmentType:"",
dateOfJoining:"",
employmentStatus:"",
workLocation:"",
officeBranch:"",
confirmPassword:"",

        department: {
            departmentId: ""
        },

        designation: {
            designationId: ""
        }

    };


    const [employee, setEmployee] = useState(initialEmployee);

const validate = ()=>{

    let newErrors = {};



    // First Name

    if(!employee.firstName){

        newErrors.firstName="First Name is required";

    }
    else if(!/^[A-Za-z]+$/.test(employee.firstName)){

        newErrors.firstName=
        "Number and special character not allowed";

    }





    // Middle Name optional

    if(employee.middleName &&
       !/^[A-Za-z]+$/.test(employee.middleName)){

        newErrors.middleName=
        "Only alphabets allowed";

    }





    // Last Name

    if(!employee.lastName){

        newErrors.lastName="Last Name is required";

    }
    else if(!/^[A-Za-z]+$/.test(employee.lastName)){

        newErrors.lastName=
        "Number not allowed";

    }





    // Gender

    if(!employee.gender){

        newErrors.gender="Select gender";

    }





    // Date

    if(!employee.dateOfBirth){

        newErrors.dateOfBirth=
        "Date of birth required";

    }





    // Email

    if(!employee.email){

        newErrors.email="Email required";

    }
    else if(
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(employee.email)
    ){

        newErrors.email="Invalid email format";

    }





    // Mobile

    if(!employee.mobileNumber){

        newErrors.mobileNumber=
        "Mobile number required";

    }
    else if(
        !/^[0-9]{10}$/
        .test(employee.mobileNumber)
    ){

        newErrors.mobileNumber=
        "Mobile number must be 10 digits";

    }





    // Alternate Mobile

    if(employee.alternateContactNumber &&
        !/^[0-9]{10}$/
        .test(employee.alternateContactNumber)
    ){

        newErrors.alternateContactNumber=
        "Invalid mobile number";

    }





    // Address

    if(!employee.currentAddress){

        newErrors.currentAddress=
        "Address required";

    }





    // City

    if(!employee.city){

        newErrors.city="City required";

    }
    else if(!/^[A-Za-z ]+$/.test(employee.city)){

        newErrors.city=
        "Only alphabets allowed";

    }





    // State

    if(!employee.state){

        newErrors.state="State required";

    }





    // Country

    if(!employee.country){

        newErrors.country="Country required";

    }





    // Pincode

    if(!employee.pincode){

        newErrors.pincode="Pincode required";

    }
    else if(
        !/^[0-9]{6}$/.test(employee.pincode)
    ){

        newErrors.pincode=
        "Pincode must be 6 digits";

    }





    // Username

    if(!employee.username){

        newErrors.username=
        "Username required";

    }
    else if(
        !/^[A-Za-z0-9]+$/
        .test(employee.username)
    ){

        newErrors.username=
        "Only letters and numbers allowed";

    }





    // Password

    if(!id && !employee.password){

        newErrors.password=
        "Password required";

    }


    if(employee.password &&
       !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
       .test(employee.password)
    ){

        newErrors.password=
        "Password 8 chars, uppercase, lowercase, number & special char required";

    }





    // Department

    if(!employee.department.departmentId){

        newErrors.department=
        "Select department";

    }





    // Designation

    if(!employee.designation.designationId){

        newErrors.designation=
        "Select designation";

    }
    // Confirm Password

if(!employee.confirmPassword){

    newErrors.confirmPassword =
    "Confirm Password required";

}

else if(employee.password !== employee.confirmPassword){

    newErrors.confirmPassword =
    "Password and Confirm Password must match";

}




// Employment Type

if(!employee.employmentType){

    newErrors.employmentType =
    "Select Employment Type";

}



// Date Of Joining

if(!employee.dateOfJoining){

    newErrors.dateOfJoining =
    "Date of joining required";

}



// Employment Status

if(!employee.employmentStatus){

    newErrors.employmentStatus =
    "Select Employment Status";

}



// Work Location

if(!employee.workLocation){

    newErrors.workLocation =
    "Work Location required";

}



// Office Branch

if(!employee.officeBranch){

    newErrors.officeBranch =
    "Office Branch required";

}





    setErrors(newErrors);


    return Object.keys(newErrors).length===0;


}
function loadDepartments() {

    getAllDepartments()

        .then((response) => {

            setDepartments(response.data);

        })

        .catch((error) => {

            console.log(error);

        });

}



function loadDesignations() {

    getAllDesignations()

        .then((response) => {

            setDesignations(response.data);

        })

        .catch((error) => {

            console.log(error);

        });

}

    // Load employee data for update

    useEffect(() => {

    loadDepartments();

    loadDesignations();

    if (id) {

        getEmployeeById(id)
            .then((response) => {
                setEmployee(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }

}, [id]);





    const handleChange = (e) => {


        setEmployee({

            ...employee,

            [e.target.name]: e.target.value

        });


    };





    const handleDepartmentChange = (e) => {


        setEmployee({

            ...employee,

            department: {

                departmentId: e.target.value

            }

        });


    };





    const handleDesignationChange = (e) => {


        setEmployee({

            ...employee,

            designation: {

                designationId: e.target.value

            }

        });


    };







    const handleSubmit = (e) => {


        e.preventDefault();

       if(!validate()){

        return;

    }


        if (id) {


            // UPDATE

            updateEmployee(id, employee)

                .then((response) => {


                    console.log(response.data);


                    alert("Employee Updated Successfully");


                    navigate("/employees");


                })


                .catch((error) => {


                    console.log(error);


                    alert("Update Failed");


                });



        }

        else {


            // REGISTER


            registerEmployee(employee)

                .then((response) => {


                    console.log(response.data);


                    alert("Employee Registered Successfully");


                    setEmployee(initialEmployee);



                })


                .catch((error) => {


                    console.log(error);


                    alert("Employee Registration Failed");


                });



        }



    };






    return (


        <div className="container">


            <h2>

                {id ? "Update Employee" : "Employee Registration"}

            </h2>


<form onSubmit={handleSubmit}>


{/* ================= BASIC EMPLOYEE INFORMATION ================= */}

<h3 className="section-title">
    1. Basic Employee Information
</h3>


<div className="form-row">


<div className="form-group">

<label>First Name *</label>

<input

name="firstName"

value={employee.firstName || ""}

onChange={handleChange}

/>


{
errors.firstName &&

<span className="error">
{errors.firstName}
</span>

}


</div>





<div className="form-group">

<label>Middle Name</label>

<input

name="middleName"

value={employee.middleName || ""}

onChange={handleChange}

/>


{
errors.middleName &&

<span className="error">
{errors.middleName}
</span>

}


</div>





<div className="form-group">

<label>Last Name *</label>

<input

name="lastName"

value={employee.lastName || ""}

onChange={handleChange}

/>


{
errors.lastName &&

<span className="error">
{errors.lastName}
</span>

}


</div>





<div className="form-group">

<label>Gender *</label>


<select

name="gender"

value={employee.gender || ""}

onChange={handleChange}

>


<option value="">
Select Gender
</option>


<option value="Male">
Male
</option>


<option value="Female">
Female
</option>


</select>


{
errors.gender &&

<span className="error">
{errors.gender}
</span>

}


</div>





<div className="form-group">

<label>Date Of Birth *</label>


<input

type="date"

name="dateOfBirth"

value={employee.dateOfBirth || ""}

onChange={handleChange}

/>


{
errors.dateOfBirth &&

<span className="error">
{errors.dateOfBirth}
</span>

}


</div>





<div className="form-group">

<label>Email Address *</label>


<input

type="email"

name="email"

value={employee.email || ""}

onChange={handleChange}

/>


{
errors.email &&

<span className="error">
{errors.email}
</span>

}


</div>





<div className="form-group">

<label>Mobile Number *</label>


<input

name="mobileNumber"

value={employee.mobileNumber || ""}

onChange={handleChange}

/>


{
errors.mobileNumber &&

<span className="error">
{errors.mobileNumber}
</span>

}


</div>





<div className="form-group">

<label>Alternate Contact Number</label>


<input

name="alternateContactNumber"

value={employee.alternateContactNumber || ""}

onChange={handleChange}

/>


{
errors.alternateContactNumber &&

<span className="error">
{errors.alternateContactNumber}
</span>

}


</div>



</div>







{/* ================= EMPLOYMENT DETAILS ================= */}



<h3 className="section-title">
2. Employment Details
</h3>


<div className="form-row">



<div className="form-group">

<label>Department *</label>

<select
    value={employee.department?.departmentId || ""}
    onChange={handleDepartmentChange}
>

    <option value="">
        Select Department
    </option>

    {departments.map((department) => (

        <option
            key={department.departmentId}
            value={department.departmentId}
        >
            {department.departmentName}
        </option>

    ))}

</select>



{
errors.department &&

<span className="error">
{errors.department}
</span>

}


</div>





<div className="form-group">

<label>Designation *</label>

<select
    value={employee.designation?.designationId || ""}
    onChange={handleDesignationChange}
>

    <option value="">
        Select Designation
    </option>

    {designations.map((designation) => (

        <option
            key={designation.designationId}
            value={designation.designationId}
        >
            {designation.designationName}
        </option>

    ))}

</select>


{
errors.designation &&

<span className="error">
{errors.designation}
</span>

}


</div>






<div className="form-group">

<label>Employment Type</label>


<select

name="employmentType"

value={employee.employmentType || ""}

onChange={handleChange}

>


<option value="">
Select Type
</option>


<option value="Full-time">
Full-time
</option>


<option value="Contract">
Contract
</option>


<option value="Intern">
Intern
</option>


</select>


{
errors.employmentType &&

<span className="error">
{errors.employmentType}
</span>

}


</div>





<div className="form-group">

<label>Date Of Joining *</label>


<input

type="date"

name="dateOfJoining"

value={employee.dateOfJoining || ""}

onChange={handleChange}

/>


{
errors.dateOfJoining &&

<span className="error">
{errors.dateOfJoining}
</span>

}


</div>






<div className="form-group">

<label>Employment Status</label>


<select

name="employmentStatus"

value={employee.employmentStatus || ""}

onChange={handleChange}

>


<option value="">
Select Status
</option>


<option value="Active">
Active
</option>


<option value="Inactive">
Inactive
</option>


</select>


{
errors.employmentStatus &&

<span className="error">
{errors.employmentStatus}
</span>

}


</div>





<div className="form-group">

<label>Work Location *</label>


<input

name="workLocation"

value={employee.workLocation || ""}

onChange={handleChange}

/>


{
errors.workLocation &&

<span className="error">
{errors.workLocation}
</span>

}


</div>





<div className="form-group">

<label>Office Branch</label>


<input

name="officeBranch"

value={employee.officeBranch || ""}

onChange={handleChange}

/>


{
errors.officeBranch &&

<span className="error">
{errors.officeBranch}
</span>

}


</div>



</div>







{/* ================= ADDRESS DETAILS ================= */}



<h3 className="section-title">
3. Address Details
</h3>


<div className="form-row">



<div className="form-group full-width">

<label>
Current Address *
</label>


<input

name="currentAddress"

value={employee.currentAddress || ""}

onChange={handleChange}

/>


{
errors.currentAddress &&

<span className="error">
{errors.currentAddress}
</span>

}


</div>





<div className="form-group">

<label>City *</label>


<input

name="city"

value={employee.city || ""}

onChange={handleChange}

/>


{
errors.city &&

<span className="error">
{errors.city}
</span>

}


</div>





<div className="form-group">

<label>State *</label>


<input

name="state"

value={employee.state || ""}

onChange={handleChange}

/>


{
errors.state &&

<span className="error">
{errors.state}
</span>

}


</div>





<div className="form-group">

<label>Country *</label>


<input

name="country"

value={employee.country || ""}

onChange={handleChange}

/>


{
errors.country &&

<span className="error">
{errors.country}
</span>

}


</div>





<div className="form-group">

<label>Pincode *</label>


<input

name="pincode"

value={employee.pincode || ""}

onChange={handleChange}

/>


{
errors.pincode &&

<span className="error">
{errors.pincode}
</span>

}


</div>


</div>







{/* ================= ACCOUNT INFORMATION ================= */}



<h3 className="section-title">
4. Account Information
</h3>



<div className="form-row">



<div className="form-group">

<label>Username *</label>


<input

name="username"

value={employee.username || ""}

onChange={handleChange}

/>


{
errors.username &&

<span className="error">
{errors.username}
</span>

}


</div>





<div className="form-group">

<label>Password *</label>


<input

type="password"

name="password"

value={employee.password || ""}

onChange={handleChange}

/>


{
errors.password &&

<span className="error">
{errors.password}
</span>

}


</div>





<div className="form-group">

<label>Confirm Password *</label>


<input

type="password"

name="confirmPassword"

value={employee.confirmPassword || ""}

onChange={handleChange}

/>


{
errors.confirmPassword &&

<span className="error">
{errors.confirmPassword}
</span>

}


</div>


</div>




<button type="submit">

{
id ? "Update Employee" : "Register Employee"
}

</button>



</form>



        </div>


    );


}

export default RegisterEmployee;
