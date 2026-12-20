import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ChevronRight, LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";
import { USER_API_END_POINT } from "@/utills/constant";
import { getInitials } from "@/lib/utils";

const Navbar = () => {
    const {user} = useSelector(store=>store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
        if (res.data.success) {
          dispatch(setUser(null));
          navigate("/login");
          toast.success(res.data.message);
        }
      } catch (error) {
        toast.error(error.response?.data?.message || error.message);
      }
    };

  return (
    <div className="bg-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-3 sm:px-6">
        <Link to="/" className="shrink-0">
          <h1 className="whitespace-nowrap text-lg font-bold sm:text-2xl">
            ANII <span className="text-[#D17D98]">NAUKRI</span>
          </h1>
        </Link>
        <div className="flex min-w-0 items-center gap-2 sm:gap-8">
          <ul className="hidden items-center gap-5 font-medium lg:flex">
            {user?.role === "recruiter" ? (
              <>
                <li><Link to="/admin/companies">Companies</Link></li>
                <li><Link to="/admin/jobs">Manage jobs</Link></li>
                <li><Link to="/admin/jobs/create">Post a job</Link></li>
              </>
            ) : (
              <>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/jobs'>Jobs</Link></li>
                <li><Link to='/browse'>Browse</Link></li>
              </>
            )}
          </ul>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {!user ? (
              <>
                <Button asChild size="sm" variant="outline"><Link to='/login'>Login</Link></Button>
                <Button asChild size="sm"><Link to='/signup'>Signup</Link></Button>
              </>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="h-10 max-w-40 gap-2 px-2">
                    <Avatar className="h-9 w-9 ring-2 ring-rose-100">
                      <AvatarImage
                        src={user.profile?.profilePhoto || undefined}
                        alt={user.fullname}
                      />
                      <AvatarFallback className="bg-gradient-to-br from-[#7D1C4A] to-[#D17D98] text-xs font-semibold text-white">{getInitials(user.fullname)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden truncate sm:inline">{user.fullname || "Account"}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border-slate-200 p-0 shadow-xl">
                  <div className="bg-gradient-to-br from-[#7D1C4A] via-[#8f315f] to-[#D17D98] px-5 pb-5 pt-6 text-white">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-14 w-14 shrink-0 ring-2 ring-white/70">
                        <AvatarImage
                          src={user.profile?.profilePhoto || undefined}
                          alt={user.fullname}
                        />
                        <AvatarFallback className="bg-white/20 text-lg font-semibold text-white">{getInitials(user.fullname)}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-semibold">{user.fullname || "Your account"}</h4>
                        <p className="mt-0.5 truncate text-sm text-white/80">{user.email}</p>
                        <span className="mt-2 inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-xs capitalize text-white">{user.role}</span>
                      </div>
                    </div>
                  </div>

                  {user.role === "recruiter" && (
                    <div className="grid gap-1 border-b border-slate-100 px-3 py-3 lg:hidden">
                      <Button asChild variant="ghost" className="justify-start"><Link to="/admin/companies">Manage companies</Link></Button>
                      <Button asChild variant="ghost" className="justify-start"><Link to="/admin/jobs">Manage jobs</Link></Button>
                      <Button asChild variant="ghost" className="justify-start"><Link to="/admin/jobs/create">Post a job</Link></Button>
                    </div>
                  )}
                  <div className="space-y-1 p-3">
                    <Button asChild variant="ghost" className="h-auto min-h-14 w-full justify-start gap-3 rounded-xl px-3 py-2 text-left text-slate-700 hover:bg-rose-50 hover:text-[#7D1C4A]">
                      <Link to='/profile' className="flex w-full items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-[#7D1C4A]">
                          <User2 className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">View profile</span>
                          <span className="mt-0.5 block text-xs font-normal text-slate-500">Personal details and activity</span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      </Link>
                    </Button>
                    <Button variant="ghost" onClick={logoutHandler} className="h-11 w-full justify-start gap-3 rounded-xl px-3 text-slate-600 hover:bg-rose-50 hover:text-rose-700">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50">
                        <LogOut className="h-4 w-4" />
                      </span>
                      Sign out
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
