import { setAllAdminJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utills/constant'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const fetchAllAdminJobs = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if (!res.data.success) {
                    throw new Error(res.data.message || "Unable to load your job listings.");
                }
                if (res.data.success) {
                    dispatch(setAllAdminJobs(res.data.jobs));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    const message = error.response?.data?.message || error.message || "Unable to load your job listings.";
                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchAllAdminJobs();
        return () => controller.abort();
    }, [dispatch])

    return { loading, error };
}

export default useGetAllAdminJobs
