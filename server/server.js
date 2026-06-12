import express from "express"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())

// TEST API
app.get("/", (req, res) => {
  res.send("Server ishlayapti 🚀")
})

// DASHBOARD API
app.get("/api/student/dashboard", (req, res) => {
  res.json({
    stats: {
      average: 4.3,
      tasks: 3,
      lessons: 4,
      exams: 2,
    },

    subjects: [
      { name: "Matematika", value: 90 },
      { name: "Ingliz tili", value: 80 },
      { name: "Informatika", value: 100 },
      { name: "Fizika", value: 75 },
    ],

    tasks: [
      { title: "Matematika 10-15 bet", done: false },
      { title: "Ingliz tili essay", done: false },
      { title: "Informatika loyiha", done: false },
    ],
  })
})

// SERVER RUN
app.listen(8080, () => {
  console.log("Server 8080 portda ishlayapti 🚀")
})