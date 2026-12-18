import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';

const INITIAL_COURSES = [
  { id: 1, name: 'Programowanie w C#', capacity: 20, enrolled: 15 },
  { id: 2, name: 'Angular dla początkujących', capacity: 15, enrolled: 15 },
  { id: 3, name: 'Kurs Django', capacity: 25, enrolled: 10}
]

const STORAGE_KEY = "courseEnrolled"

const loadCourses = () => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  if (!saved) return INITIAL_COURSES
  return INITIAL_COURSES.map((course) => ({ ...course, enrolled: saved.id ?? course.enrolled}))
}

const saveCourses = (courses) => {
  const enrolledById = Object.fromEntries(courses.map((course) => [course.id, course.enrolled]))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolledById))
}

const App = () => {
  const [courses, setCourses] = useState(loadCourses)
  const [nameAndSurname, setNameAndSurname] = useState('')
  const [selectedCourseId, setSelectedCourseId] = useState('')

  const selectedCourse = courses.find((course) => course.id === Number(selectedCourseId))
  const selectedIsFull = selectedCourse ? selectedCourse.enrolled >= selectedCourse.capacity : false
  const canSubmit = nameAndSurname.trim() !== '' && selectedCourse && !selectedIsFull

  const onSubmit = (event) => {
    event.preventDefault()
    if (!canSubmit) return
    const nextCourses = courses.map((course) => 
      course.id === selectedCourse.id ? { ...course, enrolled: course.enrolled + 1 } : course
    )

    setCourses(nextCourses)
    saveCourses(nextCourses)
    console.log(`Zapisano: ${nameAndSurname} na ${selectedCourse.name}`)
    setNameAndSurname('')
    setSelectedCourseId('')
  }

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY)
    setCourses(INITIAL_COURSES)
    console.log("Pamięć wyczyszczona")
  }

  return (
    <div className='container mt-4'>
      <h2>Lista kursów</h2>
      <div className='row mb-4'>
        {courses.map((course) => {
          const remaining = course.capacity - course.enrolled;
        })}
      </div>
    </div>
  )
}

export default App