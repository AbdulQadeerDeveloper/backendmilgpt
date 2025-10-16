import axios from "axios";

export async function callGemini(apiUrl, apiKey, text) {
    const payload = {
        contents: [
            {
                role: "user",
                parts: [{ text }],
            },
        ],
    };

    const res = await axios.post(apiUrl, payload, {
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey, // ✅ Correct authentication header
        },
    });

    return res.data;
}
