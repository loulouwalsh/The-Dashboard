/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Focus, 
  Home, 
  Brain, 
  Wallet, 
  Stethoscope, 
  GraduationCap, 
  Sparkles,
  ChevronRight,
  Plus,
  Timer,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
  Users,
  Calendar,
  Settings,
  LogOut,
  Search,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Section = 'CEO_DASH' | 'FOCUS_ZONE' | 'PERSONAL_HOME' | 'THINKING_SPACE' | 'MONEY_DASH' | 'SKIN_NURSE' | 'MENTORSHIP' | 'MUMALOULOU';

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-500 group ${
      active 
        ? 'bg-text-primary text-white shadow-lg shadow-black/5' 
        : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
    }`}
  >
    <Icon size={18} className={active ? 'text-white' : 'text-text-muted group-hover:text-text-primary'} strokeWidth={active ? 2.5 : 2} />
    <span className={`text-[13px] font-medium tracking-tight ${!active && 'opacity-80'}`}>{label}</span>
  </button>
);

const Card = ({ children, className = "", title, subtitle }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string }) => (
  <div className={`glass-card rounded-[32px] p-10 ${className}`}>
    {(title || subtitle) && (
      <div className="mb-8">
        {title && <h3 className="text-2xl font-serif text-text-primary mb-1.5">{title}</h3>}
        {subtitle && <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-semibold">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

const Badge = ({ children, variant = 'sage' }: { children: React.ReactNode, variant?: 'sage' | 'beige' | 'blush' }) => {
  const colors = {
    sage: 'bg-accent-sage/10 text-accent-sage',
    beige: 'bg-accent-beige text-text-secondary',
    blush: 'bg-accent-blush text-text-primary',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${colors[variant]}`}>
      {children}
    </span>
  );
};

// --- Sections ---

const CEODash = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
    <div className="lg:col-span-8 space-y-10">
      <Card title="Daily Flow" subtitle="The Essential Three">
        <div className="space-y-5">
          {[
            { task: "Morning Clinic Consultations", time: "09:00 - 13:00", tag: "Clinic" },
            { task: "Vedic Meditation Practice", time: "14:00 - 15:00", tag: "Personal" },
            { task: "Mentorship Content Batching", time: "16:00 - 17:30", tag: "Mentorship" }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-6 rounded-[24px] bg-bg-main/30 border border-transparent hover:border-accent-sage/10 hover:bg-white transition-all duration-500 group cursor-pointer">
              <div className="flex items-center gap-6">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-sage group-hover:scale-[2] transition-transform duration-500" />
                <div>
                  <p className="text-base font-medium text-text-primary tracking-tight">{item.task}</p>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">{item.time}</p>
                </div>
              </div>
              <Badge variant={item.tag === 'Clinic' ? 'sage' : item.tag === 'Personal' ? 'beige' : 'blush'}>{item.tag}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <Card title="Focus for the Week" subtitle="Strategic Intent">
          <ul className="space-y-5">
            {['Finalise Digital Product Launch', 'Optimise Clinic Booking System', 'Deepen Vedic Philosophy Study'].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-[13px] text-text-secondary leading-relaxed">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-accent-sage" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Goals & Direction" subtitle="The Vision">
          <div className="space-y-6">
            <div className="p-6 rounded-[24px] bg-accent-blush/5 border border-accent-blush/10">
              <p className="text-[9px] text-text-muted uppercase tracking-[0.2em] mb-2 font-bold">Q1 North Star</p>
              <p className="text-lg font-serif italic text-text-primary leading-snug">"Cultivating a business that breathes, allowing space for presence and mastery."</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Revenue Target</span>
                <span className="text-[11px] font-bold">84%</span>
              </div>
              <div className="w-full h-1 bg-accent-beige rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '84%' }}
                  transition={{ duration: 1.5, ease: "circOut" }}
                  className="h-full bg-text-primary rounded-full" 
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>

    <div className="lg:col-span-4 space-y-10">
      <Card title="Quick Links" subtitle="Effortless Access">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Clinic CRM', icon: Stethoscope },
            { label: 'Mentorship', icon: GraduationCap },
            { label: 'Money Dash', icon: Wallet },
            { label: 'Yoga Flow', icon: Sparkles },
          ].map((link, i) => (
            <button key={i} className="flex flex-col items-center justify-center p-6 rounded-[24px] bg-bg-main/30 border border-transparent hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-500 group">
              <link.icon size={22} className="text-text-muted group-hover:text-text-primary mb-3 transition-colors" strokeWidth={1.5} />
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{link.label}</span>
            </button>
          ))}
        </div>
      </Card>
      
      <Card title="Energy Pulse" subtitle="Current State">
        <div className="flex flex-col items-center justify-center py-6">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="80" cy="80" r="74" fill="none" stroke="#F5F2ED" strokeWidth="2" />
              <motion.circle 
                initial={{ strokeDashoffset: 465 }}
                animate={{ strokeDashoffset: 116 }}
                transition={{ duration: 2, ease: "circOut" }}
                cx="80" cy="80" r="74" fill="none" stroke="#121212" strokeWidth="2" strokeDasharray="465" strokeLinecap="round" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-serif">75%</span>
              <span className="text-[9px] text-text-muted uppercase tracking-[0.2em] font-bold mt-1">Vitality</span>
            </div>
          </div>
          <p className="mt-8 text-[11px] text-center text-text-secondary leading-relaxed max-w-[180px]">
            High focus morning. <br/><span className="font-bold text-text-primary">10min Yoga Nidra</span> recommended at 14:00.
          </p>
        </div>
      </Card>
    </div>
  </div>
);

