import Joi from "joi";

export const applicationSchema = Joi.object({
    title: Joi.string().trim().min(1).max(120).required(),
    company: Joi.string().trim().min(1).max(120).required(),
    location: Joi.string().allow("").max(120),
    description: Joi.string().allow("").max(5000),
    status: Joi.string().valid(
        "Applied", "Interview", "Selected", "Rejected"
    ),
    salary: Joi.number().min(0).allow(null, ""),
    jobType: Joi.string().valid(
        "Full-time", "Part-time", "Contract", "Internship", ""
    ),
    jobUrl: Joi.string().uri().allow(""),
    appliedDate: Joi.date(),
    interviewDate: Joi.date().allow(null, ""),
    selectedDate: Joi.date().allow(null, "")
}).unknown(false);

export function validateApplication(req, res, next) {
    const { error, value } = applicationSchema.validate(req.body, {
        abortEarly: false,
        convert: true
    });

    if (error) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            details: error.details.map(item => item.message)
        });
    }

    req.body = value;
    next();
}