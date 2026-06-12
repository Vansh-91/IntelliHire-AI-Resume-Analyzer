const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    fileName: {
      type: String,
      required: true
    },

    fileUrl: {
      type: String,
      required: true
    },

    resumeText: {
      type: String,
      default: ''
    },

    jobDescription: {
      type: String,
      default: ''
    },

    atsScore: {
      type: Number,
      default: 0
    },

    matchPercentage: {
      type: Number,
      default: 0
    },

    missingKeywords: [
      {
        type: String
      }
    ],

    strengths: [
      {
        type: String
      }
    ],

    weaknesses: [
      {
        type: String
      }
    ],

    suggestions: [
      {
        type: String
      }
    ],

    recruiterFeedback: {
      type: String,
      default: ''
    },

    interviewChance: {
      type: String,
      enum: [
        'Low',
        'Medium',
        'High',
        'Unknown'
      ],
      default: 'Unknown'
    },

    verdict: {
      type: String,
      enum: [
        'Shortlist',
        'Maybe',
        'Reject',
        'Unknown'
      ],
      default: 'Unknown'
    },

    analysis: {
      type: String,
      default: ''
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Processing',
        'Completed',
        'Failed'
      ],
      default: 'Pending'
    },

    aiModel: {
      type: String,
      default: 'command-a-03-2025'
    },

    processingTime: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const ResumeModel = mongoose.model(
  'Resume',
  resumeSchema
);

module.exports = ResumeModel;