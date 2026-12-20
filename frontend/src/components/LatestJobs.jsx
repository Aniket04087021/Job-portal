import { useSelector } from "react-redux";
import LatestjobCards from "./LatestjobCards";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const LatestJobs = ({ loading = false }) => {
  const { allJobs = [] } = useSelector((store) => store.job);
  const latestJobs = allJobs.slice(0, 9);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#7D1C4A]">Hand-picked for you</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Latest opportunities</h2>
          <p className="mt-2 text-slate-600">Explore fresh roles from companies looking for great people.</p>
        </div>
        <Button asChild variant="outline" className="w-fit rounded-full border-rose-200 text-[#7D1C4A] hover:bg-rose-50">
          <Link to="/jobs">Explore all jobs <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-60 animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
            <div className="h-10 w-2/3 rounded-lg bg-slate-100" />
            <div className="mt-6 h-5 w-3/4 rounded bg-slate-100" />
            <div className="mt-3 h-16 rounded bg-slate-100" />
          </div>
        )) : latestJobs.length > 0
          ? latestJobs.map((job) => <LatestjobCards key={job._id} job={job} />)
          : <p className="col-span-full rounded-2xl border border-dashed border-slate-300 py-12 text-center text-slate-500">No jobs are available right now.</p>}
      </div>
    </section>
  );
};

export default LatestJobs;
