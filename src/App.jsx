import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import RegisterEmployee from "./RegisterEmployee";
import FetchAllEmployees from "./FetchAllEmployees";
import AdminPanel from "./admin/AdminPanel";
import "./App.css";

function App() {

    return (

        <BrowserRouter>

            {/* <nav className="navbar">

                <Link to="/register">
                    Register Employee
                </Link>

                <Link to="/employees">
                    View Employees
                </Link>

            </nav> */}


            <Routes>

                <Route
                    path="/register"
                    element={<RegisterEmployee />}
                />

                <Route
                    path="/employeepage"
                    element={<FetchAllEmployees />}
                />

                <Route
                    path="/"
                    element={<RegisterEmployee />}
                />
                <Route path="/update/:id" 
                element={<RegisterEmployee />} />

                <Route
    path="/admin"
    element={<AdminPanel />}
/>

            </Routes>

        </BrowserRouter>

    );

}

export default App;