import { useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { useSelector } from 'react-redux'
import Pagination from './Pagination'
import usePagination from '@/hooks/usePagination'
import { Search } from 'lucide-react'

const PAGE_SIZE = 10

const AppliedJobTable = ({ loading = false, error = "" }) => {
    const jobState = useSelector(store => store.job || {});
    const allAppliedJobs = Array.isArray(jobState.allAppliedJobs) ? jobState.allAppliedJobs : [];
    const [search, setSearch] = useState("");
    const filteredApplications = allAppliedJobs.filter(application => {
        const searchable = `${application.job?.title || ""} ${application.job?.company?.name || ""} ${application.status || ""}`.toLowerCase();
        return searchable.includes(search.trim().toLowerCase());
    });
    const { page, pageItems, setPage } = usePagination(filteredApplications, PAGE_SIZE, search);

    return (
        <div className="overflow-x-auto">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">{loading ? "Loading applications..." : `${filteredApplications.length} application${filteredApplications.length === 1 ? "" : "s"}`}</p>
                <div className="relative w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        type="search"
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                        placeholder="Search role, company or status"
                        aria-label="Search applied jobs"
                        className="pl-9"
                    />
                </div>
            </div>
            <Table>
                <TableCaption>{error ? "Applications could not be loaded" : "Your recent job applications"}</TableCaption>
                <TableHeader className="bg-slate-50 [&_th]:whitespace-nowrap [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-slate-500">
                    <TableRow>
                        <TableHead>Applied</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading ? (
                        <TableRow>
                            <TableCell colSpan={4} className="h-28 text-center text-slate-500">Loading your applications...</TableCell>
                        </TableRow>
                    ) : error ? (
                        <TableRow>
                            <TableCell colSpan={4} className="h-28 text-center text-rose-700">{error}</TableCell>
                        </TableRow>
                    ) : filteredApplications.length ? pageItems.map(application => (
                        <TableRow key={application._id}>
                            <TableCell>{application.createdAt ? new Date(application.createdAt).toLocaleDateString() : "—"}</TableCell>
                            <TableCell className="font-medium">{application.job?.title || "Job no longer available"}</TableCell>
                            <TableCell>{application.job?.company?.name || "—"}</TableCell>
                            <TableCell className="text-right">
                                <Badge className={`capitalize ${
                                    application.status === "rejected" ? "bg-rose-100 text-rose-700 hover:bg-rose-100" :
                                    application.status === "accepted" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" :
                                    "bg-amber-100 text-amber-700 hover:bg-amber-100"
                                }`}>
                                    {application.status || "pending"}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={4} className="h-28 text-center text-slate-500">
                                {allAppliedJobs.length ? "No applications match your search." : "You have not applied to any jobs yet."}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            {!loading && !error && <Pagination page={page} pageSize={PAGE_SIZE} totalItems={filteredApplications.length} onPageChange={setPage} />}
        </div>
    )
}

export default AppliedJobTable
