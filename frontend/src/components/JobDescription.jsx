import { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '../utills/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Navbar from './shared/Navbar';
import { ArrowLeft, Banknote, BriefcaseBusiness, Building2, CalendarDays, Clock3, MapPin, Users } from 'lucide-react';

const JobDescription = () => {
    const {singleJob} = useSelector(store => store.job);
    const {user} = useSelector(store=>store.auth);
    const [isApplied, setIsApplied] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isApplying, setIsApplying] = useState(false);
    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();
    const job = singleJob?._id === jobId ? singleJob : null;

    const applyJobHandler = async () => {
        if (!user) {
            return;
        }

        try {
            setIsApplying(true);
            const res = await axios.post(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {}, {withCredentials:true});
            
            if(res.data.success){
                setIsApplied(true);
                const updatedSingleJob = {
                    ...job,
                    applications: [...(job.applications || []), { applicant: user._id }]
                };
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setIsApplying(false);
        }
    }

    useEffect(()=>{
        const controller = new AbortController();

        const fetchSingleJob = async () => {
            try {
                setIsLoading(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if(res.data.success){
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(res.data.job.applications.some(application =>
                        String(application.applicant?._id || application.applicant) === String(user?._id)
                    ));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    toast.error(error.response?.data?.message || "Unable to load this job.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }
        fetchSingleJob(); 
        return () => controller.abort();
    },[jobId, dispatch, user?._id]);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
                <Link to="/jobs" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#7D1C4A]">
                    <ArrowLeft className="h-4 w-4" />
                    Back to jobs
                </Link>

                {isLoading ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm" role="status">
                        Loading job details...
                    </div>
                ) : !job ? (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">
                        This job could not be found. It may have been removed.
                    </div>
                ) : (
                    <>
                        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                            <div className="h-2 bg-gradient-to-r from-[#7D1C4A] via-[#D17D98] to-rose-200" />
                            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                                <div className="flex min-w-0 items-start gap-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-[#7D1C4A]">
                                        <Building2 className="h-8 w-8" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-medium text-[#7D1C4A]">{job.company?.name || "Company"}</p>
                                        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{job.title}</h1>
                                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                                            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                                            <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness className="h-4 w-4" />{job.jobType}</span>
                                            <span className="inline-flex items-center gap-1.5"><Banknote className="h-4 w-4" />{job.salary} LPA</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 flex-col gap-2 sm:min-w-40">
                                    {user?.role === "student" ? (
                                        <Button
                                            onClick={applyJobHandler}
                                            disabled={isApplied || isApplying}
                                            className="w-full bg-[#7D1C4A] hover:bg-[#64163b]"
                                        >
                                            {isApplied ? "Application sent" : isApplying ? "Applying..." : "Apply now"}
                                        </Button>
                                    ) : !user ? (
                                        <Button asChild className="w-full bg-[#7D1C4A] hover:bg-[#64163b]">
                                            <Link to="/login">Sign in to apply</Link>
                                        </Button>
                                    ) : (
                                        <p className="rounded-lg bg-slate-50 px-3 py-2 text-center text-sm text-slate-600">
                                            Recruiter accounts can&apos;t apply to jobs.
                                        </p>
                                    )}
                                    <p className="text-center text-xs text-slate-500">
                                        {isApplied ? "You have already applied." : "Applications are free"}
                                    </p>
                                </div>
                            </div>
                        </section>

                        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
                            <section className="space-y-6">
                                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                    <h2 className="text-lg font-semibold text-slate-900">About the role</h2>
                                    <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">{job.description}</p>
                                </article>
                                {job.requirements?.length > 0 && (
                                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                                        <h2 className="text-lg font-semibold text-slate-900">What you&apos;ll need</h2>
                                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                            {job.requirements.map((requirement, index) => (
                                                <li key={`${requirement}-${index}`} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D17D98]" />
                                                    {requirement}
                                                </li>
                                            ))}
                                        </ul>
                                    </article>
                                )}
                            </section>

                            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h2 className="text-lg font-semibold text-slate-900">Job overview</h2>
                                <dl className="mt-5 space-y-5">
                                    <div className="flex gap-3">
                                        <BriefcaseBusiness className="mt-0.5 h-5 w-5 shrink-0 text-[#7D1C4A]" />
                                        <div><dt className="text-xs text-slate-500">Experience</dt><dd className="mt-1 font-medium text-slate-800">{job.experienceLevel} years</dd></div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#7D1C4A]" />
                                        <div><dt className="text-xs text-slate-500">Open positions</dt><dd className="mt-1 font-medium text-slate-800">{job.position}</dd></div>
                                    </div>
                                    <div className="flex gap-3">
                                        <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#7D1C4A]" />
                                        <div><dt className="text-xs text-slate-500">Posted</dt><dd className="mt-1 font-medium text-slate-800">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "Recently"}</dd></div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#7D1C4A]" />
                                        <div><dt className="text-xs text-slate-500">Applicants</dt><dd className="mt-1 font-medium text-slate-800">{job.applications?.length ?? 0}</dd></div>
                                    </div>
                                </dl>
                            </aside>
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}

export default JobDescription