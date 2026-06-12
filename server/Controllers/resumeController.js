const ResumeModel = require('../Models/Resumemodel');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { CohereClient } = require('cohere-ai');

const cohere = new CohereClient({
  token: "2RD8Y5Gy5vdXIf8vhvKG9bJdvWosFdweHmlNQOOl"
});

const addResume = async (req, res) => {
  let pdfPath = null;

  try {

    const { userId, jobDescription } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User Id is required"
      });
    }

    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: "Job Description is required"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required"
      });
    }

    pdfPath = req.file.path;

    const pdfBuffer = fs.readFileSync(pdfPath);

    const pdfData = await pdfParse(pdfBuffer);

    const resumeText = pdfData.text;

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({
        success: false,
        message: "Unable to extract resume text"
      });
    }

    const prompt = `
You are a world-class ATS Resume Analyzer.

Analyze the resume against the job description.

Return ONLY valid JSON.

{
  "atsScore": 0,
  "matchPercentage": 0,
  "missingKeywords": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "recruiterFeedback": "",
  "interviewChance": "",
  "verdict": ""
}

Rules:
- ATS Score between 0 and 100
- Match Percentage between 0 and 100
- At least 5 missing keywords
- At least 5 strengths
- At least 5 weaknesses
- At least 7 suggestions
- Detailed recruiter feedback
- Interview Chance = Low, Medium or High
- Verdict = Shortlist, Maybe or Reject

JOB DESCRIPTION:
${jobDescription}

RESUME:
${resumeText}
`;

    const aiResponse = await cohere.chat({
      model: "command-a-03-2025",
      message: prompt,
      temperature: 0.2
    });

    let rawResult = aiResponse.text || "";

    rawResult = rawResult
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let parsedData;

    try {
      parsedData = JSON.parse(rawResult);
    } catch (err) {

      parsedData = {
        atsScore: 0,
        matchPercentage: 0,
        missingKeywords: [],
        strengths: [],
        weaknesses: [],
        suggestions: [],
        recruiterFeedback: rawResult,
        interviewChance: "Unknown",
        verdict: "Unknown"
      };
    }

    const savedResume = await ResumeModel.create({
      userId,

      fileName: req.file.originalname,
      fileUrl: req.file.path,

      atsScore: parsedData.atsScore || 0,
      matchPercentage: parsedData.matchPercentage || 0,

      jobDescription,

      strengths: parsedData.strengths || [],
      weaknesses: parsedData.weaknesses || [],
      suggestions: parsedData.suggestions || [],
      missingKeywords: parsedData.missingKeywords || [],

      recruiterFeedback:
        parsedData.recruiterFeedback || "",

      interviewChance:
        parsedData.interviewChance || "Unknown",

      verdict:
        parsedData.verdict || "Unknown",

      analysis: rawResult,

      status: "Completed"
    });

    if (fs.existsSync(pdfPath)) {
      fs.unlinkSync(pdfPath);
    }

    return res.status(200).json({
      success: true,

      resumeId: savedResume._id,

      atsScore: savedResume.atsScore,

      matchPercentage:
        savedResume.matchPercentage,

      strengths:
        savedResume.strengths,

      weaknesses:
        savedResume.weaknesses,

      suggestions:
        savedResume.suggestions,

      missingKeywords:
        savedResume.missingKeywords,

      recruiterFeedback:
        savedResume.recruiterFeedback,

      interviewChance:
        savedResume.interviewChance,

      verdict:
        savedResume.verdict
    });

  } catch (err) {

    console.log(err);

    if (pdfPath && fs.existsSync(pdfPath)) {
      fs.unlinkSync(pdfPath);
    }

    return res.status(500).json({
      success: false,
      error: "Server Error",
      message: err.message
    });
  }
};
const getresumeforallusers = async (req, res) => {
  try {

    const { userId } = req.params;

    const resumes = await ResumeModel
      .find({ userId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resumes.length,
      resumes
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      error: "Server Error",
      message: err.message
    });

  }
};

const getresumeforadmin = async (req, res) => {
  try {

    const resumes = await ResumeModel
      .find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resumes.length,
      resumes
    });

  } catch (err) {

    return res.status(500).json({
      success: false,
      error: "Server Error",
      message: err.message
    });

  }
};
module.exports = {
  addResume,
  getresumeforallusers,
  getresumeforadmin
};
