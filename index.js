const express = require('express')
const app = express()
const students = require('./data')

app.use(express.json())
app.get('/', (req, res) => {
  res.json({ message: 'Hello World' })
})
app.get('/students', (req, res) => {
  res.json(students)
})
app.post('/students', (req, res) => {
  const student = req.body
  students.push(student)
  res.json({ message: 'Student created', students })
})
app.put('/students/:id', (req, res) => {
  const id = Number(req.params.id)
  const student = req.body
  const index = students.findIndex((student) => student.id == id)
  students[index] = student
  res.json({ message: 'Student updated', students })
})
app.delete('/students/:id', (req, res) => {
  const id = Number(req.params.id)
  const student = students.filter((student) => student.id !== id)
  res.json({ message: 'Student deleted', students: student })
})
app.listen(3000, () => {
  console.log('server is running')
})
