
const http = require('http');

let students = [
    { id: 1, name: "Naila", course: "ELCE" },
    { id: 2, name: "Ayesha", course: "CSE" }
];

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const id = Number(url.pathname.split('/')[2]);

    res.setHeader('Content-Type', 'application/json');

    // GET - Display all students
    if (req.method === 'GET' && url.pathname === '/students') {
        res.writeHead(200);
        return res.end(JSON.stringify(students));
    }

    // GET - Display student by ID
    if (req.method === 'GET' && url.pathname.startsWith('/students/')) {
        const student = students.find(s => s.id === id);

        if (!student) {
            res.writeHead(404);
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        res.writeHead(200);
        return res.end(JSON.stringify(student));
    }

    // Read request body for POST and PUT
    if (req.method === 'POST' || req.method === 'PUT') {
        let body = '';

        try {
            for await (const chunk of req) {
                body += chunk;
            }

            const data = JSON.parse(body);

            if (!data.name || !data.course) {
                res.writeHead(400);
                return res.end(JSON.stringify({ message: "Name and course are required" }));
            }

            // POST - Add student
            if (req.method === 'POST' && url.pathname === '/students') {
                const student = {
                    id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
                    name: data.name,
                    course: data.course
                };

                students.push(student);

                res.writeHead(201);
                return res.end(JSON.stringify(student));
            }

            // PUT - Update student
            if (req.method === 'PUT' && url.pathname.startsWith('/students/')) {
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ message: "Student not found" }));
                }

                student.name = data.name;
                student.course = data.course;

                res.writeHead(200);
                return res.end(JSON.stringify(student));
            }

        } catch (error) {
            res.writeHead(400);
            return res.end(JSON.stringify({ message: "Invalid JSON data" }));
        }
    }

    // DELETE - Delete student
    if (req.method === 'DELETE' && url.pathname.startsWith('/students/')) {
        const student = students.find(s => s.id === id);

        if (!student) {
            res.writeHead(404);
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        students = students.filter(s => s.id !== id);

        res.writeHead(200);
        return res.end(JSON.stringify({ message: "Student deleted successfully" }));
    }

    // Unknown route
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route not found" }));

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
