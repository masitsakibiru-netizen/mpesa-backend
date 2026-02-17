import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 5000;

// STK Push Route
app.post("/stkpush", async (req, res) => {
  try {
    const { phone } = req.body;

    // In production, replace with real Daraja API logic
    console.log("STK Request for:", phone);

    res.json({
      message: "STK Push request sent successfully (simulation)"
    });

  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
