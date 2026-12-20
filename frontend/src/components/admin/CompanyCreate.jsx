import { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utills/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'
import { Building2, Loader2 } from 'lucide-react'
import AdminPageHeader from './AdminPageHeader'

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const registerNewCompany = async (event) => {
        event.preventDefault();
        if (!companyName.trim()) {
            toast.error("Enter a company name.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${COMPANY_API_END_POINT}/register`, { companyName: companyName.trim() }, {
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            });
            if(res?.data?.success){
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message || "Company profile created.");
                const companyId = res?.data?.company?._id;
                navigate(`/admin/companies/${companyId}`);
            } else {
                toast.error(res?.data?.message || "Unable to create the company profile.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    eyebrow="Company setup"
                    title="Create a company profile"
                    description="Set up the company candidates will see when they explore your job listings."
                    icon={Building2}
                />
                <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-[#7D1C4A]"><Building2 className="h-6 w-6" /></span>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">Start with your company name</h2>
                            <p className="mt-1 text-sm leading-6 text-slate-500">You can add your website, location, logo, and description after creating the profile.</p>
                        </div>
                    </div>
                    <form onSubmit={registerNewCompany} className="mt-7">
                        <Label htmlFor="companyName">Company name</Label>
                        <Input
                            id="companyName"
                            type="text"
                            className="mt-1.5"
                            placeholder="e.g. Northstar Labs"
                            value={companyName}
                            onChange={event => setCompanyName(event.target.value)}
                            maxLength={100}
                            required
                        />
                        <p className="mt-1 text-xs text-slate-400">{companyName.length}/100 characters</p>
                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")}>Cancel</Button>
                            <Button type="submit" disabled={loading} className="bg-[#7D1C4A] hover:bg-[#64163b]">
                                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                                {loading ? "Creating profile..." : "Create company"}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default CompanyCreate