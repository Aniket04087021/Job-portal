import { Company } from "../models/company.model.js";

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }
        
        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You can't register the same company.",
                success: false
            })
        };
        
        company = await Company.create({
            name: companyName,
            userId: req.id // Assuming the user is authenticated and `req.id` is the user's ID
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to register company.",
            success: false
        });
    }
}

export const getCompany = async (req, res) => {
    try {
        const userId = req.id; // logged-in user id
        const companies = await Company.find({ userId });

        if (!companies) {
            return res.status(404).json({
                message: "No companies found for this user.",
                success: false
            })
        }

        return res.status(200).json({
            companies,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to load companies.",
            success: false
        });
    }
}

// Get company by id
export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findOne({ _id: companyId, userId: req.id });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }

        return res.status(200).json({
            company,
            success: true
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Unable to load company.",
            success: false
        });
    }
}

export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
        const updateData = { name, description, website, location };

        const company = await Company.findOneAndUpdate(
            { _id: req.params.id, userId: req.id },
            updateData,
            { new: true, runValidators: true }
        );

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }

        return res.status(200).json({
            message: "Company information updated successfully.",
            company,
            success: true
        })

    } catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A company with this name already exists.",
                success: false
            });
        }
        return res.status(500).json({
            message: "Unable to update company.",
            success: false
        });
    }
}