const FocusZone = () => (
  <div className="max-w-4xl mx-auto space-y-8">
    <div className="text-center space-y-2 mb-12">
      <h2 className="text-4xl font-serif">Deep Work Sanctuary</h2>
      <p className="text-text-secondary font-sans tracking-wide">One task. Full presence. No noise.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="flex flex-col items-center justify-center py-12">
        <div className="text-xs text-text-muted uppercase tracking-[0.2em] mb-8">Focus Timer</div>
        <div className="text-7xl font-serif text-text-primary mb-8 tracking-tighter">25:00</div>
        <div className="flex gap-4">
          <button className="px-8 py-3 bg-text-primary text-white rounded-full text-sm font-medium hover:bg-text-primary/90 transition-all">Start Flow</button>
          <button className="px-8 py-3 bg-accent-sand text-text-primary rounded-full text-sm font-medium hover:bg-accent-beige transition-all">Reset</button>
        </div>
      </Card>

      <Card title="Current Focus" subtitle="The Priority">
        <div className="h-full flex flex-col justify-between">
          <div className="p-6 rounded-3xl bg-accent-sage/5 border border-accent-sage/10 flex items-center gap-4">
            <div className="p-3 bg-white rounded-2xl shadow-sm">
              <Timer size={24} className="text-accent-sage" />
            </div>
            <div>
              <p className="text-lg font-serif">Mentorship Curriculum Design</p>
              <p className="text-xs text-text-muted">Module 4: Scaling with Intention</p>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            <p className="text-[10px] text-text-muted uppercase tracking-widest">Next Up</p>
            <p className="text-sm text-text-secondary">Review Q1 Revenue Projections</p>
          </div>
        </div>
      </Card>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card title="Quick Wins" subtitle="Low Energy">
        <ul className="space-y-3">
          {['Reply to 3 DMs', 'Update clinic inventory', 'Schedule social posts'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-xs text-text-secondary">
              <CheckCircle2 size={14} className="text-accent-sage/40" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Distraction List" subtitle="Park for Later">
        <ul className="space-y-3">
          {['New yoga mat research', 'Holiday planning', 'Email newsletter ideas'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-xs text-text-muted line-through decoration-text-muted/30">
              <div className="w-1 h-1 rounded-full bg-text-muted/30" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Stop Doing" subtitle="Energy Leaks">
        <ul className="space-y-3">
          {['Endless scroll', 'Unscheduled calls', 'Over-explaining'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-xs text-accent-blush font-medium">
              <div className="w-1 h-1 rounded-full bg-accent-blush" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  </div>
);

const MoneyDash = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card title="Monthly Target" subtitle="Financial Goal">
        <div className="space-y-2">
          <p className="text-4xl font-serif">£15,000</p>
          <div className="flex items-center gap-2 text-accent-sage">
            <TrendingUp size={14} />
            <span className="text-xs font-medium">+12% from last month</span>
          </div>
        </div>
      </Card>
      <Card title="Revenue Tracking" subtitle="Current Actual">
        <div className="space-y-2">
          <p className="text-4xl font-serif text-accent-sage">£12,640</p>
          <p className="text-xs text-text-muted">84% of target reached</p>
        </div>
      </Card>
      <Card title="Pipeline" subtitle="Projected Bookings">
        <div className="space-y-2">
          <p className="text-4xl font-serif">£4,200</p>
          <p className="text-xs text-text-muted">12 confirmed consultations</p>
        </div>
      </Card>
    </div>

    <Card title="Revenue Breakdown" subtitle="Business Streams">
      <div className="space-y-8">
        {[
          { label: 'The Skin Nurse (Clinic)', value: 7200, color: 'bg-accent-sage' },
          { label: 'Mentorship (Growth)', value: 3800, color: 'bg-accent-beige' },
          { label: 'MumaLouLou (Digital)', value: 1640, color: 'bg-accent-blush' },
        ].map((stream, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-sm font-medium text-text-primary">{stream.label}</span>
              <span className="text-sm font-serif">£{stream.value.toLocaleString()}</span>
            </div>
            <div className="w-full h-1.5 bg-bg-main rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(stream.value / 12640) * 100}%` }}
                transition={{ duration: 1, delay: i * 0.2 }}
                className={`h-full ${stream.color} rounded-full`} 
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const ThinkingSpace = () => (
  <div className="max-w-5xl mx-auto space-y-12">
    <div className="text-center space-y-4">
      <h2 className="text-5xl font-serif italic">The Quiet Room</h2>
      <p className="text-text-secondary max-w-lg mx-auto leading-relaxed">
        A space for reflection, clarity, and the processing of ideas. 
        Leave the noise at the door.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <Card title="Reflection Prompts" subtitle="Daily Inquiry">
          <div className="space-y-6">
            <p className="text-lg font-serif leading-snug">"What is the one thing that, if simplified, would change everything?"</p>
            <textarea 
              placeholder="Write your thoughts..."
              className="w-full h-32 bg-transparent border-none focus:ring-0 text-sm text-text-secondary resize-none placeholder:text-text-muted/50"
            />
          </div>
        </Card>
        <Card title="Decision Support" subtitle="Clarity Framework">
          <div className="space-y-4">
            <p className="text-sm text-text-secondary">Current Decision: <span className="font-medium text-text-primary">Expanding Clinic Hours vs. New Mentorship Intake</span></p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-accent-sage/5 border border-accent-sage/10">
                <p className="text-[10px] text-text-muted uppercase mb-2">Alignment</p>
                <p className="text-xs font-medium">Mentorship aligns more with long-term freedom.</p>
              </div>
              <div className="p-4 rounded-2xl bg-accent-blush/5 border border-accent-blush/10">
                <p className="text-[10px] text-text-muted uppercase mb-2">Energy Cost</p>
                <p className="text-xs font-medium">Clinic hours are high-output, low-leverage.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-8">
        <Card title="Idea Parking Lot" subtitle="Future Seeds">
          <div className="space-y-4">
            {[
              'Vedic Meditation for High Performers Course',
              'Aesthetic Practitioner Mastermind Retreat',
              'The Skin Nurse Skincare Line (Minimalist)',
              'Podcast: The Balanced Practitioner'
            ].map((idea, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{idea}</span>
                <Plus size={14} className="text-text-muted group-hover:text-accent-sage transition-colors" />
              </div>
            ))}
          </div>
        </Card>
        <Card title="Personal Insights" subtitle="Wisdom Log">
          <div className="space-y-4">
            <div className="p-4 rounded-2xl border border-border-subtle bg-bg-main/30">
              <p className="text-xs text-text-muted mb-1">March 24, 2026</p>
              <p className="text-sm text-text-secondary italic">"Control is an illusion; clarity is the only true anchor."</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

const HQSection = ({ title, subtitle, items }: { title: string, subtitle: string, items: string[] }) => (
  <div className="space-y-8">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-3xl font-serif">{title}</h2>
        <p className="text-text-muted uppercase tracking-widest text-[10px] mt-1">{subtitle}</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-accent-sand text-text-primary rounded-full text-xs font-medium hover:bg-accent-beige transition-all">
        <Plus size={14} /> New Entry
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, i) => (
        <Card key={i} className="p-6 hover:translate-y-[-4px] transition-all duration-300 cursor-pointer group">
          <div className="w-10 h-10 rounded-2xl bg-accent-sand flex items-center justify-center mb-4 group-hover:bg-accent-sage/10 transition-colors">
            <ChevronRight size={18} className="text-text-muted group-hover:text-accent-sage transition-colors" />
          </div>
          <h4 className="text-sm font-medium text-text-primary mb-1">{item}</h4>
          <p className="text-[10px] text-text-muted uppercase tracking-wider">Manage & Optimise</p>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card title="Recent Activity" subtitle="Real-time Pulse" className="lg:col-span-2">
        <div className="space-y-4">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border-subtle last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-accent-beige/20 flex items-center justify-center text-[10px] font-bold text-text-muted">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-medium">New Client Consultation Booked</p>
                  <p className="text-xs text-text-muted">Sarah Jenkins • 14:30 Today</p>
                </div>
              </div>
              <ArrowUpRight size={14} className="text-text-muted" />
            </div>
          ))}
        </div>
      </Card>
      <Card title="Quick Stats" subtitle="Performance">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Conversion Rate</span>
            <span className="text-sm font-serif">68%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Client Retention</span>
            <span className="text-sm font-serif">92%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Avg. Session Value</span>
            <span className="text-sm font-serif">£240</span>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('CEO_DASH');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Scroll to top on section change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const renderContent = () => {
    switch (activeSection) {
      case 'CEO_DASH': return <CEODash />;
      case 'FOCUS_ZONE': return <FocusZone />;
      case 'MONEY_DASH': return <MoneyDash />;
      case 'THINKING_SPACE': return <ThinkingSpace />;
      case 'SKIN_NURSE': return <HQSection title="The Skin Nurse" subtitle="Clinic HQ" items={['Treatment Focus', 'Content Engine', 'Sales & Funnels', 'Client Insights', 'Consultation Log', 'Systems & Automation']} />;
      case 'MENTORSHIP': return <HQSection title="Mentorship" subtitle="Growth HQ" items={['Content System', 'Sales & Funnels', 'Audience Insights', 'Offers', 'Systems']} />;
      case 'MUMALOULOU': return <HQSection title="MumaLouLou" subtitle="Growing HQ" items={['Content System', 'Sales & Funnels', 'Audience Insights', 'Offers', 'Systems']} />;
      case 'PERSONAL_HOME': return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card title="Personal To-Do" subtitle="Home Life">
            <ul className="space-y-4">
              {['School run logistics', 'Yoga flow sequence prep', 'Grocery delivery check'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-text-secondary">
                  <div className="w-4 h-4 rounded border border-accent-sage/30" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Habits & Energy" subtitle="Daily Rituals">
            <div className="space-y-6">
              {[
                { label: 'Vedic Meditation', status: 'Completed', color: 'text-accent-sage' },
                { label: 'Hydration (3L)', status: 'In Progress', color: 'text-text-muted' },
                { label: 'Evening Yoga', status: 'Pending', color: 'text-text-muted' },
              ].map((habit, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-sm font-medium">{habit.label}</span>
                  <span className={`text-[10px] uppercase tracking-widest ${habit.color}`}>{habit.status}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      );
      default: return <CEODash />;
    }
  };

  return (
    <div className="min-h-screen flex bg-bg-main text-text-primary selection:bg-text-primary selection:text-white">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 300 : 100 }}
        className="fixed left-0 top-0 bottom-0 bg-white z-50 flex flex-col border-r border-border-subtle"
      >
        <div className="p-10 flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-text-primary flex items-center justify-center text-white shadow-xl shadow-black/10">
            <Sparkles size={20} strokeWidth={2.5} />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-serif text-2xl tracking-tight"
            >
              Elegance
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-6 space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label={isSidebarOpen ? "CEO Dash" : ""} 
            active={activeSection === 'CEO_DASH'} 
            onClick={() => setActiveSection('CEO_DASH')} 
          />
          <SidebarItem 
            icon={Focus} 
            label={isSidebarOpen ? "Focus Zone" : ""} 
            active={activeSection === 'FOCUS_ZONE'} 
            onClick={() => setActiveSection('FOCUS_ZONE')} 
          />
          <SidebarItem 
            icon={Home} 
            label={isSidebarOpen ? "Personal Home" : ""} 
            active={activeSection === 'PERSONAL_HOME'} 
            onClick={() => setActiveSection('PERSONAL_HOME')} 
          />
          <SidebarItem 
            icon={Brain} 
            label={isSidebarOpen ? "Thinking Space" : ""} 
            active={activeSection === 'THINKING_SPACE'} 
            onClick={() => setActiveSection('THINKING_SPACE')} 
          />
          <SidebarItem 
            icon={Wallet} 
            label={isSidebarOpen ? "Money Dash" : ""} 
            active={activeSection === 'MONEY_DASH'} 
            onClick={() => setActiveSection('MONEY_DASH')} 
          />
          
          <div className={`pt-10 pb-4 px-4 ${!isSidebarOpen && 'hidden'}`}>
            <p className="text-[9px] text-text-muted uppercase tracking-[0.3em] font-black">Business HQs</p>
          </div>
          
          <SidebarItem 
            icon={Stethoscope} 
            label={isSidebarOpen ? "The Skin Nurse" : ""} 
            active={activeSection === 'SKIN_NURSE'} 
            onClick={() => setActiveSection('SKIN_NURSE')} 
          />
          <SidebarItem 
            icon={GraduationCap} 
            label={isSidebarOpen ? "Mentorship" : ""} 
            active={activeSection === 'MENTORSHIP'} 
            onClick={() => setActiveSection('MENTORSHIP')} 
          />
          <SidebarItem 
            icon={Sparkles} 
            label={isSidebarOpen ? "MumaLouLou" : ""} 
            active={activeSection === 'MUMALOULOU'} 
            onClick={() => setActiveSection('MUMALOULOU')} 
          />
        </nav>

        <div className="p-6 mt-auto space-y-2">
          <SidebarItem icon={Settings} label={isSidebarOpen ? "Settings" : ""} active={false} onClick={() => {}} />
          <SidebarItem icon={LogOut} label={isSidebarOpen ? "Logout" : ""} active={false} onClick={() => {}} />
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'ml-[300px]' : 'ml-[100px]'}`}>
        {/* Header */}
        <header className="sticky top-0 z-40 bg-bg-main/60 backdrop-blur-2xl px-16 py-10 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-3 hover:bg-white hover:shadow-xl hover:shadow-black/5 rounded-2xl transition-all text-text-muted hover:text-text-primary"
            >
              <LayoutDashboard size={22} strokeWidth={1.5} />
            </button>
            <div className="space-y-1">
              <h1 className="text-4xl font-serif">
                {activeSection.replace('_', ' ').toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </h1>
              <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">Welcome back, Louise.</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-3 px-6 py-3 bg-white border border-border-subtle rounded-2xl text-text-muted focus-within:border-text-primary transition-all duration-500 w-72 group">
              <Search size={16} className="group-focus-within:text-text-primary transition-colors" />
              <input type="text" placeholder="Search Command..." className="bg-transparent border-none focus:ring-0 text-[13px] w-full placeholder:text-text-muted/50" />
            </div>
            <button className="relative p-3 text-text-muted hover:text-text-primary transition-all">
              <Bell size={22} strokeWidth={1.5} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-text-primary border-2 border-bg-main rounded-full" />
            </button>
            <div className="flex items-center gap-4 pl-8 border-l border-border-subtle">
              <div className="w-12 h-12 rounded-[20px] bg-accent-beige overflow-hidden border-2 border-white shadow-xl shadow-black/5">
                <img src="https://picsum.photos/seed/louise/100/100" alt="Profile" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="px-16 pb-20 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
