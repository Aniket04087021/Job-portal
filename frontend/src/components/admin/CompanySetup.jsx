import { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { Building2, Loader2, Save } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utills/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'
import useGetCompanyById from '@/hooks/useGetCompanyById'
import AdminPageHeader from './AdminPageHeader'

const CompanySetup = () => {
    const params = useParams();
    const { loading: companyLoading, error: companyError } = useGetCompanyById(params.id);
    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
    });
    const {singleCompany} = useSelector(store=>store.company);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, {
                name: input.name,
                description: input.description,
                website: input.website,
                location: input.location,
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message || "Company profile updated.");
                navigate("/admin/companies");
            } else {
                toast.error(res.data.message || "Unable to update the company profile.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (singleCompany?._id !== params.id) {
            setInput({
                name: "",
                description: "",
                website: "",
                location: "",
            });
            return;
        }

        setInput({
            name: singleCompany.name || "",
            description: singleCompany.description || "",
            website: singleCompany.website || "",
            location: singleCompany.location || "",
        })
    },[params.id, singleCompany]);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <AdminPageHeader
                    eyebrow="Company profile"
                    title="Edit your company"
                    description="Keep your company information complete and up to date for candidates."
                    icon={Building2}
                    action={<Button type="button" variant="outline" onClick={() => navigate("/admin/companies")} className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">Back to companies</Button>}
                />
                <form onSubmit={submitHandler} className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                    {companyLoading ? (
                        <div className="py-12 text-center text-sm text-slate-500" role="status">Loading company profile...</div>
                    ) : companyError ? (
                        <div className="py-8 text-center" role="alert">
                            <p className="font-medium text-rose-700">Could not load this company profile.</p>
                            <p className="mt-2 text-sm text-slate-600">{companyError}</p>
                            <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")} className="mt-5">Back to companies</Button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-6">
                                <h2 className="font-semibold text-slate-900">Company information</h2>
                                <p className="mt-1 text-sm text-slate-500">These details appear on your public job listings.</p>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="name">Company name</Label>
                                    <Input id="name" type="text" name="name" required maxLength={100} disabled={loading} value={input.name} onChange={changeEventHandler} className="mt-1.5" />
                                </div>
                                <div>
                                    <Label htmlFor="location">Location</Label>
                                    <Input id="location" type="text" name="location" disabled={loading} placeholder="City, country or remote" value={input.location} onChange={changeEventHandler} className="mt-1.5" />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="description">Description</Label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        rows={5}
                                        maxLength={1000}
                                        disabled={loading}
                                        placeholder="What does your company do?"
                                        value={input.description}
                                        onChange={changeEventHandler}
                                        className="mt-1.5 w-full resize-y rounded-md border border-input px-3 py-2.5 text-sm leading-6 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="website">Website</Label>
                                    <Input id="website" type="text" name="website" disabled={loading} placeholder="https://example.com" value={input.website} onChange={changeEventHandler} className="mt-1.5" />
                                </div>
                            </div>
                            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")}>Cancel</Button>
                                <Button type="submit" disabled={loading} className="bg-[#7D1C4A] hover:bg-[#64163b]">
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                    {loading ? "Saving..." : "Save changes"}
                                </Button>
                            </div>
                        </>
                    )}
                </form>
            </main>
        </div>
    )
}

export default CompanySetup