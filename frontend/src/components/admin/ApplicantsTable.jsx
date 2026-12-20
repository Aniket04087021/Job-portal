import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { MoreHorizontal, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { APPLICATION_API_END_POINT } from '@/utills/constant';
import { setAllApplicants } from '@/redux/applicationSlice';
import axios from 'axios';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import Pagination from '../Pagination';
import usePagination from '@/hooks/usePagination';
import { getResumeUrl } from '@/lib/utils';

const shortlistingStatus = ["accepted", "rejected"];
const PAGE_SIZE = 10;

const ApplicantsTable = () => {
    const { applicants } = useSelector(store => store.application);
    const dispatch = useDispatch();
    const [updatingId, setUpdatingId] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const applications = applicants?.applications || [];
    const filteredApplications = applications.filter(application => {
        const candidate = application.applicant || {};
        const searchable = `${candidate.fullname || ""} ${candidate.email || ""} ${application.status || "pending"}`.toLowerCase();
        const matchesSearch = searchable.includes(search.trim().toLowerCase());
        const matchesStatus = !statusFilter || (application.status || "pending") === statusFilter;
        return matchesSearch && matchesStatus;
    });
    const { page, pageItems, setPage } = usePagination(filteredApplications, PAGE_SIZE, `${search}|${statusFilter}`);

    const statusHandler = async (status, applicationId) => {
        try {
            setUpdatingId(applicationId);
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${applicationId}/update`,
                { status },
                { withCredentials: true }
            );
            if (res.data.success) {
                dispatch(setAllApplicants({
                    ...applicants,
                    applications: applications.map(application =>
                        application._id === applicationId ? { ...application, status } : application
                    )
                }));
                toast.success(res.data.message || `Applicant marked ${status}.`);
            } else {
                toast.error(res.data.message || "Unable to update applicant status.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="overflow-x-auto">
            <div className="mb-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_200px_auto]">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        type="search"
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                        placeholder="Name, email, or status"
                        aria-label="Search applicants by name, email or status"
                        className="pl-9"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={event => setStatusFilter(event.target.value)}
                    aria-label="Filter applicants by status"
                    className="h-10 rounded-md border border-input bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                    <option value="">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                </select>
                {(search || statusFilter) && (
                    <Button type="button" variant="outline" onClick={() => { setSearch(""); setStatusFilter(""); }}>
                        Clear filters
                    </Button>
                )}
            </div>
            <Table>
                <TableCaption>{filteredApplications.length} matching applicant{filteredApplications.length === 1 ? "" : "s"}</TableCaption>
                <TableHeader className="bg-slate-50 [&_th]:whitespace-nowrap [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-slate-500">
                    <TableRow>
                        <TableHead>Candidate</TableHead>
                        <TableHead className="hidden md:table-cell">Contact</TableHead>
                        <TableHead>Resume</TableHead>
                        <TableHead className="hidden sm:table-cell">Applied</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredApplications.length ? pageItems.map(application => (
                        <TableRow key={application._id}>
                            <TableCell>
                                <div className="font-medium text-slate-900">{application.applicant?.fullname || "Candidate"}</div>
                                <div className="text-xs text-slate-500 md:hidden">{application.applicant?.email || "No email"}</div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                <div>{application.applicant?.email || "No email"}</div>
                                <div className="text-xs text-slate-500">{application.applicant?.phoneNumber || "No phone"}</div>
                            </TableCell>
                            <TableCell>
                                {application.applicant?.profile?.resume ? (
                                    <a className="font-medium text-[#7D1C4A] hover:underline" href={getResumeUrl(application.applicant.profile.resume)} target="_blank" rel="noopener noreferrer">
                                        {application.applicant.profile.resumeOriginalName || "View resume"}
                                    </a>
                                ) : <span className="text-slate-400">Not provided</span>}
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">
                                {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : "—"}
                            </TableCell>
                            <TableCell>
                                <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                                    application.status === "accepted" ? "bg-emerald-50 text-emerald-700" :
                                    application.status === "rejected" ? "bg-rose-50 text-rose-700" :
                                    "bg-amber-50 text-amber-700"
                                }`}>
                                    {application.status || "pending"}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button type="button" disabled={Boolean(updatingId)} aria-label={`Update status for ${application.applicant?.fullname || "applicant"}`} className="rounded-md p-2 hover:bg-slate-100 disabled:opacity-50">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent align="end" className="w-36 p-2">
                                        {shortlistingStatus.map(status => (
                                            <button
                                                type="button"
                                                key={status}
                                                disabled={application.status === status || updatingId === application._id}
                                                onClick={() => statusHandler(status, application._id)}
                                                className="block w-full rounded px-2 py-2 text-left text-sm capitalize hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                Mark {status}
                                            </button>
                                        ))}
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={6} className="h-32 text-center text-slate-500">
                                {applications.length ? "No applicants match these filters." : "No applications received yet. New candidates will appear here."}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            <Pagination page={page} pageSize={PAGE_SIZE} totalItems={filteredApplications.length} onPageChange={setPage} />
        </div>
    );
};

export default ApplicantsTable;
