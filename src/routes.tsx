import { Route } from "react-router";
import { createRoutesFromElements } from "react-router";
import Layout from "./components/ui/Layout";
import StudentsList from "./components/StudentList";
import StudentProfile from "./components/StudentProfile";

export const routes = createRoutesFromElements(
    <Route path="/" element={<Layout />} >
        <Route path="" element={<StudentsList />} />
        <Route path="/student/:id" element={<StudentProfile />} />
    </Route>
)