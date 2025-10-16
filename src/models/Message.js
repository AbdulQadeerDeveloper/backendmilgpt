import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    inputText: { type: String, required: true },
    aiText: { type: String, required: true },
    meta: { type: Object },
    createdAt: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", MessageSchema);
export default Message;
