import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { resumesDirectory } from "../utils/uploadPaths.js";

export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;
         
        if (!fullname || !email || !phoneNumber || !password || !["student", "recruiter"].includes(role)) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };

        const hasStrongPassword =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /\d/.test(password) &&
            /[^A-Za-z0-9\s]/.test(password);

        if (!hasStrongPassword) {
            return res.status(400).json({
                message: "Password must be 8+ characters and include uppercase and lowercase letters, a number, and a symbol.",
                success: false
            });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exists with this email.',
                success: false,
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {}
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to create account.",
            success: false
        });
    }
}

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };

        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };

        // check role is correct or not
        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            })
        };

        const tokenData = {
            userId: user._id
        }
        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).cookie("token", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        }).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to log in.",
            success: false
        });
    }
}

export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", {
            maxAge: 0,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to log out.",
            success: false
        });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;

        let skillsArray;
        if (skills) {
            skillsArray = skills.split(",").map(skill => skill.trim()).filter(Boolean);
        }
        
        const userId = req.id; // middleware authentication
        let user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({
                message: "User not found.",
                success: false
            })
        }

        // updating data
        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio !== undefined) user.profile.bio = bio;
        if (skills !== undefined) user.profile.skills = skillsArray;

        await user.save();

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).json({
            message: "Profile updated successfully.",
            user,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to update profile.",
            success: false
        });
    }
}

export const uploadResume = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Choose a PDF resume to upload.", success: false });
    }

    const file = req.file;
    const hasPdfSignature = file.buffer.subarray(0, 5).toString() === "%PDF-";
    if (extname(file.originalname).toLowerCase() !== ".pdf" || !hasPdfSignature) {
        return res.status(400).json({ message: "The selected file is not a valid PDF.", success: false });
    }

    try {
        const user = await User.findById(req.id);
        if (!user) {
            return res.status(404).json({ message: "User not found.", success: false });
        }

        const safeOriginalName = basename(file.originalname)
            .replace(/[\u0000-\u001f\u007f]/g, "")
            .trim()
            .slice(0, 255) || "resume.pdf";
        const fileName = `${randomUUID()}.pdf`;
        const filePath = join(resumesDirectory, fileName);
        const resumeUrl = `/uploads/resumes/${fileName}`;

        await mkdir(resumesDirectory, { recursive: true });
        await writeFile(filePath, file.buffer, { flag: "wx" });

        const previousResume = user.profile?.resume;
        if (!user.profile) user.profile = {};
        user.profile.resume = resumeUrl;
        user.profile.resumeOriginalName = safeOriginalName;

        try {
            await user.save();
        } catch (error) {
            try {
                await unlink(filePath);
            } catch (cleanupError) {
                console.error("Unable to remove an unreferenced resume upload:", cleanupError);
            }
            throw error;
        }

        const previousFileName = typeof previousResume === "string" && previousResume.startsWith("/uploads/resumes/")
            ? previousResume.slice("/uploads/resumes/".length)
            : "";
        if (previousFileName && basename(previousFileName) === previousFileName && /^[a-f0-9-]+\.pdf$/i.test(previousFileName)) {
            try {
                await unlink(join(resumesDirectory, previousFileName));
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Unable to remove the previous resume:", error);
                }
            }
        }

        const safeUser = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        };

        return res.status(200).json({
            message: "Resume uploaded successfully.",
            user: safeUser,
            success: true
        });
    } catch (error) {
        console.error("Resume upload failed:", error);
        return res.status(500).json({ message: "Unable to upload resume.", success: false });
    }
};
