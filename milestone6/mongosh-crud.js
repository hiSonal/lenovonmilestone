use studentDB

db.createCollection("students")

db.students.insertMany([
  { name: "Amit Sharma", age: 20, course: "BCA", marks: 85 },
  { name: "Riya Patil", age: 21, course: "BSc CS", marks: 92 },
  { name: "Rahul Verma", age: 22, course: "MCA", marks: 78 }
])

db.students.find()

db.students.find({ marks: { $gt: 80 } })

db.students.updateOne(
  { name: "Amit Sharma" },
  { $set: { marks: 90 } }
)

db.students.deleteOne({ name: "Rahul Verma" })

db.students.find()