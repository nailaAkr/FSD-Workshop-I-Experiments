import { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent } from './services/studentService';
import './App.css';

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const [course, setCourse] = useState('');
    const [age, setAge] = useState('');

    const loadStudents = async () => {
        const data = await getStudents();
        setStudents(data);
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();

        await addStudent({
            name,
            course,
            age: Number(age)
        });

        setName('');
        setCourse('');
        setAge('');

        loadStudents();
    };

    const handleDelete = async (id) => {
        await deleteStudent(id);
        loadStudents();
    };

    return (
        <div className="container">
            <h1>Student Management System</h1>

            <form onSubmit={handleAdd}>
                <input
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    placeholder="Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />

                <button type="submit">Add Student</button>
            </form>

            <h2>Student List</h2>

            {students.map((student) => (
                <div className="student" key={student._id}>
                    <span>
                        {student.name} - {student.course} - {student.age}
                    </span>

                    <button onClick={() => handleDelete(student._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default App;