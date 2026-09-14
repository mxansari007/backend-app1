const express = require('express');
const app = express()
const port = 3000

app.use(express.json());


const students = [
  { id: 1, name: 'John Doe', age: 20 },
  { id: 2, name: 'Jane Smith', age: 22 }
]


app.post('/student',(req,res)=>{
        const newStudent=req.body;
        students.push(newStudent);

        res.status(201).json(
            {message:'Student added successfully'}
        )
})


app.get('/students',(req,res)=>{

    res.status(200).json({
        message: 'List of students',
        data: students
    })
})


app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.patch("/student/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find(item => item.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const { name, age } = req.body;

  if (name !== undefined) {
    student.name = name;
  }

  if (age !== undefined) {
    student.age = age;
  }

  return res.status(200).json({
    message: "Student updated successfully",
    data: student,
    students
  });
});

app.delete("/student/:id", (req, res) => {
  const id = Number(req.params.id);

  const studentIndex = students.findIndex(item => item.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  students.splice(studentIndex, 1);
  return res.status(200).json({
    message: "Student deleted successfully",
    data: students
  });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
