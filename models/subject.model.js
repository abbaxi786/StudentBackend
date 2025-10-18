import mongoose from "mongoose";

const subjectsSchema = new mongoose.Schema({
    subject: {unique:true,type:String, required:true},
    users: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

const Subjects = mongoose.model("Subjects", subjectsSchema);
export default Subjects;
