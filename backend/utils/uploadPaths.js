import { fileURLToPath } from "node:url";
import { join } from "node:path";

export const uploadsDirectory = fileURLToPath(new URL("../uploads/", import.meta.url));
export const resumesDirectory = join(uploadsDirectory, "resumes");
