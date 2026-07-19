import axios from "axios";


const BASE_URL = "http://localhost:8081/employees";

const Department_URL="http://localhost:8081/departments";
const Designation_URL="http://localhost:8081/designations";


// Register Employee
export const registerEmployee = (employee) => {

    return axios.post(
        `${BASE_URL}/register`,
        employee
    );

};


// Fetch All Employees
export const getAllEmployees = () => {

    return axios.get(BASE_URL + "/getAllEmployee");

};


// Fetch Employee By Id
export const getEmployeeById = (id) => {

    return axios.get(`${BASE_URL}/${id}`);

};

export const updateEmployee = (id, employee) => {
    return axios.put(`${BASE_URL}/${id}`, employee);
};
export const deleteEmployee=(id)=>{

    return axios.delete(
        `${BASE_URL}/${id}`
    )
};

export const getAllDepartments = () => axios.get(Department_URL);


// Designation API
export const getAllDesignations = () => axios.get(Designation_URL);