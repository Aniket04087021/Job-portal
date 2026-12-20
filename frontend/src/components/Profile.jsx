import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import Navbar from './shared/Navbar'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'
import { USER_API_END_POINT } from '@/utills/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'
import {
    ArrowRight,
    BriefcaseBusiness,
    CheckCircle2,
    Contact,
    FileText,
    Loader2,
    Mail,
    Pen,
    Phone,
    Sparkles,
    Upload
} from 'lucide-react'
import { getInitials, getResumeUrl } from '@/lib/utils'

const Profile = () => {
    const { user } = useSelector(store => store.auth)
    const isCandidate = user?.role === "student"
    const { loading: applicationsLoading, error: applicationsError } = useGetAppliedJobs(isCandidate)
    const [open, setOpen] = useState(false)
    const [resumeUploading, setResumeUploading] = useState(false)
    const resumeInputRef = useRef(null)
    const dispatch = useDispatch()
    const { allAppliedJobs } = useSelector(store => store.job || {})
    const appliedJobs = Array.isArray(allAppliedJobs) ? allAppliedJobs : []
    const profile = user?.profile || {}
    const skills = Array.isArray(profile.skills) ? profile.skills : []
    const roleLabel = user?.role === "student" ? "Candidate" : user?.role === "recruiter" ? "Recruiter" : "Member"
    const profileItems = [
        { label: "Professional bio", complete: Boolean(profile.bio?.trim()) },
        { label: "Skills", complete: skills.length > 0 },
        { label: "Phone number", complete: Boolean(user?.phoneNumber) },
        { label: "Resume", complete: Boolean(profile.resume) }
    ]
    const completedItems = profileItems.filter(item => item.complete).length
    const profileCompletion = Math.round((completedItems / profileItems.length) * 100)

    const resumeUploadHandler = async event => {
        const file = event.target.files?.[0]
        if (!file) return

        if (!file.name.toLowerCase().endsWith(".pdf")) {
            toast.error("Choose a PDF file for your resume.")
            event.target.value = ""
            return
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Resume must be 5 MB or smaller.")
            event.target.value = ""
            return
        }

        const formData = new FormData()
        formData.append("file", file)

        try {
            setResumeUploading(true)
            const response = await axios.post(`${USER_API_END_POINT}/profile/resume`, formData, {
                withCredentials: true
            })
            if (response.data.success) {
                dispatch(setUser(response.data.user))
                toast.success(response.data.message || "Resume uploaded successfully.")
            } else {
                toast.error(response.data.message || "Unable to upload your resume.")
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Unable to upload your resume.")
        } finally {
            setResumeUploading(false)
            event.target.value = ""
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-slate-50">
                <Navbar />
                <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
                    <section className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-[#7D1C4A]">
                            <Contact className="h-7 w-7" />
                        </span>
                        <h1 className="mt-5 text-2xl font-bold text-slate-900">Sign in to view your profile</h1>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Your profile details and application activity will be ready when you sign in.</p>
                        <Button asChild className="mt-6 rounded-xl bg-[#7D1C4A] hover:bg-[#64163b]">
                            <Link to="/login">Sign in <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </section>
                </main>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
                <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#7D1C4A]">
                            <Sparkles className="h-4 w-4" /> Account overview
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">My profile</h1>
                        <p className="mt-2 max-w-2xl text-slate-600">Manage your professional identity and keep your next opportunity close.</p>
                    </div>
                    <Button onClick={() => setOpen(true)} className="gap-2 rounded-xl bg-[#7D1C4A] shadow-sm hover:bg-[#64163b]">
                        <Pen className="h-4 w-4" /> Edit profile
                    </Button>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.8fr)]">
                    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#351629] via-[#7D1C4A] to-[#D17D98] sm:h-40">
                            <div className="absolute -right-10 -top-32 h-72 w-72 rounded-full border-[42px] border-white/[0.08]" />
                            <div className="absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-rose-200/20 blur-2xl" />
                            <span className="absolute left-6 top-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur sm:left-8 sm:top-7">
                                Professional profile
                            </span>
                        </div>

                        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
                            <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
                                <div className="flex min-w-0 items-end gap-4">
                                    <Avatar className="h-24 w-24 shrink-0 rounded-3xl border-4 border-white shadow-lg sm:h-28 sm:w-28">
                                        <AvatarImage src={profile.profilePhoto || undefined} alt={user.fullname || "Profile"} className="rounded-3xl object-cover" />
                                        <AvatarFallback className="rounded-3xl bg-gradient-to-br from-[#7D1C4A] to-[#D17D98] text-3xl font-bold text-white">
                                            {getInitials(user.fullname)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0 pb-1">
                                        <h2 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">{user.fullname || "Your name"}</h2>
                                        <p className="mt-1 truncate text-sm text-slate-500">{user.email || "Email not provided"}</p>
                                    </div>
                                </div>
                                <Badge variant="secondary" className="w-fit rounded-full bg-rose-50 px-3 py-1 capitalize text-[#7D1C4A]">
                                    {roleLabel}
                                </Badge>
                            </div>

                            <div className="mt-7 grid gap-3 sm:grid-cols-2">
                                <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#7D1C4A] shadow-sm"><Mail className="h-5 w-5" /></span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Email address</p>
                                        <p className="mt-1 truncate text-sm font-medium text-slate-800">{user.email || "Not provided"}</p>
                                    </div>
                                </div>
                                <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#7D1C4A] shadow-sm"><Phone className="h-5 w-5" /></span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Phone number</p>
                                        <p className="mt-1 truncate text-sm font-medium text-slate-800">{user.phoneNumber || "Not provided"}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                                <article className="rounded-2xl bg-slate-50/80 p-5">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="h-4 w-4 text-[#7D1C4A]" />
                                        <h3 className="font-semibold text-slate-900">About</h3>
                                    </div>
                                    <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">
                                        {profile.bio || "Add a short introduction to help employers get to know you."}
                                    </p>
                                </article>
                                <article className="rounded-2xl bg-slate-50/80 p-5">
                                    <h3 className="font-semibold text-slate-900">Skills</h3>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {skills.length ? skills.map((skill, index) => (
                                            <Badge key={`${skill}-${index}`} variant="outline" className="rounded-full border-rose-100 bg-white px-3 py-1 text-[#7D1C4A]">{skill}</Badge>
                                        )) : <p className="text-sm leading-6 text-slate-500">Add your skills to help recruiters find you.</p>}
                                    </div>
                                </article>
                            </div>

                            <input
                                ref={resumeInputRef}
                                type="file"
                                accept=".pdf,application/pdf"
                                aria-label="Upload a PDF resume"
                                className="sr-only"
                                onChange={resumeUploadHandler}
                                disabled={resumeUploading}
                            />
                            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#7D1C4A]"><FileText className="h-5 w-5" /></span>
                                    <div className="min-w-0">
                                        <p className="font-semibold text-slate-900">Resume</p>
                                        <p className="mt-0.5 truncate text-sm text-slate-500">{profile.resumeOriginalName || (profile.resume ? "View your resume" : "Upload a PDF resume · 5 MB max")}</p>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-3">
                                    {profile.resume && (
                                        <a href={getResumeUrl(profile.resume)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-[#7D1C4A] hover:underline">
                                            Open <ArrowRight className="h-4 w-4" />
                                        </a>
                                    )}
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        disabled={resumeUploading}
                                        onClick={() => resumeInputRef.current?.click()}
                                        className="rounded-lg"
                                    >
                                        {resumeUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                                        {resumeUploading ? "Uploading..." : profile.resume ? "Replace" : "Upload resume"}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <aside className="space-y-5">
                        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h2 className="font-semibold text-slate-900">Profile strength</h2>
                                    <p className="mt-1 text-sm text-slate-500">A complete profile stands out.</p>
                                </div>
                                <span className="text-2xl font-bold tracking-tight text-[#7D1C4A]">{profileCompletion}%</span>
                            </div>
                            <div
                                className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                                role="progressbar"
                                aria-label="Profile completeness"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={profileCompletion}
                            >
                                <div className="h-full rounded-full bg-gradient-to-r from-[#7D1C4A] to-[#D17D98] transition-all" style={{ width: `${profileCompletion}%` }} />
                            </div>
                            <ul className="mt-5 space-y-3">
                                {profileItems.map(item => (
                                    <li key={item.label} className="flex items-center gap-2.5 text-sm">
                                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${item.complete ? "text-emerald-600" : "text-slate-300"}`} />
                                        <span className={item.complete ? "text-slate-700" : "text-slate-500"}>{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button type="button" variant="outline" onClick={() => setOpen(true)} className="mt-5 w-full rounded-xl">
                                Improve your profile <Pen className="ml-2 h-4 w-4" />
                            </Button>
                        </section>

                        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#351629] to-[#7D1C4A] p-5 text-white shadow-sm sm:p-6">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"><BriefcaseBusiness className="h-5 w-5" /></span>
                            <h2 className="mt-4 text-lg font-semibold">{isCandidate ? "Keep your search moving" : "Your hiring workspace"}</h2>
                            <p className="mt-2 text-sm leading-6 text-white/75">
                                {isCandidate
                                    ? "Explore roles that match your skills and keep an eye on your applications."
                                    : "Manage your company profiles and job listings from your recruiter workspace."}
                            </p>
                            {isCandidate ? (
                                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                                    <div>
                                        <p className="text-2xl font-bold">{applicationsLoading ? "—" : appliedJobs.length}</p>
                                        <p className="text-xs text-white/70">applications sent</p>
                                    </div>
                                    <Button asChild variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                                        <Link to="/jobs">Browse jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                    </Button>
                                </div>
                            ) : (
                                <Button asChild variant="outline" className="mt-5 border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                                    <Link to="/admin/jobs">Manage jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                </Button>
                            )}
                        </section>
                    </aside>
                </div>

                {isCandidate && (
                    <section className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-[#7D1C4A]"><BriefcaseBusiness className="h-5 w-5" /></span>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Applied jobs</h2>
                                <p className="text-sm text-slate-500">Follow each application from submission through decision.</p>
                            </div>
                        </div>
                        <AppliedJobTable loading={applicationsLoading} error={applicationsError} />
                    </section>
                )}
            </main>
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile
