import { Job } from "../models/job.model.js";
import { Company } from "../models/company.model.js";

// admin post krega job
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;

        const salaryAmount = Number(salary);
        const experienceYears = Number(experience);
        const openPositions = Number(position);
        const requirementsList = Array.isArray(requirements)
            ? requirements.map(requirement => String(requirement).trim()).filter(Boolean)
            : String(requirements || "").split(",").map(requirement => requirement.trim()).filter(Boolean);

        if (!title?.trim() || !description?.trim() || !requirementsList.length || !location?.trim() || !jobType?.trim() ||
            !Number.isFinite(salaryAmount) || salaryAmount <= 0 ||
            !Number.isFinite(experienceYears) || experienceYears < 0 ||
            !Number.isInteger(openPositions) || openPositions < 1 || !companyId) {
            return res.status(400).json({
                message: "Enter all job details and use valid salary, experience, and position values.",
                success: false
            })
        };

        const company = await Company.findOne({ _id: companyId, userId });
        if (!company) {
            return res.status(400).json({
                message: "Select a company that belongs to your account.",
                success: false
            });
        }

        const job = await Job.create({
            title: title.trim(),
            description: description.trim(),
            requirements: requirementsList,
            salary: salaryAmount,
            location: location.trim(),
            jobType: jobType.trim(),
            experienceLevel: experienceYears,
            position: openPositions,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to create job.", success: false });
    }
}
// student k liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to load jobs.", success: false });
    }
}
// student
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to load job.", success: false });
    }
}
// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate('company').sort({ createdAt: -1 });
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to load your jobs.", success: false });
    }
}