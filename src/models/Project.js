import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
        },
        instituteName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },
        mobile: {
            type: String,
            required: true,
            trim: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
        },
        city: {
            type: String,
            required: true,
            trim: true,
        },
        feedback: {
            type: String,
            default: "",
        },
        projectFile: {
            type: String, // path to uploaded ZIP file
            required: true,
        },
    },
    {
        timestamps: true, // automatically adds createdAt & updatedAt
    }
);

export default mongoose.model("Project", projectSchema);
