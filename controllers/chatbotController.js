const Course = require("../models/Course");

exports.chat = async (req, res) => {
  try {
    const { message, courseId } = req.body;

    let courseContext = "";
    if (courseId) {
      try {
        const course = await Course.findById(courseId);
        if (course) {
          courseContext = `Student is enrolled in: "${course.title}". Roadmap: ${course.roadmap?.map((r, i) => `${i+1}. ${r.title || r}`).join(", ")}`;
        }
      } catch (err) {}
    }

    const prompt = `You are Skillovia's AI learning assistant — a friendly expert tutor helping students learn tech skills.
${courseContext ? `Student context: ${courseContext}` : ""}
Answer clearly and encouragingly.

Student asks: ${message}`;

    const models = [
      "mistralai/mistral-small-3.1-24b-instruct:free",
      "meta-llama/llama-3.2-3b-instruct:free",
      "google/gemma-3-4b-it:free",
      "microsoft/phi-3-mini-128k-instruct:free"
    ];

    let reply = null;

    for (const model of models) {
      try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model,
            messages: [{ role: "user", content: prompt }]
          })
        });

        const data = await response.json();
        if (data.choices && data.choices[0]) {
          reply = data.choices[0].message.content;
          break;
        }
        console.log(`Model ${model} failed:`, data.error?.message);
      } catch (err) {
        console.log(`Model ${model} failed, trying next...`);
      }
    }

    if (!reply) {
      return res.json({ 
        success: true, 
        reply: "Sorry, AI is temporarily unavailable. Please try again in a moment!" 
      });
    }

    res.json({ success: true, reply });

  } catch (err) {
    console.error("Chatbot error:", err);
    res.json({ success: true, reply: "Sorry, I'm having trouble connecting. Please try again!" });
  }
};