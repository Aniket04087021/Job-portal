import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import { USER_API_END_POINT } from "@/utills/constant";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function getInitials(name) {
  const initials = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return initials || "U";
}

export function getResumeUrl(resume) {
  if (!resume) return "";
  if (/^https?:\/\//i.test(resume)) return resume;
  if (!resume.startsWith("/uploads/resumes/")) return "";

  const backendOrigin = new URL(USER_API_END_POINT).origin;
  return new URL(resume, backendOrigin).toString();
}
