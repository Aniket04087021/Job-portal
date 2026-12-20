import Navbar from './shared/Navbar'
import JobListings from './JobListings'

const Jobs = () => (
    <>
        <Navbar />
        <JobListings heading="All job openings" description="Browse open roles, search by skill or company, and filter by location or employment type." />
    </>
)

export default Jobs
