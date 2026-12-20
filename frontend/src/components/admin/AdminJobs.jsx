import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { setSearchJobByText } from '@/redux/jobSlice'
import { BriefcaseBusiness, Building2, Search, Users } from 'lucide-react'
import AdminPageHeader from './AdminPageHeader'

const AdminJobs = () => {
    const { loading: jobsLoading, error: jobsError } = useGetAllAdminJobs();
    const { loading: companiesLoading } = useGetAllCompanies();
    const [input, setInput] = useState("");
    const [jobType, setJobType] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { allAdminJobs = [] } = useSelector(store => store.job);
    const { companies = [] } = useSelector(store => store.company);

    useEffect(() => {
        dispatch(setSearchJobByText(input));
    }, [dispatch, input]);

    const applicantCount = allAdminJobs.reduce((total, job) => total + (job.applications?.length || 0), 0);
    const stats = [
        { label: "Job postings", value: jobsLoading ? "—" : allAdminJobs.length, icon: BriefcaseBusiness, color: "bg-rose-50 text-[#7D1C4A]" },
        { label: "Applications received", value: jobsLoading ? "—" : applicantCount, icon: Users, color: "bg-violet-50 text-violet-700" },
        { label: "Company profiles", value: companiesLoading ? "—" : companies.length, icon: Building2, color: "bg-emerald-50 text-emerald-700" }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    title="Job listings"
                    description="Manage your openings, track applicants, and keep your hiring pipeline moving."
                    icon={BriefcaseBusiness}
                    action={
                        <Button onClick={() => navigate("/admin/jobs/create")} className="bg-white text-[#68163e] hover:bg-rose-50">
                            <BriefcaseBusiness className="h-4 w-4" /> Post a job
                        </Button>
                    }
                />

                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    {stats.map(({ label, value, icon: Icon, color }) => (
                        <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-500">{label}</p>
                                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span>
                            </div>
                            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
                        </div>
                    ))}
                </div>

                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                            <h2 className="font-semibold text-slate-900">Your openings</h2>
                            <p className="text-sm text-slate-500">Search and filter roles, then review their candidate pipeline.</p>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_200px_auto] xl:w-[min(100%,680px)]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    className="pl-9"
                                    aria-label="Search jobs by title or company"
                                    placeholder="Search title or company"
                                    value={input}
                                    onChange={event => setInput(event.target.value)}
                                />
                            </div>
                            <select
                                aria-label="Filter jobs by employment type"
                                value={jobType}
                                onChange={event => setJobType(event.target.value)}
                                className="h-10 rounded-md border border-input bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <option value="">All employment types</option>
                                {["Full Time", "Part Time", "Contract", "Internship", "Hybrid", "Remote"].map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                            {(input || jobType) && (
                                <Button type="button" variant="outline" onClick={() => { setInput(""); setJobType(""); }}>
                                    Clear filters
                                </Button>
                            )}
                        </div>
                    </div>
                    <AdminJobsTable jobType={jobType} loading={jobsLoading} error={jobsError} />
                </section>
            </main>
        </div>
    );
};

export default AdminJobs;
