import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        trim: true,
        default: ""
    },
    description: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["Applied", "Interview", "Selected", "Rejected"],
        default: "Applied"
    },
    salary: {
        type: Number,
        min: 0
    },
    jobType: {
        type: String,
        enum: ["Full-time", "Part-time", "Contract", "Internship", ""],
        default: ""
    },
    jobUrl: {
        type: String,
        default: ""
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    interviewDate: Date,
    selectedDate: Date
}, {
    timestamps: true
});

// Search index
jobApplicationSchema.index({
    title: "text",
    company: "text",
    description: "text"
});

// Status and date index
jobApplicationSchema.index({
    status: 1,
    createdAt: -1
});

export default mongoose.model("JobApplication", jobApplicationSchema);