import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'

const employmentTypes = ["Full Time", "Part Time", "Contract", "Internship", "Hybrid", "Remote"]

const FilterCard = ({
    searchTerm,
    onSearchChange,
    location,
    onLocationChange,
    jobType,
    onJobTypeChange,
    minimumSalary,
    onMinimumSalaryChange,
    onReset,
    resultsCount
}) => (
    <section className="my-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5" aria-label="Search and filter jobs">
        <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-[#7D1C4A]">
                    <SlidersHorizontal className="h-4 w-4" />
                </span>
                <div>
                    <h2 className="font-semibold text-slate-900">Find your match</h2>
                    <p className="text-xs text-slate-500">{resultsCount} roles found</p>
                </div>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={onReset} className="text-slate-500 hover:text-[#7D1C4A]">
                <X className="h-4 w-4" /> Clear
            </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                    type="search"
                    value={searchTerm}
                    onChange={event => onSearchChange(event.target.value)}
                    placeholder="Title, skill, company..."
                    aria-label="Search by title, skill, or company"
                    className="pl-9"
                />
            </div>
            <Input
                type="search"
                value={location}
                onChange={event => onLocationChange(event.target.value)}
                placeholder="City or remote"
                aria-label="Filter by location"
            />
            <select
                value={jobType}
                onChange={event => onJobTypeChange(event.target.value)}
                aria-label="Filter by employment type"
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
                <option value="">All employment types</option>
                {employmentTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            <select
                value={minimumSalary}
                onChange={event => onMinimumSalaryChange(event.target.value)}
                aria-label="Filter by minimum salary"
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-slate-700 outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
                <option value="">Any salary</option>
                <option value="5">5+ LPA</option>
                <option value="10">10+ LPA</option>
                <option value="15">15+ LPA</option>
                <option value="20">20+ LPA</option>
            </select>
        </div>
    </section>
)

export default FilterCard
