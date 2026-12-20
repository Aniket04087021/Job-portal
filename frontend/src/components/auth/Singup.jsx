import { useState } from 'react'
import { BriefcaseBusiness, CheckCircle2, GraduationCap, Loader2, LockKeyhole, Mail, Phone, UserRound, UsersRound } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utills/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: ""
    })
    const { loading } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const passwordRules = [
        ["8+ characters", input.password.length >= 8],
        ["Uppercase letter", /[A-Z]/.test(input.password)],
        ["Lowercase letter", /[a-z]/.test(input.password)],
        ["Number", /\d/.test(input.password)],
        ["Special character", /[^A-Za-z0-9\s]/.test(input.password)]
    ]
    const isPasswordStrong = passwordRules.every(([, passes]) => passes)

    const changeEventHandler = event => {
        const { name, value } = event.target
        setInput(current => ({
            ...current,
            [name]: name === "phoneNumber" ? value.replace(/\D/g, "").slice(0, 10) : value
        }))
    }

    const submitHandler = async event => {
        event.preventDefault()
        const fullname = input.fullname.trim()
        const email = input.email.trim()
        const phoneNumber = input.phoneNumber.trim()

        if (fullname.length < 2) {
            toast.error("Enter your full name.")
            return
        }
        if (!email) {
            toast.error("Enter your email address.")
            return
        }
        if (!/^\d{10}$/.test(phoneNumber)) {
            toast.error("Enter a valid 10-digit phone number.")
            return
        }
        if (!isPasswordStrong) {
            toast.error("Use 8+ characters with uppercase and lowercase letters, a number, and a symbol.")
            return
        }
        if (!["student", "recruiter"].includes(input.role)) {
            toast.error("Choose whether you are joining as a candidate or recruiter.")
            return
        }

        try {
            dispatch(setLoading(true))
            const res = await axios.post(`${USER_API_END_POINT}/register`, {
                ...input,
                fullname,
                email,
                phoneNumber
            }, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            })
            if (res.data.success) {
                navigate("/login")
                toast.success(res.data.message || "Your account has been created.")
            } else {
                toast.error(res.data.message || "Unable to create your account.")
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Unable to create your account.")
        } finally {
            dispatch(setLoading(false))
        }
    }

    return (
        <form onSubmit={submitHandler} className="mx-auto flex h-full w-full max-w-md flex-col justify-center">
            <div className="mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7D1C4A]">
                    <BriefcaseBusiness className="h-3.5 w-3.5" /> Start your journey
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">Join a community built around your next opportunity.</p>
            </div>

            <div className="space-y-3">
                <div>
                    <Label htmlFor="signup-fullname" className="text-sm font-medium text-slate-700">Full name</Label>
                    <div className="relative mt-1">
                        <UserRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="signup-fullname"
                            type="text"
                            name="fullname"
                            autoComplete="name"
                            required
                            minLength={2}
                            maxLength={100}
                            value={input.fullname}
                            onChange={changeEventHandler}
                            placeholder="Your full name"
                            className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                </div>
                <div>
                    <Label htmlFor="signup-email" className="text-sm font-medium text-slate-700">Email address</Label>
                    <div className="relative mt-1">
                        <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="signup-email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            required
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder="you@example.com"
                            className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                </div>
                <div>
                    <Label htmlFor="signup-phone" className="text-sm font-medium text-slate-700">Phone number</Label>
                    <div className="relative mt-1">
                        <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="signup-phone"
                            type="tel"
                            name="phoneNumber"
                            autoComplete="tel"
                            required
                            inputMode="numeric"
                            pattern="[0-9]{10}"
                            minLength={10}
                            maxLength={10}
                            value={input.phoneNumber}
                            onChange={changeEventHandler}
                            placeholder="10-digit mobile number"
                            className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                </div>
                <div>
                    <Label htmlFor="signup-password" className="text-sm font-medium text-slate-700">Password</Label>
                    <div className="relative mt-1">
                        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            id="signup-password"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            required
                            minLength={8}
                            aria-describedby="signup-password-requirements"
                            aria-invalid={input.password.length > 0 && !isPasswordStrong}
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder="Create a password"
                            className="h-11 rounded-xl border-slate-200 bg-slate-50 pl-10 focus-visible:bg-white focus-visible:ring-[#7D1C4A]"
                        />
                    </div>
                    <div id="signup-password-requirements" className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1">
                        {passwordRules.map(([rule, passes]) => (
                            <span key={rule} className={`flex items-center gap-1 text-[11px] ${passes ? "text-emerald-700" : "text-slate-400"}`}>
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                {rule}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <fieldset className="mt-4">
                <legend className="text-sm font-medium text-slate-700">Choose your account type</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                    <label className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-sm transition ${input.role === "student" ? "border-[#7D1C4A] bg-rose-50 text-[#7D1C4A]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                        <input type="radio" name="role" value="student" required checked={input.role === "student"} onChange={changeEventHandler} className="h-4 w-4 accent-[#7D1C4A]" />
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        <span className="font-medium">Candidate</span>
                    </label>
                    <label className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-sm transition ${input.role === "recruiter" ? "border-[#7D1C4A] bg-rose-50 text-[#7D1C4A]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                        <input type="radio" name="role" value="recruiter" required checked={input.role === "recruiter"} onChange={changeEventHandler} className="h-4 w-4 accent-[#7D1C4A]" />
                        <UsersRound className="h-4 w-4 shrink-0" />
                        <span className="font-medium">Recruiter</span>
                    </label>
                </div>
            </fieldset>

            <Button type="submit" disabled={loading} className="mt-5 h-12 w-full rounded-xl bg-gradient-to-r from-[#7D1C4A] to-[#a34770] text-sm font-semibold shadow-md shadow-rose-950/10 transition hover:brightness-110">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</> : <>Create account <BriefcaseBusiness className="ml-2 h-4 w-4" /></>}
            </Button>

        </form>
    )
}

export default Signup
