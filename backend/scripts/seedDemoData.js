import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Application } from "../models/application.model.js";
import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";

dotenv.config();

const demoPassword = process.env.DEMO_SEED_PASSWORD || "DemoPortal123!";

const companies = [
    {
        name: "Northstar Demo Labs",
        description: "A product team building tools for modern businesses.",
        website: "https://northstar.example",
        location: "Bengaluru, India",
    },
    {
        name: "BrightPath Demo",
        description: "A digital studio focused on accessible customer experiences.",
        website: "https://brightpath.example",
        location: "Pune, India",
    },
    {
        name: "Atlas Demo Systems",
        description: "A cloud engineering company helping teams scale reliably.",
        website: "https://atlas.example",
        location: "Hyderabad, India",
    },
    {
        name: "GreenLeaf Demo Health",
        description: "A healthcare technology team improving access to care.",
        website: "https://greenleaf.example",
        location: "Mumbai, India",
    },
];

const jobs = [
    {
        title: "Frontend Developer",
        description: "Build responsive product experiences with React and modern CSS.",
        requirements: ["React", "JavaScript", "CSS", "Accessibility"],
        salary: 12,
        experienceLevel: 2,
        location: "Bengaluru, India",
        jobType: "Full Time",
        position: 2,
        companyName: "Northstar Demo Labs",
    },
    {
        title: "Backend Engineer",
        description: "Design dependable APIs and services for a growing product platform.",
        requirements: ["Node.js", "Express", "MongoDB", "REST APIs"],
        salary: 16,
        experienceLevel: 3,
        location: "Pune, India",
        jobType: "Full Time",
        position: 1,
        companyName: "BrightPath Demo",
    },
    {
        title: "Product Designer",
        description: "Turn customer research into clear, useful product workflows.",
        requirements: ["Figma", "Prototyping", "Design Systems", "Research"],
        salary: 10,
        experienceLevel: 2,
        location: "Remote",
        jobType: "Contract",
        position: 1,
        companyName: "BrightPath Demo",
    },
    {
        title: "Cloud Support Engineer",
        description: "Help engineering teams operate secure cloud infrastructure.",
        requirements: ["Azure", "Linux", "Networking", "Troubleshooting"],
        salary: 14,
        experienceLevel: 2,
        location: "Hyderabad, India",
        jobType: "Full Time",
        position: 3,
        companyName: "Atlas Demo Systems",
    },
    {
        title: "Data Analyst",
        description: "Explore product and business data to help teams make better decisions.",
        requirements: ["SQL", "Python", "Dashboards", "Statistics"],
        salary: 11,
        experienceLevel: 1,
        location: "Mumbai, India",
        jobType: "Full Time",
        position: 2,
        companyName: "GreenLeaf Demo Health",
    },
    {
        title: "QA Automation Engineer",
        description: "Create maintainable automated checks for web applications.",
        requirements: ["Playwright", "JavaScript", "API Testing", "CI"],
        salary: 13,
        experienceLevel: 2,
        location: "Bengaluru, India",
        jobType: "Hybrid",
        position: 1,
        companyName: "Northstar Demo Labs",
    },
    {
        title: "Junior UX Researcher",
        description: "Plan usability studies and share actionable findings with product teams.",
        requirements: ["User Interviews", "Usability Testing", "Research Synthesis"],
        salary: 8,
        experienceLevel: 1,
        location: "Remote",
        jobType: "Part Time",
        position: 1,
        companyName: "BrightPath Demo",
    },
    {
        title: "DevOps Engineer",
        description: "Improve deployment workflows, monitoring, and service reliability.",
        requirements: ["Docker", "Kubernetes", "CI/CD", "Cloud"],
        salary: 18,
        experienceLevel: 4,
        location: "Hyderabad, India",
        jobType: "Full Time",
        position: 2,
        companyName: "Atlas Demo Systems",
    },
];

const seedDemoData = async () => {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Demo data seeding is disabled in production.");
    }

    if (!process.env.MONGO_URI) {
        throw new Error("Set MONGO_URI in backend/.env before running the seed script.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    try {
        const password = await bcrypt.hash(demoPassword, 10);
        const recruiter = await User.findOneAndUpdate(
            { email: "demo.recruiter@jobportal.local" },
            {
                $set: {
                    fullname: "Demo Recruiter",
                    email: "demo.recruiter@jobportal.local",
                    phoneNumber: 9000000001,
                    password,
                    role: "recruiter",
                    profile: { bio: "Demo account for previewing recruiter screens." },
                },
            },
            { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
        );

        const student = await User.findOneAndUpdate(
            { email: "demo.student@jobportal.local" },
            {
                $set: {
                    fullname: "Demo Student",
                    email: "demo.student@jobportal.local",
                    phoneNumber: 9000000002,
                    password,
                    role: "student",
                    profile: {
                        bio: "Early-career developer exploring product teams.",
                        skills: ["JavaScript", "React", "SQL"],
                    },
                },
            },
            { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
        );

        const companyByName = new Map();
        for (const companyData of companies) {
            const company = await Company.findOneAndUpdate(
                { name: companyData.name, userId: recruiter._id },
                { $set: { ...companyData, userId: recruiter._id } },
                { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
            );
            companyByName.set(company.name, company);
        }

        const seededJobs = [];
        for (const jobData of jobs) {
            const { companyName, ...jobFields } = jobData;
            const job = await Job.findOneAndUpdate(
                { title: jobFields.title, created_by: recruiter._id },
                {
                    $set: {
                        ...jobFields,
                        company: companyByName.get(companyName)._id,
                        created_by: recruiter._id,
                    },
                },
                { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
            );
            seededJobs.push(job);
        }

        const applicationExamples = [
            { jobTitle: "Frontend Developer", status: "pending" },
            { jobTitle: "Product Designer", status: "accepted" },
            { jobTitle: "Data Analyst", status: "rejected" },
        ];

        for (const example of applicationExamples) {
            const job = seededJobs.find((entry) => entry.title === example.jobTitle);
            const application = await Application.findOneAndUpdate(
                { job: job._id, applicant: student._id },
                { $set: { job: job._id, applicant: student._id, status: example.status } },
                { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
            );
            await Job.updateOne(
                { _id: job._id },
                { $addToSet: { applications: application._id } }
            );
        }

        console.log(`Seeded ${companies.length} demo companies and ${seededJobs.length} demo jobs.`);
        console.log("Demo recruiter: demo.recruiter@jobportal.local");
        console.log("Demo student: demo.student@jobportal.local");
        console.log(`Password for both accounts: ${demoPassword}`);
        console.log("Override the demo password with DEMO_SEED_PASSWORD if needed.");
    } finally {
        await mongoose.disconnect();
    }
};

seedDemoData().catch((error) => {
    console.error("Could not seed demo data:", error);
    process.exitCode = 1;
});
