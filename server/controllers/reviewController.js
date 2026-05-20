
import { reviewCode } from "../services/aiService.js";

export const analyzeCode = async (req, res) => {
  try {
    const { code } = req.body;

    const result = await reviewCode(code);

    res.json({
      success: true,
      review: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
