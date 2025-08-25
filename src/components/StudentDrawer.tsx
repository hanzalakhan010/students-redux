import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { type AppDispatch } from '../app/store'
import { addStudent } from '../fetaures/students'
import Button from './ui/Button'
import Drawer from './ui/Drawer'
import Input from './ui/Input'

interface StudentDrawerProps {
  open: boolean
  onClose: () => void
}

const StudentDrawer: React.FC<StudentDrawerProps> = ({ open, onClose }) => {
  const dispatch = useDispatch<AppDispatch>()
  const [formData, setFormData] = useState({
    name: '',
    age: 0,
    major: '',
    courses: []
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // console.log('fromData', formData)
    dispatch(addStudent(formData))
    onClose()
    setFormData({ name: '', age: 0, major: '', courses: [] })
  }

  return (
    <Drawer isOpen={open} onClose={onClose} title="Add New Student">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          label="Name"
          name="name"
          placeholder="Enter student name"
          value={formData.name}
          onChange={handleChange}
        />
        <Input
          label="Age"
          name="age"
          placeholder="Enter student age"
          value={formData.age}
          type='number'
          onChange={handleChange}
        />
        <Input
          label="Major"
          name="major"
          placeholder="Enter student major"
          value={formData.major}
          onChange={handleChange}
        />
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Drawer>
  )
}

export default StudentDrawer