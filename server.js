import express from 'express';
import cors from 'cors';
import db from './db/db.js';
import userPostRouter from './requests/userInput.js';
import classCreationRouter from './requests/classCreation.js';
import teacherRouter from './requests/teacher.js';
import studentRouter from './requests/student.js';
import subjectRouter from './requests/subjects.js';
import uploadRouter from './requests/uploads.js';

const app = express();
app.use(cors());
app.use(express.json());


app.use("/", userPostRouter);
app.use("/", classCreationRouter);
app.use("/", teacherRouter);
app.use("/", studentRouter);
app.use("/", subjectRouter);
app.use("/", uploadRouter);




// 🟢 Default Route
app.get("/", (req, res) => {
  res.send("🚀 Server is running in the network");
});

// 🟢 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
