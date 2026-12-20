import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utills/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        const fetchAllJobs = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if(res.data.success){
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    toast.error(error.response?.data?.message || error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchAllJobs();
        return () => controller.abort();
    }, [dispatch])

    return loading;
}

export default useGetAllJobs