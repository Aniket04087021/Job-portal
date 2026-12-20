import { useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { BriefcaseBusiness, MapPin } from 'lucide-react'
import { getInitials } from '@/lib/utils'

const Job = ({ job }) => {
    const navigate = useNavigate();
    const postedDate = job?.createdAt ? new Date(job.createdAt) : null;
    const daysAgo = postedDate
        ? Math.max(0, Math.floor((Date.now() - postedDate.getTime()) / (1000 * 60 * 60 * 24)))
        : null;

    return (
        <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-11 w-11 rounded-xl border border-slate-100">
                        <AvatarImage src={job?.company?.logo || undefined} alt={job?.company?.name || "Company"} className="rounded-xl object-cover" />
                        <AvatarFallback className="rounded-xl bg-gradient-to-br from-rose-50 to-violet-50 text-sm font-bold text-[#7D1C4A]">
                            {getInitials(job?.company?.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">{job?.company?.name || "Company"}</p>
                        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />{job?.location || "Location not specified"}
                        </p>
                    </div>
                </div>
                {daysAgo !== null && (
                    <span className="shrink-0 rounded-full bg-slate-50 px-2.5 py-1 text-xs text-slate-500">
                        {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
                    </span>
                )}
            </div>

            <h2 className="mt-5 line-clamp-2 text-lg font-bold text-slate-900">{job?.title}</h2>
            <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">{job?.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline" className="rounded-full border-violet-100 bg-violet-50 text-violet-700">
                    <BriefcaseBusiness className="mr-1 h-3 w-3" />{job?.position} openings
                </Badge>
                <Badge variant="outline" className="rounded-full border-rose-100 bg-rose-50 text-[#7D1C4A]">{job?.jobType}</Badge>
                <Badge variant="outline" className="rounded-full border-emerald-100 bg-emerald-50 text-emerald-700">{job?.salary} LPA</Badge>
            </div>

            <div className="mt-auto pt-5">
                <Button
                    type="button"
                    onClick={() => navigate(`/description/${job?._id}`)}
                    variant="outline"
                    className="w-full rounded-xl border-slate-200 hover:border-[#7D1C4A] hover:text-[#7D1C4A]"
                >
                    View job details
                </Button>
            </div>
        </article>
    )
}

export default Job
