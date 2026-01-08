import React from 'react';

const Dashboard = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-background text-text selection:bg-rose-100 selection:text-rose-900">
            {/* Sidebar - Notion style: simple, subtle */}
            <aside className="w-64 flex-shrink-0 bg-surface border-r border-border hidden md:flex flex-col justify-between z-20">
                <div>
                    <div className="p-6 flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-md bg-stone-800 text-white flex items-center justify-center font-bold font-serif shadow-sm">
                            B
                        </div>
                        <div>
                            <h1 className="font-semibold text-sm text-text leading-tight">Bambinos</h1>
                            <p className="text-[11px] text-muted">Educator Workspace</p>
                        </div>
                    </div>

                    <nav className="px-3 space-y-0.5">
                        <a className="flex items-center gap-3 px-3 py-2 bg-pastel-blue text-primary rounded-md transition-all duration-200 text-sm font-bold" href="#">
                            <span className="material-symbols-outlined text-[20px]">dashboard</span>
                            <span>Dashboard</span>
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-text hover:bg-surfaceHighlight rounded-md transition-all duration-200 text-sm font-medium" href="#">
                            <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
                            <span>Earnings</span>
                        </a>
                        <div className="pt-4 pb-2 px-3">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Spaces</p>
                        </div>
                        <a className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-text hover:bg-surfaceHighlight rounded-md transition-all duration-200 text-sm font-medium" href="#">
                            <span className="material-symbols-outlined text-[18px]">book_2</span>
                            <span>Curriculum</span>
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-text hover:bg-surfaceHighlight rounded-md transition-all duration-200 text-sm font-medium" href="#">
                            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                            <span>Calendar</span>
                        </a>
                    </nav>
                </div>
                <div className="p-4 border-t border-border">
                    <a className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-text transition-colors w-full" href="#">
                        <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                        Switch to Legacy View
                    </a>
                </div>
            </aside>

            {/* Main Content - Clean, breathing room */}
            <main className="flex-1 overflow-y-auto relative bg-background">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-border sticky top-0 z-10 w-full">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-md bg-stone-800 text-white flex items-center justify-center font-bold font-serif">B</div>
                        <span className="font-semibold text-text">Bambinos</span>
                    </div>
                    <button className="p-2 text-slate-500 rounded-md hover:bg-surfaceHighlight">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>

                <div className="max-w-5xl mx-auto p-4 md:p-6 flex flex-col gap-5">

                    {/* Header Block - Compressed Cluster */}
                    <div className="flex flex-col">
                        {/* 1. Breadcrumb */}
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium ml-0.5 mb-2">
                            <span className="material-symbols-outlined text-[14px]">home</span>
                            <span>/</span>
                            <span className="text-slate-600">Dashboard</span>
                        </div>

                        {/* 2. Title & Metadata Row */}
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold font-heading text-text tracking-tight flex items-baseline gap-2 leading-none">
                                    Gita for Kids
                                    <span className="text-lg text-slate-300 font-medium font-sans transform translate-y-[-1px]">(7-9 Yrs)</span>
                                </h2>
                                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mt-3">
                                    <span className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-default">
                                        <span className="material-symbols-outlined text-[14px] text-slate-400">calendar_today</span>
                                        Jul 26, 24 — Jan 07, 26
                                    </span>
                                    <span className="h-0.5 w-0.5 rounded-full bg-slate-300"></span>
                                    <span className="flex items-center gap-1.5 text-slate-600 hover:text-primary transition-colors cursor-default">
                                        <span className="material-symbols-outlined text-[14px] text-accents-orange">school</span>
                                        LITTLE YOGI Junior
                                    </span>
                                </div>
                            </div>

                            {/* Action - Aligned to bottom */}
                            <div className="flex items-center pb-0.5">
                                <button className="px-3 py-1.5 bg-surface border border-slate-200 rounded-lg shadow-sm flex items-center gap-2 hover:border-slate-300 transition-all group">
                                    <div className="flex -space-x-1.5">
                                        <div className="w-5 h-5 rounded-full bg-blue-100 border border-white flex items-center justify-center text-[9px] text-blue-600 font-bold">A</div>
                                        <div className="w-5 h-5 rounded-full bg-rose-100 border border-white flex items-center justify-center text-[9px] text-rose-600 font-bold">B</div>
                                    </div>
                                    <span className="text-[11px] text-slate-500 font-medium group-hover:text-slate-600">Active Students</span>
                                </button>
                            </div>
                        </div>

                        {/* 3. Tabs & Search - Attached visually (16px from meta) */}
                        <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4">
                            <div className="inline-flex bg-slate-50/50 p-1 rounded-lg items-center">
                                <button className="px-3 py-1 rounded-md bg-primary/10 text-primary text-[11px] font-bold transition-all flex items-center">
                                    Upcoming
                                </button>
                                <button className="px-3 py-1 rounded-md text-slate-400 hover:text-slate-600 text-[11px] font-medium transition-all flex items-center">
                                    Past
                                </button>
                            </div>
                            <div className="relative group w-full md:w-64 h-8">
                                <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400">
                                    <span className="material-symbols-outlined text-[16px]">search</span>
                                </span>
                                <input
                                    className="w-full h-full pl-8 pr-3 rounded-lg border border-slate-200 bg-white text-[11px] font-medium focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400"
                                    placeholder="Search sessions..."
                                    type="text"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sessions List - Tight Layout */}
                    <div className="flex flex-col gap-3">

                        {/* Live Card - Left Accent Cue */}
                        <div className="group rounded-2xl bg-white shadow-card hover:shadow-card-hover transition-all duration-300 relative overflow-hidden border border-slate-100 border-l-[3px] border-l-primary/80">

                            <div className="relative p-5 flex flex-col md:flex-row gap-5 items-center">
                                {/* Time Column */}
                                <div className="md:w-28 flex-shrink-0 flex flex-col md:border-r border-slate-100 md:pr-4 text-center md:text-left">
                                    <div className="inline-flex items-center justify-center md:justify-start gap-1.5 mb-1.5">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                        </span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary font-sans">Live Now</span>
                                    </div>
                                    <div className="text-[2.5rem] leading-none font-heading font-bold text-text tracking-tight">12:00</div>
                                    <div className="flex items-baseline justify-center md:justify-start gap-1 mt-1">
                                        <span className="text-sm text-slate-400 font-medium font-sans">PM</span>
                                        <span className="text-[11px] text-slate-400 font-medium font-sans">06 Jan</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-between gap-4">
                                    <div className="text-center md:text-left space-y-1">
                                        <div className="flex items-center justify-center md:justify-start gap-2">
                                            <h3 className="text-lg font-heading font-bold text-text tracking-tight">Little Yogi for Juniors</h3>
                                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-accents-skin text-slate-700 uppercase tracking-wide transform translate-y-[1px]">
                                                Demo
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-center md:justify-start gap-3 text-[11px] text-slate-500 font-medium leading-relaxed">
                                            <span>Small Kids (4-6 Years)</span>
                                            <span className="h-0.5 w-0.5 rounded-full bg-slate-300"></span>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center text-[9px] text-slate-600 font-bold border border-gray-200">MK</div>
                                                <span>Mradujeet Kaur</span>
                                            </div>
                                            <span className="h-0.5 w-0.5 rounded-full bg-slate-300"></span>
                                            <span>1 Student</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button className="px-4 py-1.5 bg-white border border-slate-100 text-slate-500 rounded-lg text-[11px] font-bold hover:bg-slate-50 hover:text-slate-600 transition-all">
                                            Materials
                                        </button>
                                        <button className="px-5 py-1.5 bg-primary text-white border border-transparent rounded-lg text-[11px] font-bold shadow-md shadow-primary/20 hover:bg-blue-600 hover:shadow-primary/30 transition-all flex items-center gap-1.5 active:scale-[0.98]">
                                            <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                                            Join Class
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Divider - 16px Block */}
                        <div className="relative py-2 opacity-40">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-100"></div>
                            </div>
                            <div className="relative flex justify-center text-[9px] uppercase tracking-[0.15em] text-slate-300 font-bold bg-background px-2">
                                Upcoming
                            </div>
                        </div>

                        {/* Upcoming Session Row - Very Compact (12px padding) */}
                        <div className="group rounded-xl border border-slate-200 bg-white hover:border-primary/30 transition-all duration-200 p-3 flex flex-col md:flex-row gap-3 items-center hover:shadow-sm">
                            <div className="md:w-24 flex-shrink-0 text-center md:text-left md:border-r border-slate-50 md:pr-3">
                                <div className="text-xl font-heading font-bold text-text leading-none">12:30 <span className="text-[10px] text-slate-400 font-medium align-top">PM</span></div>
                                <div className="text-[10px] text-slate-400 font-semibold font-sans mt-0.5">
                                    06 Jan
                                </div>
                            </div>

                            <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-between gap-3">
                                <div className="text-center md:text-left">
                                    <h4 className="font-heading font-bold text-text text-sm leading-tight">Group Session</h4>
                                    <div className="flex items-center justify-center md:justify-start gap-3 text-[11px] text-slate-400 mt-1 font-medium leading-none">
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px]">groups</span>
                                            <span>2 Students</span>
                                        </div>
                                        <div className="w-0.5 h-0.5 rounded-full bg-slate-300"></div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px]">person</span>
                                            <span>Mradujeet Kaur</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="px-4 py-1.5 text-slate-500 hover:text-primary hover:bg-primary/5 rounded-lg text-[11px] font-bold transition-all border border-slate-100 hover:border-primary/20">
                                    Details
                                </button>
                            </div>
                        </div>

                        {/* Evening Session Row - Very Compact (12px padding) */}
                        <div className="group rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-primary/30 transition-all duration-200 p-3 flex flex-col md:flex-row gap-3 items-center">
                            <div className="md:w-24 flex-shrink-0 text-center md:text-left md:border-r border-slate-100 md:pr-3">
                                <div className="text-xl font-heading font-bold text-slate-400 group-hover:text-text transition-colors leading-none">09:30 <span className="text-[10px] text-slate-300 font-medium align-top">PM</span></div>
                                <div className="text-[9px] text-amber-500/70 font-semibold font-sans mt-1 uppercase tracking-wider leading-none">
                                    Needs Update
                                </div>
                            </div>

                            <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-between gap-3">
                                <div className="text-center md:text-left">
                                    <h4 className="font-heading font-bold text-slate-400 group-hover:text-text text-sm leading-tight transition-colors">Evening Check-in</h4>
                                    <div className="flex items-center justify-center md:justify-start gap-3 text-[11px] text-slate-400 mt-1 font-medium leading-none">
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px]">groups</span>
                                            <span>1 Student</span>
                                        </div>
                                        <div className="w-0.5 h-0.5 rounded-full bg-slate-300"></div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px]">person</span>
                                            <span>Mradujeet Kaur</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="px-4 py-1.5 text-slate-400 hover:text-primary bg-white hover:bg-primary/5 rounded-lg text-[11px] font-bold transition-all border border-slate-100 group-hover:border-slate-200">
                                    Update
                                </button>
                            </div>
                        </div>


                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
