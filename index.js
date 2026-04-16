import express from "express";
import axios from "axios";
import cors from "cors";    


const app = express();
const PORT = process.env.PORT || 3000;
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/api/classify", async (req, res) => {
  const { name } = req.query;
  console.log(`Received request to classify name: ${name}`);

  // Validation
  if (!name || name.trim() === "") {
    return res.status(400).json({
      status: "error",
      message: "No name provided. Please include a name query parameter.",
    });
  }


  if (typeof name !== "string") {
    return res.status(422).json({
      status: "error",
      message: "Name must be a string",
    });
  }

  try {
    const response = await axios.get(
      `https://api.genderize.io?name=${name}`
    );

    const data = response.data;

    // Edge case
    if (!data.gender || data.count === 0) {
      return res.status(422).json({
        status: "error",
        message: "No prediction available for the provided name",
      });
    }

    // Processing
    const result = {
      name: data.name,
      gender: data.gender,
      probability: data.probability,
      sample_size: data.count,
      is_confident:
        data.probability >= 0.7 && data.count >= 100,
      processed_at: new Date().toISOString(),
    };

    return res.status(200).json({
      status: "success",
      data: result,
    });

  } catch (error) {
    return res.status(502).json({
      status: "error",
      message: "Failed to fetch from external API",
    });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));