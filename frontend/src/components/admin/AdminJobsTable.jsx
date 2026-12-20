import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Button } from '../ui/button'
import { Eye } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import usePagination from '@/hooks/usePagination'
import Pagination from '../Pagination'

const PAGE_SIZE = 10

const AdminJobsTable = ({ jobType = "", loading = false, error = "" }) => {
    const { allAdminJobs = [], searchJobByText = "" } = useSelector(store => store.job);
    const navigate = useNavigate();
    const query = searchJobByText.trim().toLowerCase();
    const filteredJobs = allAdminJobs.filter(job => {
        const matchesQuery = !query ||
            job?.title?.toLowerCase().includes(query) ||
            job?.company?.name?.toLowerCase().includes(query);
        const matchesType = !jobType || job?.jobType?.toLowerCase() === jobType.toLowerCase();
        return matchesQuery && matchesType;
    });
    const { page, pageItems, setPage } = usePagination(filteredJobs, PAGE_SIZE, `${query}|${jobType}`);

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption>{loading ? "Loading your job listings..." : `${filteredJobs.length} matching job${filteredJobs.length === 1 ? "" : "s"}`}</TableCaption>
                <TableHeader className="bg-slate-50 [&_th]:whitespace-nowrap [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-slate-500">
                    <TableRow>
                        <TableHead>Company</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="hidden sm:table-cell">Posted</TableHead>
                        <TableHead>Applicants</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-32 text-center text-slate-500">Loading job listings...</TableCell>
                        </TableRow>
                    ) : error ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-32 text-center text-rose-700">{error}</TableCell>
                        </TableRow>
                    ) : filteredJobs.length ? pageItems.map(job => (
                        <TableRow key={job._id}>
                            <TableCell className="font-medium">{job.company?.name || "Company"}</TableCell>
                            <TableCell>
                                <span className="font-medium text-slate-900">{job.title}</span>
                                <span className="mt-1 block text-xs text-slate-500">{job.location || "Location not set"} · {job.jobType}</span>
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "—"}</TableCell>
                            <TableCell><span className="inline-flex min-w-8 justify-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-[#7D1C4A]">{job.applications?.length || 0}</span></TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm" onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}>
                                    <Eye className="h-4 w-4" /> Applicants
                                </Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} className="h-32 text-center text-slate-500">
                                {allAdminJobs.length ? "No jobs match these filters." : "No jobs posted yet. Post your first opening to start receiving applications."}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            {!loading && !error && <Pagination page={page} pageSize={PAGE_SIZE} totalItems={filteredJobs.length} onPageChange={setPage} />}
        </div>
    );
};

export default AdminJobsTable;
