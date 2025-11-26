import React from 'react'

export default function CourseList() {

    const courses = [
        {id: 1, title: 'React Basics', duration: '3 hours'},
        {id: 2, title: 'Advanced React', duration: '5 hours'},
        {id: 3, title: 'React with TypeScript', duration: '4 hours'}    
    
    ]
  return (
    <div>
        <h3> List of Courses</h3>
    <table>
        <thead>
            <tr>
                <th>Course ID</th> 
                <th>Title</th>
                <th>Duration</th>
            </tr>
        </thead>
        <tbody>
            {
                courses.map(course => (
                    <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.title}</td>
                        <td>{course.duration}</td>
                    </tr>
                ))
            }
        </tbody>
    </table>

    </div>
  )
}
