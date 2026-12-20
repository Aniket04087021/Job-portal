import { ArrowLeft, ArrowRight, BriefcaseBusiness, Sparkles } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const AuthLayout = () => {
    const { pathname } = useLocation()
    const isSignup = pathname === "/signup"

    return (
        <div className="min-h-[calc(100vh-4rem)] overflow-hidden bg-[#faf7f8]">
            <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Anii Naukri home">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7D1C4A] to-[#D17D98] text-white shadow-sm">
                        <BriefcaseBusiness className="h-4 w-4" />
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-slate-900">
                        ANII <span className="text-[#A03B68]">NAUKRI</span>
                    </span>
                </Link>
                <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-[#7D1C4A]">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Back to home</span>
                    <span className="sm:hidden">Home</span>
                </Link>
            </header>

            <main className="relative mx-auto flex max-w-7xl items-center justify-center px-4 pb-8 pt-3 sm:px-6 sm:pb-10">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-100/70 blur-3xl" />

                <div className="relative z-10 w-full max-w-5xl">
                    <div className="relative w-full overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_30px_90px_-40px_rgba(70,24,49,0.35)] md:min-h-[660px]">
                        <div className={`relative z-10 w-full p-6 transition-transform duration-700 ease-out motion-reduce:transition-none sm:p-9 md:absolute md:inset-y-0 md:left-0 md:w-1/2 md:overflow-y-auto md:p-10 lg:p-12 ${isSignup ? "md:translate-x-full" : "md:translate-x-0"}`}>
                            <div key={pathname} className="animate-in fade-in slide-in-from-bottom-2 duration-500 md:flex md:h-full md:items-center">
                                <Outlet />
                            </div>
                        </div>

                        <div className={`absolute inset-y-0 left-0 z-20 hidden w-1/2 transition-transform duration-700 ease-out motion-reduce:transition-none md:block ${isSignup ? "translate-x-0" : "translate-x-full"}`}>
                            <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#351629] via-[#68163e] to-[#a34770] p-10 text-white lg:p-12">
                                <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border-[48px] border-white/[0.06]" />
                                <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-rose-300/15 blur-2xl" />
                                <div className="relative">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-rose-100">
                                        <Sparkles className="h-3.5 w-3.5" /> Your career, in motion
                                    </span>
                                </div>

                                <div key={isSignup ? "signup-panel" : "login-panel"} className="relative my-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                    {isSignup ? (
                                        <>
                                            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-rose-200">Welcome back</p>
                                            <h2 className="mt-4 text-4xl font-bold leading-tight lg:text-5xl">Good to have you back.</h2>
                                            <p className="mt-5 max-w-sm leading-7 text-white/75">Your next opportunity could be one click away. Sign in and pick up where you left off.</p>
                                            <Link to="/login" className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#68163e]">
                                                Sign in <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-rose-200">A better way forward</p>
                                            <h2 className="mt-4 text-4xl font-bold leading-tight lg:text-5xl">Find work that moves you.</h2>
                                            <p className="mt-5 max-w-sm leading-7 text-white/75">Discover opportunities, meet ambitious teams, and take the next step in your career.</p>
                                            <Link to="/signup" className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#68163e]">
                                                Create account <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </>
                                    )}
                                </div>

                                <p className="relative text-xs text-white/55">Connecting talent with opportunity.</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 text-center text-sm text-slate-600 md:hidden">
                        {isSignup ? (
                            <p>Already have an account? <Link to="/login" className="font-semibold text-[#7D1C4A] hover:underline">Log in</Link></p>
                        ) : (
                            <p>New to Anii Naukri? <Link to="/signup" className="font-semibold text-[#7D1C4A] hover:underline">Create an account</Link></p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default AuthLayout
