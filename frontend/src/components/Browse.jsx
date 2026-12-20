import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import Navbar from './shared/Navbar'
import JobListings from './JobListings'
import { setSearchedQuery } from '@/redux/jobSlice'

const Browse = () => {
    const dispatch = useDispatch();

    useEffect(() => () => {
        dispatch(setSearchedQuery(""));
    }, [dispatch]);

    return (
        <>
            <Navbar />
            <JobListings heading="Search results" description="Explore roles that match your search. Refine the results with filters below." />
        </>
    )
}

export default Browse
