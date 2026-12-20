import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "../utills/constant";
import axios from "axios"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { toast } from "sonner"

const useGetAppliedJobs = (enabled = true) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(enabled);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!enabled) {
            setLoading(false);
            return undefined;
        }

        const controller = new AbortController();
        const fetchAppliedJobs = async () => {
            try {
                setLoading(true);
                setError("");
                dispatch(setAllAppliedJobs([]));
                const res = await axios.get(`${APPLICATION_API_END_POINT}/get`, {
                    withCredentials: true,
                    signal: controller.signal
                });
                if (!res.data.success) {
                    throw new Error(res.data.message || "Unable to load your applications.");
                }
                if (res.data.success) {
                    dispatch(setAllAppliedJobs(res.data.application));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    const message = error.response?.data?.message || error.message || "Unable to load your applications.";
                    setError(message);
                    toast.error(message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchAppliedJobs();
        return () => controller.abort();
    }, [dispatch, enabled])

    return { loading, error };
};
export default useGetAppliedJobs;