import { useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Search } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useNavigate } from 'react-router-dom'

const popularSearches = ["Frontend Developer", "Product Designer", "Data Analyst", "Remote"]

const HeroSection = ({ loading = false }) => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { allJobs = [] } = useSelector(store => store.job);

    const searchJobHandler = (event) => {
        event.preventDefault();
        dispatch(setSearchedQuery(query.trim()));
        navigate("/browse");
    };

    const popularSearchHandler = (search) => {
        setQuery(search);
        dispatch(setSearchedQuery(search));
        navigate("/browse");
    };

    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-rose-50 via-white to-violet-50">
            <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
            <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:py-28">
                <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white/80 px-4 py-2 text-sm font-medium text-[#7D1C4A] shadow-sm">
                    <BriefcaseBusiness className="h-4 w-4" />
                    A better way to find your next opportunity
                </div>
                <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                    Find work that moves{" "}
                    <span className="bg-gradient-to-r from-[#7D1C4A] to-[#B2557C] bg-clip-text text-transparent">you forward.</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    Explore thoughtful opportunities from teams building what&apos;s next. Find a role that fits your skills and ambitions.
                </p>

                <form onSubmit={searchJobHandler} className="mx-auto mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-rose-900/5 sm:flex-row sm:items-center sm:rounded-full">
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                        <Search className="h-5 w-5 shrink-0 text-slate-400" />
                        <Input
                            type="search"
                            value={query}
                            onChange={event => setQuery(event.target.value)}
                            placeholder="Job title, skill, or company"
                            aria-label="Search jobs"
                            className="h-12 border-0 px-0 shadow-none focus-visible:ring-0"
                        />
                    </div>
                    <Button type="submit" className="h-12 rounded-xl bg-[#7D1C4A] px-6 hover:bg-[#65163c] sm:rounded-full">
                        Search jobs <ArrowRight className="h-4 w-4" />
                    </Button>
                </form>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
                    <span className="mr-1 text-slate-500">Popular:</span>
                    {popularSearches.map(search => (
                        <button
                            key={search}
                            type="button"
                            onClick={() => popularSearchHandler(search)}
                            className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-[#7D1C4A]"
                        >
                            {search}
                        </button>
                    ))}
                </div>

                <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 divide-x divide-slate-200 rounded-2xl border border-white bg-white/65 p-4 shadow-sm backdrop-blur sm:grid-cols-3">
                    <div className="px-3 py-2">
                        <p className="text-2xl font-bold text-slate-900">{loading ? "—" : `${allJobs.length}+`}</p>
                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">Open opportunities</p>
                    </div>
                    <div className="px-3 py-2">
                        <p className="text-2xl font-bold text-slate-900">Free</p>
                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">To explore and apply</p>
                    </div>
                    <div className="col-span-2 border-t border-slate-200 px-3 py-2 sm:col-span-1 sm:border-l-0 sm:border-t-0">
                        <p className="text-2xl font-bold text-slate-900">Your next</p>
                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">Opportunity starts here</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
