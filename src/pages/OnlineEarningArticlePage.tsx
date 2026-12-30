import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Share2,
  Bookmark,
  Check,
  Clock,
  Calendar,
  User,
  ArrowRight,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Laptop,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Calculator,
  Compass,
} from 'lucide-react';
import { ADSTERRA_CONFIG } from '../config/adsterraConfig';
import { AdsterraBanner } from '../components/ads/AdsterraBanner';
import { NativeBannerAd } from '../components/ads/NativeBannerAd';
import { SmartlinkPromo } from '../components/ads/SmartlinkPromo';

export function OnlineEarningArticlePage() {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Interactive Calculator State
  const [selectedSkill, setSelectedSkill] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [selectedMethod, setSelectedMethod] = useState<'freelancing' | 'youtube' | 'ecommerce' | 'affiliate'>('freelancing');

  const articleUrl = typeof window !== 'undefined' ? window.location.href : 'https://aihub.example.com/online-earning-in-pakistan';
  const featuredImageUrl = 'https://cdn.phototourl.com/member/2026-09-24-b86d33d6-0ea4-4a51-ba46-7ae45e1da67f.jpg';

  useEffect(() => {
    // Scroll progress listener
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Dynamic SEO update for the browser tab
    document.title = 'Online Earnings in Pakistan – Complete Guide & Proven Methods 2026 | AI HUB';
  }, []);

  const copyToClipboard = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareToFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer,width=600,height=500');
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(
      `Online Earnings in Pakistan: Complete Guide & Proven Methods (2026)\nRead the full guide here: ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  // Calculator Estimates
  const calculateEstimates = () => {
    let baseRate = 20000;
    if (selectedSkill === 'intermediate') baseRate = 60000;
    if (selectedSkill === 'expert') baseRate = 180000;

    let methodMultiplier = 1.0;
    if (selectedMethod === 'youtube') methodMultiplier = 0.9;
    if (selectedMethod === 'ecommerce') methodMultiplier = 1.3;
    if (selectedMethod === 'affiliate') methodMultiplier = 1.1;

    const hoursMultiplier = hoursPerDay / 4;
    const minPKR = Math.round(baseRate * methodMultiplier * hoursMultiplier);
    const maxPKR = Math.round(minPKR * 2.2);

    return {
      min: minPKR.toLocaleString(),
      max: maxPKR.toLocaleString(),
    };
  };

  const estimates = calculateEstimates();

  const methodsList = [
    {
      id: 'method-1',
      title: '1. High-Ticket Freelancing (Upwork, Fiverr, LinkedIn)',
      category: 'Service Based',
      earningRange: 'PKR 60,000 - 450,000 / month',
      timeToFirstDollar: '2 - 6 Weeks',
      bestFor: 'Designers, Developers, Video Editors, Writers',
      description:
        'Freelancing remains the fastest and most proven route to earning in US Dollars from Pakistan. With platforms like Upwork, Fiverr, and LinkedIn, Pakistani freelancers provide high-value digital services to global clients in the US, UK, Canada, and Europe.',
      topSkills: ['Full-Stack Web Development', 'Video Editing (Premiere / CapCut)', 'UI/UX Design (Figma)', 'SEO & Content Writing', 'Virtual Assistance (Amazon VA)'],
      actionSteps: [
        'Select 1 dedicated high-demand skill and build a portfolio of 3-5 sample projects.',
        'Create a professional profile on Fiverr and Upwork with clear video introduction.',
        'Use AI HUB utilities (like the Code Explainer & Article Generator) to optimize client deliverables and proposals.',
        'Connect Payoneer to transfer USD directly into JazzCash or Pakistani bank account at competitive exchange rates.',
      ],
    },
    {
      id: 'method-2',
      title: '2. YouTube Channel & Faceless Content Creation',
      category: 'Media & Audience',
      earningRange: 'PKR 40,000 - 600,000+ / month',
      timeToFirstDollar: '3 - 6 Months',
      bestFor: 'Storytellers, Tech Educators, Animators, Vloggers',
      description:
        'Video consumption in Pakistan and the global diaspora has skyrocketed. Channels covering tech guides in Urdu, historical documentaries, animated stories, and faceless tutorials generate passive monthly revenue through Google AdSense and brand sponsorships.',
      topSkills: ['Video Editing', 'Scriptwriting', 'Thumbnail Design (Canva/Photoshop)', 'SEO & Keyword Research'],
      actionSteps: [
        'Find a focused niche with high RPM (Technology, Finance, AI Tools, Islamic History, Global Case Studies).',
        'Upload consistently 2-3 videos weekly with high-CTR thumbnails and keyword-rich descriptions.',
        'Reach YouTube Partner Program threshold (1,000 subscribers + 4,000 watch hours).',
        'Receive monthly payments directly into your Pakistani bank account via Wire Transfer.',
      ],
    },
    {
      id: 'method-3',
      title: '3. Blogging & Ad Network Monetization (Adsterra & AdSense)',
      category: 'Web Publishing',
      earningRange: 'PKR 50,000 - 800,000 / month',
      timeToFirstDollar: '2 - 4 Months',
      bestFor: 'Writers, Web Developers, Niche Researchers',
      description:
        'Creating helpful resource websites, tech tutorials, and curated portals allows you to monetize page views via premium ad networks like Adsterra, Google AdSense, and direct sponsors. Targeting Tier-1 English audiences from Pakistan delivers high CPMs ($5 to $20 per 1000 impressions).',
      topSkills: ['WordPress / Next.js Setup', 'SEO Optimization', 'Copywriting', 'Ad Placement Strategy'],
      actionSteps: [
        'Register a reliable domain (.com) and setup clean, fast-loading web hosting.',
        'Publish 25+ comprehensive, original articles solving specific user problems.',
        'Integrate high-performing Adsterra ad units (Popunder, Native Banners, Social Bar, Smartlinks).',
        'Leverage social media groups and organic Google Search to drive daily targeted visitors.',
      ],
    },
    {
      id: 'method-4',
      title: '4. Affiliate Marketing (Amazon, Daraz & Digital Tools)',
      category: 'Performance Marketing',
      earningRange: 'PKR 30,000 - 350,000 / month',
      timeToFirstDollar: '1 - 3 Months',
      bestFor: 'Social Media Influencers, Bloggers, Community Managers',
      description:
        'With affiliate marketing, you earn commissions by recommending products or software services without handling inventory or customer support. You can promote physical products via Daraz and Amazon, or high-commission digital tools like web hosting and AI software.',
      topSkills: ['Product Reviews', 'Audience Building', 'Email Marketing', 'Copywriting'],
      actionSteps: [
        'Join affiliate networks (Daraz Affiliate, Amazon Associates, Digistore24, Impact).',
        'Create helpful comparison guides, video demonstrations, or WhatsApp deals channels.',
        'Embed your affiliate links and direct tracking URLs.',
        'Receive commissions deposited every month via Payoneer or local bank wire.',
      ],
    },
    {
      id: 'method-5',
      title: '5. Local E-Commerce & White-Label Dropshipping in Pakistan',
      category: 'E-Commerce',
      earningRange: 'PKR 80,000 - 750,000+ / month',
      timeToFirstDollar: '2 - 4 Weeks',
      bestFor: 'Entrepreneurs, Product Sellers, Marketers',
      description:
        'The Pakistani e-commerce sector is thriving thanks to Cash on Delivery (COD) services and local reselling apps like Markaz, Zarya, and self-hosted Shopify stores. You source products locally from Faisalabad, Lahore (Shah Alam Market), or Karachi (Bolton Market) and sell nationwide.',
      topSkills: ['Product Sourcing', 'Meta Ads (Facebook/Instagram)', 'Customer Support', 'Courier Management'],
      actionSteps: [
        'Test products on zero-investment apps (Markaz / Zarya) to learn product trends without inventory risk.',
        'Launch a Shopify or WooCommerce store with COD integration.',
        'Partner with reliable local courier companies (Trax, TCS, Leopard, CallCourier).',
        'Run targeted Facebook & Instagram video ads highlighting problem-solving benefits.',
      ],
    },
    {
      id: 'method-6',
      title: '6. AI-Assisted Services & Prompt Engineering',
      category: 'Next-Gen Tech',
      earningRange: 'PKR 70,000 - 400,000 / month',
      timeToFirstDollar: '2 - 4 Weeks',
      bestFor: 'Tech Enthusiasts, Content Creators, Digital Marketers',
      description:
        'Modern businesses need professionals who know how to effectively leverage AI models (Gemini, ChatGPT, Midjourney) to generate accurate business proposals, automated data reports, marketing campaigns, and code snippets in minutes instead of days.',
      topSkills: ['Prompt Crafting', 'AI Content Editing', 'Workflow Automation (Zapier/Make)', 'Custom AI Chatbots'],
      actionSteps: [
        'Master prompt structures for business research, copywriting, and code generation.',
        'Offer "AI Content Refining & Humanizing" and "AI Data Analysis" packages on freelance marketplaces.',
        'Deliver projects 5x faster while maintaining top-notch human quality standards.',
      ],
    },
    {
      id: 'method-7',
      title: '7. Digital Marketing & Social Media Agency for Local Businesses',
      category: 'Agency Services',
      earningRange: 'PKR 50,000 - 300,000+ / month',
      timeToFirstDollar: '3 - 5 Weeks',
      bestFor: 'Ad Specialists, Graphic Designers, Communicators',
      description:
        'Thousands of traditional businesses in Pakistan—from apparel shops and restaurants to clinics and real estate agencies—struggle to get online orders. Helping them run Meta ads, create reels, and manage lead-generation pays handsome monthly retainer fees (PKR 30,000 - 80,000 per client).',
      topSkills: ['Meta Ads Manager', 'Canva / Graphic Design', 'Video Reels', 'Lead Generation & Sales'],
      actionSteps: [
        'Approach 10-15 local business owners in your city with a free audit of their current Facebook/Instagram presence.',
        'Show how targeted ads can bring 30-50 qualified local inquiries per week.',
        'Manage their ad budget and charge a flat monthly retainer fee.',
      ],
    },
    {
      id: 'method-8',
      title: '8. Online Quran Academy & Academic Tutoring (Overseas Students)',
      category: 'Education',
      earningRange: 'PKR 60,000 - 350,000 / month',
      timeToFirstDollar: '3 - 6 Weeks',
      bestFor: 'Teachers, Qaris, O/A Levels Tutors, Language Instructors',
      description:
        'Pakistan is the worldwide leader in online Quran tutoring and academic coaching for overseas families in the UK, USA, UAE, and Canada. Overseas parents eagerly seek polite, qualified teachers and pay hourly rates ranging from $5 to $15 per hour per student.',
      topSkills: ['Tajweed & Arabic', 'Fluent English / Urdu Communication', 'Zoom / Skype Teaching', 'Patience & Pedagogy'],
      actionSteps: [
        'Setup a quiet teaching space with high-speed internet and noise-cancelling headphones.',
        'Reach out through overseas Pakistani Facebook groups and family networks.',
        'Offer 3 free trial classes to build trust and demonstrate teaching methodology.',
        'Receive recurring monthly tuition via Wise, Remitly, or Western Union directly into your bank.',
      ],
    },
    {
      id: 'method-9',
      title: '9. Transcription, Subtitling & Urdu-English Translation',
      category: 'Language Services',
      earningRange: 'PKR 35,000 - 200,000 / month',
      timeToFirstDollar: '2 - 4 Weeks',
      bestFor: 'Bilingual Speakers, Fast Typists, Detail-Oriented Students',
      description:
        'Media production companies, news networks, NGOs, and digital agencies require bilingual Urdu-English transcription, document translation, and subtitle generation for video reels and YouTube content.',
      topSkills: ['Listening Comprehension', 'Typing Speed (50+ WPM)', 'Urdu InPage / Unicode', 'Subtitling Software (Subtitle Edit, Aegisub)'],
      actionSteps: [
        'Take speed-typing and transcription tests on Rev, TranscribeMe, or GoTranscript.',
        'Create targeted translation and SRT subtitle generation gigs on Fiverr and Upwork.',
        'Work with Pakistani digital content creators who need English subtitles for international reach.',
      ],
    },
    {
      id: 'method-10',
      title: '10. Direct Remote Software Engineering & Tech Contracts',
      category: 'High-Tech',
      earningRange: 'PKR 250,000 - 1,200,000+ / month',
      timeToFirstDollar: '1 - 3 Months',
      bestFor: 'Software Engineers, Mobile App Devs, DevOps Engineers',
      description:
        'Pakistani engineers are increasingly bypassing local sub-par salaries by landing direct full-time remote contracts with startups in North America, Germany, and Dubai. These roles pay in US Dollars ($1,000 to $4,500/month) with full work-from-home flexibility.',
      topSkills: ['React / Next.js', 'Node.js / Python', 'Cloud & Docker (AWS/GCP)', 'Strong English Interview Skills'],
      actionSteps: [
        'Optimize your LinkedIn profile with complete project links and GitHub repositories.',
        'Apply on remote job boards: Wellfound (AngelList), RemoteOK, We Work Remotely, Toptal.',
        'Register a Freelancer Exporter status with PSEB (Pakistan Software Export Board) for tax benefits.',
      ],
    },
  ];

  return (
    <div className="relative z-10 animate-in fade-in duration-500 max-w-5xl mx-auto pb-16">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-transparent z-50">
        <div
          className="h-full bg-gradient-to-r from-[var(--color-ai-light-purple)] to-[var(--color-ai-purple)] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--color-ai-muted-text)] mb-6">
        <Link to="/" className="hover:text-[var(--color-ai-primary-text)] transition-colors">
          Home
        </Link>
        <span>&bull;</span>
        <span className="text-[var(--color-ai-dark-purple)] font-medium">Guides & Insights</span>
        <span>&bull;</span>
        <span className="truncate">Online Earnings in Pakistan</span>
      </div>

      {/* Article Header & Title */}
      <header className="space-y-6 mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(139,92,246,0.3)] bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Comprehensive 2026 Blueprint
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-ai-primary-text)] tracking-tight leading-[1.15]">
          Online Earnings in Pakistan:{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-ai-light-purple)] to-[var(--color-ai-purple)]">
            10+ Proven & Authentic Methods
          </span>
        </h1>

        <p className="text-base sm:text-xl text-[var(--color-ai-muted-text)] leading-relaxed max-w-3xl">
          A realistic, skill-first roadmap to earning from home in US Dollars and Pakistani Rupees. Learn the best platforms, step-by-step roadmaps, and local withdrawal solutions (JazzCash, SadaPay, Payoneer).
        </p>

        {/* Metadata & Social Share Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[rgba(139,92,246,0.15)] text-xs text-[var(--color-ai-muted-text)]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 font-medium text-[var(--color-ai-primary-text)]">
              <User className="w-4 h-4 text-[var(--color-ai-dark-purple)]" /> AI HUB Editorial Team
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Updated September 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> 10 Min Read
            </span>
          </div>

          {/* Social Share Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={shareToFacebook}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#1877F2] font-semibold text-xs border border-[#1877F2]/30 transition-all active:scale-95 cursor-pointer"
              title="Share on Facebook"
            >
              <Share2 className="w-3.5 h-3.5" /> Share on Facebook
            </button>

            <button
              onClick={shareToWhatsApp}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] font-semibold text-xs border border-[#25D366]/30 transition-all active:scale-95 cursor-pointer"
              title="Share on WhatsApp"
            >
              WhatsApp
            </button>

            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--color-ai-deep)] hover:bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-dark-purple)] font-semibold text-xs border border-[rgba(139,92,246,0.2)] transition-all active:scale-95 cursor-pointer"
              title="Copy Link"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Bookmark className="w-3.5 h-3.5" />}
              {copied ? 'Link Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>
      </header>

      {/* Featured Card Image (The Exact URL Requested by User) */}
      <div className="relative rounded-3xl overflow-hidden border border-[rgba(139,92,246,0.3)] shadow-[0_12px_45px_rgba(0,0,0,0.5)] mb-10 group">
        <img
          src={featuredImageUrl}
          alt="Online Earnings in Pakistan Guide"
          className="w-full h-auto object-cover max-h-[500px] transition-transform duration-500 group-hover:scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,5,25,0.85)] via-transparent to-transparent flex items-end p-4 sm:p-8">
          <div className="text-white">
            <span className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[rgba(139,92,246,0.4)] backdrop-blur-md border border-[rgba(139,92,246,0.3)] mb-2 inline-block">
              Official Guide Visual
            </span>
            <p className="text-xs sm:text-sm text-slate-200 font-medium">
              Authentic ways to build sustainable income streams from home across Pakistan.
            </p>
          </div>
        </div>
      </div>

      {/* Smartlink Promotional Alert Banner */}
      <div className="mb-10">
        <SmartlinkPromo variant="banner" text="Trending Tech & Developer Perks" />
      </div>

      {/* Quick Summary Callout Box */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-[rgba(139,92,246,0.25)] mb-12">
        <h3 className="text-lg font-bold text-[var(--color-ai-primary-text)] flex items-center gap-2 mb-4">
          <Compass className="w-5 h-5 text-[var(--color-ai-dark-purple)]" /> Realities of Online Earning in Pakistan (The Truth First)
        </h3>
        <p className="text-sm text-[var(--color-ai-muted-text)] leading-relaxed mb-4">
          Online earning is not a lottery ticket or an overnight trick. It is the trade of digital value for real currency. Whether you live in Lahore, Karachi, Rawalpindi, Peshawar, Quetta, or small towns across Pakistan, foreign and local clients only pay you for solving real problems.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.15)]">
            <div className="text-xs font-semibold text-[var(--color-ai-green)] flex items-center gap-1.5 mb-1">
              <CheckCircle2 className="w-4 h-4" /> 100% Legit Skills
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)]">Code, design, video editing, tutoring, writing, and e-commerce.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.15)]">
            <div className="text-xs font-semibold text-amber-400 flex items-center gap-1.5 mb-1">
              <TrendingUp className="w-4 h-4" /> Strong Dollar Hegemony
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)]">Earning $500/month equals approx. PKR 140,000+ at current rates.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.15)]">
            <div className="text-xs font-semibold text-rose-400 flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-4 h-4" /> Zero Tollerance for Scams
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)]">Never pay deposit fees or join MLM / Telegram clicking schemes.</p>
          </div>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="bg-[var(--color-ai-deep)] rounded-3xl p-6 sm:p-8 border border-[rgba(139,92,246,0.2)] mb-12 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
        <h3 className="text-base font-bold text-[var(--color-ai-primary-text)] mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[var(--color-ai-light-purple)]" /> Top 10 Methods Covered In This Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          {methodsList.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="flex items-center justify-between p-3 rounded-xl bg-[rgba(139,92,246,0.05)] hover:bg-[rgba(139,92,246,0.15)] text-[var(--color-ai-primary-text)] hover:text-[var(--color-ai-dark-purple)] border border-[rgba(139,92,246,0.1)] transition-colors group"
            >
              <span className="font-medium truncate mr-2">{m.title}</span>
              <ChevronRight className="w-4 h-4 text-[var(--color-ai-muted-text)] group-hover:translate-x-1 transition-transform shrink-0" />
            </a>
          ))}
          <a
            href="#payment-guide"
            className="flex items-center justify-between p-3 rounded-xl bg-[rgba(57,255,136,0.08)] hover:bg-[rgba(57,255,136,0.15)] text-[var(--color-ai-green)] border border-[rgba(57,255,136,0.2)] transition-colors group"
          >
            <span className="font-semibold">Local Payment Withdrawals (JazzCash, SadaPay)</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </a>
          <a
            href="#interactive-calculator"
            className="flex items-center justify-between p-3 rounded-xl bg-[rgba(139,92,246,0.1)] hover:bg-[rgba(139,92,246,0.2)] text-[var(--color-ai-light-purple)] border border-[rgba(139,92,246,0.3)] transition-colors group"
          >
            <span className="font-semibold">Interactive PKR Earnings Calculator</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>

      {/* Main Content: Deep Dive into Methods */}
      <div className="space-y-12">
        {methodsList.map((method, index) => (
          <section
            key={method.id}
            id={method.id}
            className="glass-panel rounded-3xl p-6 sm:p-10 border border-[rgba(139,92,246,0.2)] scroll-mt-24 relative overflow-hidden"
          >
            {/* Header of Method */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[rgba(139,92,246,0.15)] text-[var(--color-ai-dark-purple)] border border-[rgba(139,92,246,0.25)] mb-2">
                  {method.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">
                  {method.title}
                </h2>
              </div>

              <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs">
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                  {method.earningRange}
                </span>
                <span className="text-[11px] text-[var(--color-ai-muted-text)]">
                  First payout: {method.timeToFirstDollar}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[var(--color-ai-muted-text)] leading-relaxed mb-6">
              {method.description}
            </p>

            {/* Top Skills Box */}
            <div className="p-4 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.15)] mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ai-dark-purple)] mb-3">
                High-Demand Skills & Tools In Pakistan:
              </h4>
              <div className="flex flex-wrap gap-2">
                {method.topSkills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[rgba(139,92,246,0.1)] text-[var(--color-ai-primary-text)] border border-[rgba(139,92,246,0.2)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Steps */}
            <div>
              <h4 className="text-sm font-bold text-[var(--color-ai-primary-text)] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-ai-green)]" /> Actionable 4-Step Launch Plan:
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--color-ai-muted-text)]">
                {method.actionSteps.map((step, stepIdx) => (
                  <li key={stepIdx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[rgba(139,92,246,0.15)] text-[var(--color-ai-dark-purple)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {stepIdx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mid-Article Ad Insertion after Method 2 and Method 5 */}
            {index === 1 && (
              <div className="mt-8 pt-6 border-t border-[rgba(139,92,246,0.15)] flex justify-center">
                <AdsterraBanner
                  adKey={ADSTERRA_CONFIG.banner300x250.key}
                  width={ADSTERRA_CONFIG.banner300x250.width}
                  height={ADSTERRA_CONFIG.banner300x250.height}
                  label="Featured Partner Sponsor"
                />
              </div>
            )}

            {index === 4 && (
              <div className="mt-8 pt-6 border-t border-[rgba(139,92,246,0.15)]">
                <NativeBannerAd title="Recommended Tools & Tech Deals for Pakistani Freelancers" />
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Interactive PKR Earnings Calculator Section */}
      <section
        id="interactive-calculator"
        className="glass-panel rounded-3xl p-6 sm:p-10 border border-[rgba(139,92,246,0.3)] my-14 scroll-mt-24 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(139,92,246,0.15)] text-[var(--color-ai-dark-purple)] text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" /> Interactive Estimator
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">
            Calculate Your Realistic Monthly PKR Potential
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-ai-muted-text)] mt-2">
            Select your primary method, existing experience level, and daily commitment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ai-primary-text)] mb-2">
                1. Select Earning Method
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'freelancing', label: 'Freelance Services' },
                  { id: 'youtube', label: 'YouTube / Content' },
                  { id: 'ecommerce', label: 'Local E-Commerce' },
                  { id: 'affiliate', label: 'Affiliate Marketing' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMethod(item.id as any)}
                    className={`p-3 rounded-xl font-semibold border transition-all text-left ${
                      selectedMethod === item.id
                        ? 'border-[var(--color-ai-purple)] bg-[rgba(139,92,246,0.2)] text-white'
                        : 'border-[rgba(139,92,246,0.15)] bg-[var(--color-ai-deep)] text-[var(--color-ai-muted-text)] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--color-ai-primary-text)] mb-2">
                2. Experience & Skill Level
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {[
                  { id: 'beginner', label: 'Beginner (0-6 Mo)' },
                  { id: 'intermediate', label: 'Mid (1-2 Yrs)' },
                  { id: 'expert', label: 'Expert (3+ Yrs)' },
                ].map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setSelectedSkill(level.id as any)}
                    className={`p-3 rounded-xl font-semibold border transition-all text-center ${
                      selectedSkill === level.id
                        ? 'border-[var(--color-ai-purple)] bg-[rgba(139,92,246,0.2)] text-white'
                        : 'border-[rgba(139,92,246,0.15)] bg-[var(--color-ai-deep)] text-[var(--color-ai-muted-text)] hover:text-white'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="uppercase tracking-wider text-[var(--color-ai-primary-text)]">3. Time Devoted Daily</span>
                <span className="text-[var(--color-ai-dark-purple)]">{hoursPerDay} Hours / Day</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-[var(--color-ai-deep)] accent-[var(--color-ai-purple)] cursor-pointer"
              />
            </div>
          </div>

          {/* Results Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1E1138] to-[#2B174F] border border-[rgba(139,92,246,0.4)] shadow-[0_8px_30px_rgba(139,92,246,0.25)] text-center relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <span className="text-xs uppercase font-mono tracking-widest text-emerald-400">
                Estimated Monthly Revenue Range
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                PKR {estimates.min} - {estimates.max}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
                Based on current market averages in Pakistan. High dedication and client retention consistently exceed these numbers.
              </p>
              <div className="pt-4 border-t border-[rgba(139,92,246,0.2)]">
                <Link
                  to="/tools"
                  className="ai-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold"
                >
                  Explore Free AI Tools to Accelerate Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Payment & Withdrawal Guide */}
      <section id="payment-guide" className="glass-panel rounded-3xl p-6 sm:p-10 border border-[rgba(139,92,246,0.2)] mb-14 scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-ai-primary-text)] tracking-tight">
              How to Withdraw Earnings to Pakistani Rupees (PKR)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-ai-muted-text)]">
              Legitimate, compliant methods to receive foreign exchange directly into your mobile wallet or bank.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[var(--color-ai-primary-text)]">1. Payoneer &rarr; JazzCash</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">Most Popular</span>
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)] leading-relaxed">
              Link Payoneer directly inside your JazzCash mobile application. Upwork, Fiverr, and Amazon payouts arrive in USD, and you can withdraw to PKR instantly within 2 minutes.
            </p>
            <ul className="text-[11px] text-[var(--color-ai-dark-purple)] space-y-1 font-medium">
              <li>&bull; Instant mobile wallet transfer</li>
              <li>&bull; Supported by all major marketplaces</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[var(--color-ai-primary-text)]">2. SadaPay & NayaPay</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">Zero FX Freelance</span>
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)] leading-relaxed">
              SadaPay for Freelancers and NayaPay give you IBAN numbers and international virtual Mastercard / Visa debit cards with lower exchange markups than traditional commercial banks.
            </p>
            <ul className="text-[11px] text-[var(--color-ai-dark-purple)] space-y-1 font-medium">
              <li>&bull; Competitive real-time currency rates</li>
              <li>&bull; Easy international online transactions</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[var(--color-ai-primary-text)]">3. Local Commercial Banks</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">Wire Transfer</span>
            </div>
            <p className="text-xs text-[var(--color-ai-muted-text)] leading-relaxed">
              Meezan Bank, Faysal Bank, and HBL offer dedicated Freelancer Exporter accounts. Request your PRC (Proceeds Realisation Certificate) from the bank for transparent, tax-exempt documentation.
            </p>
            <ul className="text-[11px] text-[var(--color-ai-dark-purple)] space-y-1 font-medium">
              <li>&bull; Highest security for large transfers ($2,000+)</li>
              <li>&bull; Official bank tax records & PSEB compliance</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Scam Alert Section */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-red-950/40 via-red-900/20 to-red-950/40 border border-red-500/30 mb-12">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 text-rose-400 shrink-0 mt-1" />
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white tracking-tight">
              Scam Alert: Protect Yourself from Fake Schemes in Pakistan
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Beware of fraudulent schemes circulating on WhatsApp, TikTok, and Telegram claiming to pay money for "liking videos", "typing captcha codes", or "investing 1,000 to get 5,000 tomorrow".
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-rose-300 font-medium">
              <span>&bull; Legitimate clients NEVER ask you to deposit money to get work.</span>
              <span>&bull; Real earnings always require a verifiable skill or real product.</span>
              <span>&bull; Protect your CNIC, OTPs, and bank credentials at all times.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Share & Monetization */}
      <footer className="glass-panel rounded-3xl p-8 border border-[rgba(139,92,246,0.25)] text-center space-y-6">
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-ai-primary-text)]">
          Was this guide helpful? Share it with friends and family in Pakistan!
        </h3>
        <p className="text-sm text-[var(--color-ai-muted-text)] max-w-lg mx-auto">
          Help others start their online earning journey with legitimate, tested skills and transparent knowledge.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={shareToFacebook}
            className="ai-btn-primary px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            <Share2 className="w-4 h-4" /> Share on Facebook
          </button>
          <button
            onClick={shareToWhatsApp}
            className="ai-btn-secondary px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
          >
            Share on WhatsApp
          </button>
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 rounded-xl bg-[var(--color-ai-deep)] border border-[rgba(139,92,246,0.2)] text-[var(--color-ai-primary-text)] font-bold text-xs hover:border-[var(--color-ai-purple)] transition-all cursor-pointer"
          >
            {copied ? 'Link Copied!' : 'Copy Article Link'}
          </button>
        </div>

        {/* 468x60 Banner Unit #5 */}
        <div className="pt-6 border-t border-[rgba(139,92,246,0.15)] flex justify-center">
          <AdsterraBanner
            adKey={ADSTERRA_CONFIG.banner468x60.key}
            width={ADSTERRA_CONFIG.banner468x60.width}
            height={ADSTERRA_CONFIG.banner468x60.height}
            label="Sponsored Deals"
          />
        </div>
      </footer>
    </div>
  );
}
