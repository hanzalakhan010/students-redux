import React from 'react'
import { useDispatch } from 'react-redux'
import { type AppDispatch } from '../app/store'
import { deleteStudent } from '../fetaures/students'
import Button from './ui/Button'
import { Link } from 'react-router'

interface Course {
  courseName: string
  grade: string
}

interface Student {
  id: number
  name: string
  age: number
  major: string
  courses: Course[]
}

const StudentCard: React.FC<{ student: Student }> = ({ student }) => {
  const dispatch = useDispatch<AppDispatch>()
  function handleDelete() {
    dispatch(deleteStudent(student.id))
  }
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
      {/* Header */}
      <div className="mb-3">
        <h2 className="text-xl font-semibold text-gray-900">{student.name}</h2>
        <p className="text-sm text-gray-500">
          Age : {student.age} • Major : {student.major}
        </p>
      </div>

      {/* Divider */}
      <hr className="my-3 border-gray-200" />

      {/* Courses */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Enrolled Courses : {student?.courses?.length}</h3>
        {/* <ul className="space-y-2">
          {student?.courses?.map((course, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
            >
              <span className="text-gray-700 text-sm">{course.courseName}</span>
              <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-100 text-blue-700">
                {course.grade}
              </span>
            </li>
          ))}
        </ul> */}
        <div className='flex p-2 gap-1 justify-center'>

          <Link
            to={`/student/${student.id}`}
            className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium 
             hover:bg-blue-700 transition-colors duration-200 shadow-sm"
          >
            Edit
          </Link>
          <Button type='reset' onClick={handleDelete}>Delete</Button>
        </div>
      </div>
    </div>
  )
}

export default StudentCard