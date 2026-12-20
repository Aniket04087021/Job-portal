import { setAllCompanies} from '@/redux/companySlice'
import { COMPANY_API_END_POINT} from '@/utills/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'

const useGetAllCompanies = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const fetchCompanies = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if (!res.data.success) {
                    throw new Error(res.data.message || "Unable to load company profiles.");
                }
                if (res.data.success) {
                    dispatch(setAllCompanies(res.data.companies));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    const message = error.response?.data?.message || error.message || "Unable to load company profiles.";
                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchCompanies();
        return () => controller.abort();
    }, [dispatch])
    return { loading, error };
}

export default useGetAllCompanies