import express from "express";
import { callGemini } from "../utils/googleClient.js";
import Message from "../models/Message.js";

const router = express.Router();

// POST: generate and save response
router.post("/", async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: "text is required" });

        const apiUrl = process.env.GOOGLE_API_URL;
        const apiKey = process.env.GOOGLE_API_KEY;

        const aiResp = await callGemini(apiUrl, apiKey, text);

        const generated =
            aiResp?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response generated";

        const doc = await Message.create({
            inputText: text,
            aiText: generated,
            meta: aiResp,
        });

        res.json({ id: doc._id, input: text, output: generated });
    } catch (err) {
        console.error(err.response?.data || err.message || err);
        res.status(500).json({
            error: "server error",
            detail: err.response?.data || err.message,
        });
    }
});

// GET: fetch all saved messages
router.get("/", async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        console.error("GET /api/generates error:", err.message);
        res.status(500).json({ error: "Failed to fetch messages" });
    }
});

// DELETE: delete a single chat by ID
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Message.findByIdAndDelete(id);
        if (!deleted) return res.status(404).json({ error: "Chat not found" });
        res.json({ message: "Chat deleted successfully", id });
    } catch (err) {
        console.error("DELETE /api/generates/:id error:", err.message);
        res.status(500).json({ error: "Failed to delete chat" });
    }
});

// DELETE: delete all chats
router.delete("/", async (req, res) => {
    try {
        await Message.deleteMany({});
        res.json({ message: "All chats deleted successfully" });
    } catch (err) {
        console.error("DELETE /api/generates error:", err.message);
        res.status(500).json({ error: "Failed to delete all chats" });
    }
});

export default router;
