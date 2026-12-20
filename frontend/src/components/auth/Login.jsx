import { useState } from 'react'
import { BriefcaseBusiness, GraduationCap, Loader2, LockKeyhole, Mail, UsersRound } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utills/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    })
    const { loading } = useSelector(store => store.auth)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const changeEventHandler = event => {
        setInput(current => ({ ...current, [event.target.name]: event.target.value }))
    }

    const submitHandler = async event => {
        event.preventDefault()
        const email = input.email.trim()
        if (!email) {
            toast.error("Enter your email address.")
            return
        }
        if (!["student", "recruiter"].includes(input.role)) {
            toast.error("Choose whether you are signing in as a candidate or recruiter.")
            return
        }

        try {
            dispatch(setLoading(true))
            const res = await axios.post(`${USER_API_END_POINT}/login`, { ...input, email }, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            })
            if (res.data.success) {
                dispatch(setUser(res.data.user))
                navigate("/")
                toast.success(res.data.message || "You are signed in.")
            } else {
                toast.error(res.data.message || "Unable to sign in.")
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Unable to sign in.")
        } finally {
            dispatch(setLoading(false))
        }
    }

    return (
        <form onSubmit={submitHandler} className="mx-auto flex h-full w-full max-w-md flex-col justify-center">
            <div className="mb-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7D1C4A]">
                    <BriefcaseBusiness className="h-3.5 w-3.5" /> Welcome back
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Sign in to your account</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Pick up where you left off and move your career forward.</p>
            </div>

            <div className="space-y-4">
                <div>
                    <Label htmlFor="login-email" className="text-sm font-medium text-slate-700">Email address</Label>
                    <div className="relative mt-1.5">
                        <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="login-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            required
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder="you@example.com"
                            className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                </div>

                <div>
                    <Label htmlFor="login-password" className="text-sm font-medium text-slate-700">Password</Label>
                    <div className="relative mt-1.5">
                        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="login-password"
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            required
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder="Enter your password"
                            className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                </div>
            </div>

            <fieldset className="mt-5">
                <legend className="text-sm font-medium text-slate-700">I am signing in as</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                    <label className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-sm transition ${input.role === "student" ? "border-[#7D1C4A] bg-rose-50 text-[#7D1C4A]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                        <input type="radio" name="role" value="student" required checked={input.role === "student"} onChange={changeEventHandler} className="h-4 w-4 accent-[#7D1C4A]" />
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        <span className="font-medium">Candidate</span>
                    </label>
                    <label className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-sm transition ${input.role === "recruiter" ? "border-[#7D1C4A] bg-rose-50 text-[#7D1C4A]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                        <input type="radio" name="role" value="recruiter" required checked={input.role === "recruiter"} onChange={changeEventHandler} className="h-4 w-4 accent-[#7D1C4A]" />
                        <UsersRound className="h-4 w-4 shrink-0" />
                        <span className="font-medium">Recruiter</span>
                    </label>
                </div>
            </fieldset>

            <Button type="submit" disabled={loading} className="mt-6 h-12 w-full rounded-xl bg-gradient-to-r from-[#7D1C4A] to-[#a34770] text-sm font-semibold shadow-md shadow-rose-950/10 transition hover:brightness-110">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...</> : <>Sign in <BriefcaseBusiness className="ml-2 h-4 w-4" /></>}
            </Button>

        </form>
    )
}

export default Login
