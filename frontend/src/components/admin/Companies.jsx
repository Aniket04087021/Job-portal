import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetAllCompanies from '@/hooks/useGetAllCompanies'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'
import { ArrowRight, Building2, Search } from 'lucide-react'
import AdminPageHeader from './AdminPageHeader'

const Companies = () => {
    const { loading: companiesLoading, error: companiesError } = useGetAllCompanies();
    const [input, setInput] = useState("");
    const [websiteFilter, setWebsiteFilter] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [dispatch, input]);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    title="Your companies"
                    description="Build and maintain the company profiles candidates see on every job listing."
                    icon={Building2}
                    action={
                        <Button onClick={() => navigate("/admin/companies/create")} className="bg-white text-[#68163e] hover:bg-rose-50">
                            <Building2 className="h-4 w-4" /> Add company
                        </Button>
                    }
                />
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                            <h2 className="font-semibold text-slate-900">Company profiles</h2>
                            <p className="text-sm text-slate-500">Search, filter, and update your hiring brands.</p>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_190px_auto] xl:w-[min(100%,680px)]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    className="pl-9"
                                    aria-label="Search company profiles"
                                    placeholder="Name, location, or website"
                                    value={input}
                                    onChange={(event) => setInput(event.target.value)}
                                />
                            </div>
                            <select
                                aria-label="Filter company profiles by website"
                                value={websiteFilter}
                                onChange={event => setWebsiteFilter(event.target.value)}
                                className="h-10 rounded-md border border-input bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <option value="">All profiles</option>
                                <option value="has-website">Website added</option>
                                <option value="no-website">No website</option>
                            </select>
                            {(input || websiteFilter) && (
                                <Button type="button" variant="outline" onClick={() => { setInput(""); setWebsiteFilter(""); }}>
                                    Clear filters
                                </Button>
                            )}
                        </div>
                    </div>
                    <CompaniesTable loading={companiesLoading} error={companiesError} websiteFilter={websiteFilter} />
                </div>
                <Button variant="link" className="mt-4 px-0 text-[#7D1C4A]" onClick={() => navigate("/admin/jobs")}>
                    Go to job listings <ArrowRight className="h-4 w-4" />
                </Button>
            </main>
        </div>
    );
};

export default Companies;
