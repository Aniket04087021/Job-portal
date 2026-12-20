import { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utills/constant'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, CheckCircle2, Loader2, MapPin, Wallet } from 'lucide-react'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import AdminPageHeader from './AdminPageHeader'

const PostJob = () => {
    const { loading: companiesLoading, error: companiesError } = useGetAllCompanies();
    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: "1",
        companyId: ""
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { companies } = useSelector(store => store.company);
    const selectedCompany = companies.find(company => company._id === input.companyId);

    const changeEventHandler = (event) => {
        setInput(current => ({ ...current, [event.target.name]: event.target.value }));
    };

    const submitHandler = async (event) => {
        event.preventDefault();
        if (!input.companyId) {
            toast.error("Choose a company before posting this job.");
            return;
        }
        if (!input.jobType) {
            toast.error("Choose an employment type.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message || "Job posted successfully.");
                navigate("/admin/jobs");
            } else {
                toast.error(res.data.message || "Unable to post this job.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    eyebrow="New opportunity"
                    title="Post a job"
                    description="Create a clear, compelling listing and reach candidates who fit the role."
                    icon={BriefcaseBusiness}
                    action={<Button type="button" variant="outline" onClick={() => navigate("/admin/jobs")} className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">Back to jobs</Button>}
                />
                <form onSubmit={submitHandler} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
                    <div className="space-y-5">
                        {companiesLoading ? (
                            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm" role="status">Loading your company profiles...</div>
                        ) : companiesError ? (
                            <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm" role="alert">
                                <h2 className="font-semibold text-slate-900">Company profiles are unavailable</h2>
                                <p className="mt-2 text-sm text-rose-700">{companiesError}</p>
                                <p className="mt-2 text-sm text-slate-500">Reload this page to try again before publishing a job.</p>
                            </div>
                        ) : companies.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
                                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-[#7D1C4A]"><BriefcaseBusiness className="h-6 w-6" /></span>
                                <h2 className="mt-4 font-semibold text-slate-900">Add a company before posting</h2>
                                <p className="mt-2 text-sm text-slate-500">A company profile is required to publish an opening.</p>
                                <Button type="button" className="mt-5 bg-[#7D1C4A] hover:bg-[#64163b]" onClick={() => navigate("/admin/companies/create")}>Create company</Button>
                            </div>
                        ) : (
                            <>
                                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                                    <div className="mb-6 flex items-start gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#7D1C4A]"><BriefcaseBusiness className="h-5 w-5" /></span>
                                        <div><h2 className="font-semibold text-slate-900">Role details</h2><p className="mt-1 text-sm text-slate-500">Introduce the position and the team behind it.</p></div>
                                    </div>
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <Label htmlFor="title">Job title</Label>
                                            <Input id="title" type="text" name="title" required maxLength={120} placeholder="e.g. Frontend Engineer" value={input.title} onChange={changeEventHandler} className="mt-1.5" />
                                        </div>
                                        <div>
                                            <Label htmlFor="companyId">Hiring company</Label>
                                            <Select value={input.companyId} onValueChange={value => setInput(current => ({ ...current, companyId: value }))}>
                                                <SelectTrigger id="companyId" className="mt-1.5 w-full"><SelectValue placeholder="Choose a company" /></SelectTrigger>
                                                <SelectContent><SelectGroup>{companies.map(company => <SelectItem key={company._id} value={company._id}>{company.name}</SelectItem>)}</SelectGroup></SelectContent>
                                            </Select>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <Label htmlFor="description">Job description</Label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                required
                                                rows={6}
                                                maxLength={5000}
                                                placeholder="Describe the role, team, responsibilities, and what success looks like."
                                                value={input.description}
                                                onChange={changeEventHandler}
                                                className="mt-1.5 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2.5 text-sm leading-6 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                                            />
                                            <p className="mt-1 text-right text-xs text-slate-400">{input.description.length}/5000</p>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <Label htmlFor="requirements">Key requirements</Label>
                                            <textarea
                                                id="requirements"
                                                name="requirements"
                                                required
                                                rows={3}
                                                placeholder="Separate skills with commas, e.g. React, JavaScript, CSS"
                                                value={input.requirements}
                                                onChange={changeEventHandler}
                                                className="mt-1.5 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2.5 text-sm leading-6 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                                            />
                                        </div>
                                    </div>
                                </section>
                                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                                    <div className="mb-6 flex items-start gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><MapPin className="h-5 w-5" /></span>
                                        <div><h2 className="font-semibold text-slate-900">Work details</h2><p className="mt-1 text-sm text-slate-500">Set expectations for location, compensation, and experience.</p></div>
                                    </div>
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <Label htmlFor="location">Location</Label>
                                            <Input id="location" type="text" name="location" required placeholder="City, country or Remote" value={input.location} onChange={changeEventHandler} className="mt-1.5" />
                                        </div>
                                        <div>
                                            <Label>Employment type</Label>
                                            <Select value={input.jobType} onValueChange={value => setInput(current => ({ ...current, jobType: value }))}>
                                                <SelectTrigger className="mt-1.5 w-full"><SelectValue placeholder="Choose employment type" /></SelectTrigger>
                                                <SelectContent><SelectGroup>{["Full Time", "Part Time", "Contract", "Internship", "Hybrid", "Remote"].map(jobType => <SelectItem key={jobType} value={jobType}>{jobType}</SelectItem>)}</SelectGroup></SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label htmlFor="salary">Annual salary (LPA)</Label>
                                            <Input id="salary" type="number" name="salary" min="0.1" step="0.1" required placeholder="e.g. 12" value={input.salary} onChange={changeEventHandler} className="mt-1.5" />
                                        </div>
                                        <div>
                                            <Label htmlFor="experience">Experience (years)</Label>
                                            <Input id="experience" type="number" name="experience" min="0" step="1" required placeholder="e.g. 2" value={input.experience} onChange={changeEventHandler} className="mt-1.5" />
                                        </div>
                                        <div>
                                            <Label htmlFor="position">Open positions</Label>
                                            <Input id="position" type="number" name="position" min="1" step="1" required value={input.position} onChange={changeEventHandler} className="mt-1.5" />
                                        </div>
                                    </div>
                                </section>
                                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                    <Button type="button" variant="outline" onClick={() => navigate("/admin/jobs")}>Cancel</Button>
                                    <Button type="submit" disabled={loading} className="bg-[#7D1C4A] hover:bg-[#64163b]">
                                        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                                        {loading ? "Publishing..." : "Publish job"}
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                    {!companiesLoading && companies.length > 0 && (
                        <aside className="space-y-4 lg:sticky lg:top-6">
                            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><CheckCircle2 className="h-5 w-5" /></span>
                                <h2 className="mt-4 font-semibold text-slate-900">Listing checklist</h2>
                                <p className="mt-1 text-sm leading-6 text-slate-500">A complete listing helps the right candidates make a confident decision.</p>
                                <ul className="mt-5 space-y-3 text-sm">
                                    {[
                                        ["Role title", input.title],
                                        ["Company", selectedCompany?.name],
                                        ["Description", input.description],
                                        ["Requirements", input.requirements],
                                        ["Compensation", input.salary]
                                    ].map(([label, value]) => (
                                        <li key={label} className="flex items-center gap-2 text-slate-600">
                                            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${value ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                                                <CheckCircle2 className="h-3.5 w-3.5" />
                                            </span>
                                            {label}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                            <section className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
                                <Wallet className="h-5 w-5 text-[#7D1C4A]" />
                                <p className="mt-3 text-sm font-semibold text-slate-900">Keep it transparent</p>
                                <p className="mt-1 text-sm leading-6 text-slate-600">Clear salary, location, and role expectations help candidates find the right fit.</p>
                            </section>
                        </aside>
                    )}
                </form>
            </main>
        </div>
    );
};

export default PostJob;
