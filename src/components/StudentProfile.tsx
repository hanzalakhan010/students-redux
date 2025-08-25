import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { type AppDispatch, type RootState } from "../app/store";
import { loadStudents, deleteStudent } from "../fetaures/students";
import Button from "./ui/Button";

const StudentProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { students, loading, error } = useSelector(
    (state: RootState) => state.students
  );

  // find student in state
  const student = students.find((s) => s.id === Number(id));

  // if student list not loaded, fetch
  useEffect(() => {
    if (!students.length) { 
      dispatch(loadStudents());
    }
  }, [students.length, dispatch]);

  function handleDelete() {
    dispatch(deleteStudent(Number(id)));
    navigate("/students"); // redirect back after delete
  }

  if (loading) return <p className="p-5 text-gray-500">Loading...</p>;
  if (error) return <p className="p-5 text-red-500">Error: {error}</p>;
  if (!student) return <p className="p-5 text-gray-500">Student not found</p>;

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white rounded-2xl shadow-md p-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
        <p className="text-gray-500">
          Age {student.age} • {student.major}
        </p>
      </div>

      <hr className="my-4" />

      {/* Courses */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Enrolled Courses</h2>
        {student.courses.length ? (
          <ul className="space-y-2">
            {student.courses.map((course, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
              >
                <span className="text-gray-700">{course.courseName}</span>
                <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-100 text-blue-700">
                  {course.grade}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No courses enrolled yet.</p>
        )}
      </div>

      <div className="flex gap-2 mt-6">
        <Button onClick={() => navigate(`/students/${id}/edit`)}>Edit</Button>
        <Button type="reset" onClick={handleDelete}>
          Delete
        </Button>
        <Button onClick={() => navigate("/students")}>Back</Button>
      </div>
    </div>
  );
};

export default StudentProfile;
