import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { Edit2 } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import usePagination from '@/hooks/usePagination'
import Pagination from '../Pagination'

const PAGE_SIZE = 10

const CompaniesTable = ({ loading = false, error = "", websiteFilter = "" }) => {
    const { companies = [], searchCompanyByText = "" } = useSelector(store => store.company);
    const navigate = useNavigate();
    const query = searchCompanyByText.trim().toLowerCase();
    const filteredCompanies = companies.filter(company => {
        const searchable = `${company?.name || ""} ${company?.location || ""} ${company?.website || ""}`.toLowerCase();
        const matchesQuery = !query || searchable.includes(query);
        const hasWebsite = Boolean(company?.website?.trim());
        const matchesWebsite = !websiteFilter ||
            (websiteFilter === "has-website" && hasWebsite) ||
            (websiteFilter === "no-website" && !hasWebsite);
        return matchesQuery && matchesWebsite;
    });
    const { page, pageItems, setPage } = usePagination(filteredCompanies, PAGE_SIZE, `${query}|${websiteFilter}`);

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableCaption>{loading ? "Loading your company profiles..." : error ? "Company profiles could not be loaded" : `${filteredCompanies.length} matching profile${filteredCompanies.length === 1 ? "" : "s"}`}</TableCaption>
                <TableHeader className="bg-slate-50 [&_th]:whitespace-nowrap [&_th]:text-xs [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-wide [&_th]:text-slate-500">
                    <TableRow>
                        <TableHead>Company</TableHead>
                        <TableHead className="hidden sm:table-cell">Location</TableHead>
                        <TableHead className="hidden md:table-cell">Website</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading ? (
                        <TableRow>
                            <TableCell colSpan={4} className="h-32 text-center text-slate-500">Loading company profiles...</TableCell>
                        </TableRow>
                    ) : error ? (
                        <TableRow>
                            <TableCell colSpan={4} className="h-32 text-center text-rose-700">{error}</TableCell>
                        </TableRow>
                    ) : filteredCompanies.length ? pageItems.map(company => (
                        <TableRow key={company._id}>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10 rounded-xl">
                                        <AvatarImage src={company.logo || undefined} alt={company.name} className="rounded-xl object-cover" />
                                        <AvatarFallback className="rounded-xl bg-gradient-to-br from-rose-50 to-violet-50 font-semibold text-[#7D1C4A]">{company.name?.charAt(0)?.toUpperCase() || "C"}</AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <span className="block truncate font-medium text-slate-900">{company.name}</span>
                                        <span className="block truncate text-xs text-slate-500">{company.location || "Location not set"}</span>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">{company.location || "Not set"}</TableCell>
                            <TableCell className="hidden md:table-cell">
                                {company.website ? <a className="text-[#7D1C4A] hover:underline" href={company.website} target="_blank" rel="noreferrer">{company.website}</a> : "Not set"}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm" onClick={() => navigate(`/admin/companies/${company._id}`)}>
                                    <Edit2 className="h-4 w-4" /> Edit
                                </Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={4} className="h-32 text-center text-slate-500">
                                {companies.length ? "No profiles match these filters." : "You have not added a company yet."}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            {!loading && !error && <Pagination page={page} pageSize={PAGE_SIZE} totalItems={filteredCompanies.length} onPageChange={setPage} />}
        </div>
    );
};

export default CompaniesTable;
