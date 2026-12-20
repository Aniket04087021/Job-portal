import { useEffect, useMemo, useState } from 'react'
import { ArrowDownUp, BriefcaseBusiness, Search } from 'lucide-react'
import { useSelector } from 'react-redux'
import FilterCard from './FilterCard'
import Job from './Job'
import Pagination from './Pagination'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import usePagination from '@/hooks/usePagination'

const PAGE_SIZE = 9

const JobListings = ({ heading = "Explore jobs", description = "Search roles and narrow the results to find the right opportunity." }) => {
    const jobsLoading = useGetAllJobs();
    const { allJobs = [], searchedQuery = "" } = useSelector(store => store.job)
    const [searchTerm, setSearchTerm] = useState(searchedQuery)
    const [location, setLocation] = useState("")
    const [jobType, setJobType] = useState("")
    const [minimumSalary, setMinimumSalary] = useState("")
    const [sortBy, setSortBy] = useState("newest")

    useEffect(() => {
        setSearchTerm(searchedQuery)
    }, [searchedQuery])

    const filteredJobs = useMemo(() => {
        const query = searchTerm.trim().toLowerCase()
        const locationQuery = location.trim().toLowerCase()

        const matches = allJobs.filter(job => {
            const searchable = [
                job.title,
                job.description,
                job.company?.name,
                job.location,
                job.jobType,
                ...(job.requirements || [])
            ].filter(Boolean).join(" ").toLowerCase()
            const matchesQuery = !query || searchable.includes(query)
            const matchesLocation = !locationQuery || job.location?.toLowerCase().includes(locationQuery)
            const matchesType = !jobType || job.jobType?.toLowerCase() === jobType.toLowerCase()
            const matchesSalary = !minimumSalary || Number(job.salary) >= Number(minimumSalary)

            return matchesQuery && matchesLocation && matchesType && matchesSalary
        })

        return matches.sort((first, second) => {
            if (sortBy === "salary-high") return Number(second.salary) - Number(first.salary)
            if (sortBy === "salary-low") return Number(first.salary) - Number(second.salary)
            if (sortBy === "title") return first.title.localeCompare(second.title)
            return new Date(second.createdAt || 0) - new Date(first.createdAt || 0)
        })
    }, [allJobs, jobType, location, minimumSalary, searchTerm, sortBy])

    const resetKey = `${searchTerm}|${location}|${jobType}|${minimumSalary}|${sortBy}`
    const { page, pageCount, pageItems, startIndex, setPage } = usePagination(filteredJobs, PAGE_SIZE, resetKey)

    return (
        <div className="min-h-screen bg-slate-50">
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
                <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#351629] via-[#68163e] to-[#9b4168] px-6 py-8 text-white shadow-lg shadow-rose-950/10 sm:px-9 sm:py-10">
                    <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl" />
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-100">
                                <BriefcaseBusiness className="h-3.5 w-3.5" /> Career opportunities
                            </div>
                            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h1>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{description}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                <BriefcaseBusiness className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-xl font-bold">{jobsLoading ? "—" : allJobs.length}</p>
                                <p className="text-xs text-white/70">open roles</p>
                            </div>
                        </div>
                    </div>
                </section>

                <FilterCard
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    location={location}
                    onLocationChange={setLocation}
                    jobType={jobType}
                    onJobTypeChange={setJobType}
                    minimumSalary={minimumSalary}
                    onMinimumSalaryChange={setMinimumSalary}
                    onReset={() => {
                        setSearchTerm("")
                        setLocation("")
                        setJobType("")
                        setMinimumSalary("")
                        setSortBy("newest")
                    }}
                    resultsCount={filteredJobs.length}
                />

                {jobsLoading ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading jobs">
                        {Array.from({ length: 6 }, (_, index) => (
                            <div key={index} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
                                <div className="h-10 w-2/3 rounded-lg bg-slate-100" />
                                <div className="mt-6 h-5 w-3/4 rounded bg-slate-100" />
                                <div className="mt-3 h-16 rounded bg-slate-100" />
                                <div className="mt-5 h-8 w-1/2 rounded-full bg-slate-100" />
                            </div>
                        ))}
                    </div>
                ) : filteredJobs.length ? (
                    <>
                        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="font-semibold text-slate-900">Available positions</h2>
                                <p className="text-sm text-slate-500">
                                    Showing {startIndex + 1}-{Math.min(startIndex + PAGE_SIZE, filteredJobs.length)} of {filteredJobs.length} jobs
                                    {pageCount > 1 && ` · Page ${page} of ${pageCount}`}
                                </p>
                            </div>
                            <label className="flex items-center gap-2 text-sm text-slate-500">
                                <ArrowDownUp className="h-4 w-4" />
                                <span className="sr-only">Sort jobs</span>
                                <select
                                    value={sortBy}
                                    onChange={event => setSortBy(event.target.value)}
                                    className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-[#7D1C4A]"
                                >
                                    <option value="newest">Most recent</option>
                                    <option value="salary-high">Salary: high to low</option>
                                    <option value="salary-low">Salary: low to high</option>
                                    <option value="title">Job title: A to Z</option>
                                </select>
                            </label>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {pageItems.map(job => <Job key={job._id} job={job} />)}
                        </div>
                        <Pagination page={page} pageSize={PAGE_SIZE} totalItems={filteredJobs.length} onPageChange={setPage} />
                    </>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-[#7D1C4A]">
                            <Search className="h-5 w-5" />
                        </span>
                        <h2 className="mt-4 text-lg font-semibold text-slate-900">No matching jobs found</h2>
                        <p className="mt-2 text-sm text-slate-500">Try another title or clear a filter to see more opportunities.</p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm("")
                                setLocation("")
                                setJobType("")
                                setMinimumSalary("")
                                setSortBy("newest")
                            }}
                            className="mt-4 text-sm font-semibold text-[#7D1C4A] hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </main>
        </div>
    )
}

export default JobListings
