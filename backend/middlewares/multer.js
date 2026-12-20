import multer from 'multer';
import { extname } from 'node:path';

const storage = multer.memoryStorage();

export const singleUpload = multer({storage}).single('file');

const resumeUploadMiddleware = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
        const isPdf = extname(file.originalname).toLowerCase() === ".pdf";
        if (!isPdf) {
            callback(new Error("Resume must be a PDF file."));
            return;
        }
        callback(null, true);
    }
}).single("file");

export const resumeUpload = (req, res, next) => {
    resumeUploadMiddleware(req, res, error => {
        if (error) {
            const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
            const message = error.code === "LIMIT_FILE_SIZE" ? "Resume must be 5 MB or smaller." : error.message;
            return res.status(status).json({ message, success: false });
        }
        next();
    });
};