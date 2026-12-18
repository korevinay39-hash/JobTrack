import JobApplication from "../models/JobApplication.js";

// GET all applications with search, filter and pagination
export async function getApplications(req, res, next) {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);
        const limit = Math.min(
            Math.max(Number(req.query.limit) || 10, 1),
            100
        );

        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.search) {
            const search = req.query.search.trim();

            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        const total = await JobApplication.countDocuments(filter);

        const applications = await JobApplication.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({
            success: true,
            data: applications,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        next(error);
    }
}

// GET one application
export async function getApplication(req, res, next) {
    try {
        const item = await JobApplication.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.json({
            success: true,
            data: item
        });

    } catch (error) {
        next(error);
    }
}

// CREATE application
export async function createApplication(req, res, next) {
    try {
        const item = await JobApplication.create(req.body);

        res.status(201).json({
            success: true,
            data: item,
            message: "Application created"
        });

    } catch (error) {
        next(error);
    }
}

// UPDATE application
export async function updateApplication(req, res, next) {
    try {
        const item = await JobApplication.findByIdAndUpdate(
            req.params.id,
            req.body, {
                new: true,
                runValidators: true
            }
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.json({
            success: true,
            data: item,
            message: "Application updated"
        });

    } catch (error) {
        next(error);
    }
}

// DELETE application
export async function deleteApplication(req, res, next) {
    try {
        const item = await JobApplication.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.json({
            success: true,
            message: "Application deleted"
        });

    } catch (error) {
        next(error);
    }
}

// GET dashboard statistics
export async function getStats(req, res, next) {
    try {
        const total = await JobApplication.countDocuments();

        const grouped = await JobApplication.aggregate([{
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }]);

        const byStatus = {
            Applied: 0,
            Interview: 0,
            Selected: 0,
            Rejected: 0
        };

        grouped.forEach(row => {
            byStatus[row._id] = row.count;
        });

        res.json({
            success: true,
            data: {
                total,
                byStatus
            }
        });

    } catch (error) {
        next(error);
    }
}