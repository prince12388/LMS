import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

// Student components/pages
import Navbar from "./components/students/Navbar";
import Footer from "./components/students/Footer";
import Home from "./pages/student/Home";
import CoursesList from "./pages/student/CoursesList";
import CourseDetails from "./pages/student/CourseDetails";
import MyEnrollments from "./pages/student/MyEnrollments";
import Player from "./pages/student/Player";

// Educator pages
import Educator from "./pages/educator/Educator";
import Dashboard from "./pages/educator/Dashboard";
import MyCourses from "./pages/educator/MyCourses";
import AddCourse from "./pages/educator/AddCourse";
import StudentsEnrolled from "./pages/educator/StudentsEnrolled";

const StudentLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const EducatorLayout = () => (
  <div className="min-h-screen flex">
    {/* Sidebar for educator is available in components/educator/Sidebar.jsx */}
    <Outlet />
  </div>
);

const App = () => {
  return (
    <Routes>
      {/* Student-facing routes */}
      <Route element={<StudentLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/course-list" element={<CoursesList />} />
        <Route path="/course-list/:input" element={<CoursesList />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/my-enrollments" element={<MyEnrollments />} />
        <Route path="/player/:courseId/:lectureId" element={<Player />} />
        {/* newly added line  */}
        <Route path='/player/:id' element={<Player/>}/>
      </Route>

      {/* Educator-facing routes */}
      <Route path="/educator" element={<EducatorLayout />}>
        <Route index element={<Educator />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="my-courses" element={<MyCourses />} />
        <Route path="add-course" element={<AddCourse />} />
        <Route path="students-enrolled" element={<StudentsEnrolled />} />
      </Route>

      {/* Fallback: render Home for unknown routes */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default App;
