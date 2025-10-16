import Project from "../models/Project.js";

export const submitProject = async (req, res) => {
    try {
        const {
            username,
            instituteName,
            email,
            mobile,
            location,
            city,
            feedback,
        } = req.body;

        const file = req.file;
        if (!file) return res.status(400).json({ error: "ZIP file missing" });

        // Save to database
        const newProject = new Project({
            username,
            instituteName,
            email,
            mobile,
            location,
            city,
            feedback,
            projectFile: `/uploads/${file.filename}`, // save file path
        });

        await newProject.save();

        res.status(200).json({
            message: "Project submitted successfully!",
            project: newProject,
        });
    } catch (error) {
        console.error("Error submitting project:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
