import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utills/constant';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { ArrowLeft, Users } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import AdminPageHeader from './AdminPageHeader';

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const { applicants } = useSelector(store => store.application);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const fetchAllApplicants = async () => {
            try {
                setLoading(true);
                setError("");
                dispatch(setAllApplicants(null));
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if (!res.data.success) {
                    throw new Error(res.data.message || "Unable to load applicants.");
                }
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                if (!controller.signal.aborted) {
                    const message = error.response?.data?.message || error.message || "Unable to load applicants.";
                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchAllApplicants();
        return () => controller.abort();
    }, [dispatch, params.id]);

    const applications = applicants?.applications || [];
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    eyebrow="Candidate pipeline"
                    title="Applicants"
                    description={applicants?.title ? `Review candidates for ${applicants.title} and update shortlist decisions.` : "Review candidate details, evaluate applications, and update shortlist decisions."}
                    icon={Users}
                    action={
                        <Button asChild variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                            <Link to="/admin/jobs"><ArrowLeft className="h-4 w-4" /> Back to jobs</Link>
                        </Button>
                    }
                />
                <div className="mb-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-[#7D1C4A]"><Users className="h-5 w-5" /></span>
                    <div>
                        <p className="text-2xl font-bold leading-none text-slate-900">{loading ? "—" : applications.length}</p>
                        <p className="mt-1 text-xs text-slate-500">Total applicants{applicants?.title ? ` · ${applicants.title}` : ""}</p>
                    </div>
                </div>
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    {loading ? (
                        <p className="py-12 text-center text-slate-500" role="status">Loading applicants...</p>
                    ) : error ? (
                        <p className="py-12 text-center text-red-600" role="alert">{error}</p>
                    ) : (
                        <ApplicantsTable />
                    )}
                </section>
            </main>
        </div>
    )
}

export default Applicants