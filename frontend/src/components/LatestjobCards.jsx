import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getInitials } from "@/lib/utils";

const LatestjobCards = ({ job }) => (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg">
        <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 rounded-xl border border-slate-100">
                <AvatarImage src={job.company?.logo || undefined} alt={job.company?.name || "Company"} className="rounded-xl object-cover" />
                <AvatarFallback className="rounded-xl bg-gradient-to-br from-rose-50 to-violet-50 text-sm font-bold text-[#7D1C4A]">
                    {getInitials(job.company?.name)}
                </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900">{job.company?.name || "Company"}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />{job.location || "Location not specified"}
                </p>
            </div>
        </div>
        <h3 className="mt-5 line-clamp-2 text-lg font-bold text-slate-900">{job.title}</h3>
        <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">{job.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline" className="rounded-full border-violet-100 bg-violet-50 text-violet-700">{job.position} openings</Badge>
            <Badge variant="outline" className="rounded-full border-rose-100 bg-rose-50 text-[#7D1C4A]">{job.jobType}</Badge>
            <Badge variant="outline" className="rounded-full border-emerald-100 bg-emerald-50 text-emerald-700">{job.salary} LPA</Badge>
        </div>
        <Button asChild variant="ghost" className="mt-auto w-fit px-0 pt-5 text-[#7D1C4A] hover:bg-transparent hover:text-[#64163b]">
            <Link to={`/description/${job._id}`}>View details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
        </Button>
    </article>
);

export default LatestjobCards;
