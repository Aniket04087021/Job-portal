import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2, Save, UserRound } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '../utills/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false)
    const { user } = useSelector(store => store.auth)
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        bio: "",
        skills: ""
    })
    const dispatch = useDispatch()

    useEffect(() => {
        if (open) {
            setInput({
                fullname: user?.fullname || "",
                email: user?.email || "",
                phoneNumber: user?.phoneNumber || "",
                bio: user?.profile?.bio || "",
                skills: user?.profile?.skills?.join(", ") || ""
            })
        }
    }, [open, user])

    const changeEventHandler = event => {
        setInput(current => ({ ...current, [event.target.name]: event.target.value }))
    }

    const submitHandler = async event => {
        event.preventDefault()
        if (!input.fullname.trim()) {
            toast.error("Enter your full name.")
            return
        }

        try {
            setLoading(true)
            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, {
                ...input,
                fullname: input.fullname.trim(),
                email: input.email.trim()
            }, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true
            })
            if (res.data.success) {
                dispatch(setUser(res.data.user))
                toast.success(res.data.message || "Profile updated successfully.")
                setOpen(false)
            } else {
                toast.error(res.data.message || "Unable to update your profile.")
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Unable to update your profile.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-slate-200 p-0 sm:max-w-2xl">
                <DialogHeader className="border-b border-rose-100 bg-gradient-to-r from-rose-50 to-white px-6 py-6 pr-14 text-left sm:px-8">
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#7D1C4A] shadow-sm">
                        <UserRound className="h-5 w-5" />
                    </span>
                    <DialogTitle className="text-xl font-bold text-slate-900">Edit your profile</DialogTitle>
                    <DialogDescription className="leading-6 text-slate-500">Keep your contact details and professional information up to date.</DialogDescription>
                </DialogHeader>

                <form onSubmit={submitHandler} className="px-6 pb-6 sm:px-8 sm:pb-8">
                    <div className="grid gap-5 pt-6 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="profile-name">Full name</Label>
                            <Input id="profile-name" name="fullname" type="text" autoComplete="name" required maxLength={100} value={input.fullname} onChange={changeEventHandler} className="mt-1.5" />
                        </div>
                        <div>
                            <Label htmlFor="profile-email">Email address</Label>
                            <Input id="profile-email" name="email" type="email" autoComplete="email" required value={input.email} onChange={changeEventHandler} className="mt-1.5" />
                        </div>
                        <div>
                            <Label htmlFor="profile-phone">Phone number</Label>
                            <Input id="profile-phone" name="phoneNumber" type="tel" autoComplete="tel" value={input.phoneNumber} onChange={changeEventHandler} className="mt-1.5" />
                        </div>
                        <div>
                            <Label htmlFor="profile-skills">Skills</Label>
                            <Input id="profile-skills" name="skills" value={input.skills} onChange={changeEventHandler} placeholder="React, UI design, communication" className="mt-1.5" />
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="profile-bio">Professional bio</Label>
                            <textarea
                                id="profile-bio"
                                name="bio"
                                rows={4}
                                maxLength={1000}
                                value={input.bio}
                                onChange={changeEventHandler}
                                placeholder="Tell employers a little about your experience and goals."
                                className="mt-1.5 w-full resize-y rounded-xl border border-input bg-white px-3 py-2.5 text-sm leading-6 shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-[#7D1C4A]"
                            />
                            <p className="mt-1 text-right text-xs text-slate-400">{input.bio.length}/1000</p>
                        </div>
                    </div>

                    <DialogFooter className="mt-2 gap-2 sm:gap-2">
                        <Button type="button" variant="outline" disabled={loading} onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="submit" disabled={loading} className="bg-[#7D1C4A] hover:bg-[#64163b]">
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            {loading ? "Saving..." : "Save changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateProfileDialog
