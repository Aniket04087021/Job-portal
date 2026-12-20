import { BriefcaseBusiness } from 'lucide-react'

const AdminPageHeader = ({
    eyebrow = "Recruiter workspace",
    title,
    description,
    icon: Icon = BriefcaseBusiness,
    action
}) => (
    <section className="relative mb-8 isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#351629] via-[#68163e] to-[#9b4168] px-6 py-7 text-white shadow-lg shadow-rose-950/10 sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-rose-300/20 blur-3xl" />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-100">
                    <Icon className="h-3.5 w-3.5" />
                    {eyebrow}
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{description}</p>
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    </section>
)

export default AdminPageHeader
