        import mongoose from "mongoose";

        const classSchema = new mongoose.Schema({
            name: { type: String, required: true, unique: true },
            teacher: [{ type: mongoose.Schema.Types.ObjectId, ref: "Teacher"}],
            students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
            subjects: [{type:mongoose.Schema.Types.ObjectId, ref: "Subjects"}],
            users: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
        }, { timestamps: true });

        const Class = mongoose.model("Class", classSchema);
        export default Class;
