import React, { useState, useEffect } from 'react';
import {
  Rocket,
  TrendingUp,
  Shield,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Send,
  Building2,
  GraduationCap,
  FileText,
  Lock,
  Clock,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  AlertCircle,
  HelpCircle,
  Award,
  Compass,
  FileCheck,
  Globe,
  UserCheck,
  Zap,
  Share2,
  X,
  Layers,
  Cpu,
  Coins,
  Search,
  Filter,
  Users,
  Target,
  Handshake,
  BookOpen,
  Briefcase,
  ChevronDown
} from 'lucide-react';

interface Project {
  id: string;
  name: string;
  tagline: string;
  category: 'embodied' | 'agent' | 'infra' | 'bio' | 'semiconductor';
  categoryLabel: string;
  stage: string;
  targetRaise: string;
  schools: string[];
  founderNames: string;
  traction: string;
  status: string;
  statusColor: string;
  highlights: string[];
  needDesignPartner: boolean;
}

const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'OmniActuate Robotics',
    tagline: '基于视觉-触觉基础模型的具身智能泛化灵巧手与执行器系统',
    category: 'embodied',
    categoryLabel: '具身智能 / 机器人',
    stage: 'Pre-A 轮',
    targetRaise: '$3.5M USD',
    schools: ['斯坦福大学', '浙江大学'],
    founderNames: 'Dr. Lin (前波士顿动力算法科学家) / Dr. Chen (浙大机器人博)',
    traction: '已获 2 家工业头部客户 POC 试用，抓取成功率 99.4%',
    status: '领投已意向锁定 · 合投池开放 $600K',
    statusColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    highlights: ['百万级触觉力控触觉数据集', '端到端延迟低至 12ms', '自研轻量化高扭矩灵巧骨架'],
    needDesignPartner: true,
  },
  {
    id: 'p2',
    name: 'AgenticSwarm OS',
    tagline: '面向高并发企业级生产环境的多智能体自治协作系统与编排中枢',
    category: 'agent',
    categoryLabel: 'Agentic AI / 智能体',
    stage: 'Seed 轮',
    targetRaise: '$2.0M USD',
    schools: ['清华大学', '卡内基梅隆大学 (CMU)'],
    founderNames: 'Alex Zhao (CMU CS 博士) / Vicky Wang (前字节架构师)',
    traction: 'Github 开源社区 14K+ Stars，18 家跨境企业正在灰度试运行',
    status: '2 家一线校友基金深度尽调中 · 席位充裕',
    statusColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    highlights: ['自进化工作流状态机', '零数据泄露的私有化混合推理协议', '支持百人并发 Agent 协同'],
    needDesignPartner: true,
  },
  {
    id: 'p3',
    name: 'PhotonMatrix Micro',
    tagline: '超高能效比硅光子片上互连与下一代生成式 AI 推理光互联加速引擎',
    category: 'semiconductor',
    categoryLabel: '硬科技 / 芯片光互联',
    stage: 'Series A 轮',
    targetRaise: '$8.0M USD',
    schools: ['加州大学伯克利分校', '上海交通大学'],
    founderNames: 'Prof. Tang (前硅谷光电实验室 Principal) / Ray Liu',
    traction: '已完成 64通道光电混合流片测试，带宽较电互连提升 8 倍',
    status: '【成局】硅谷闭门第 3 期路演入围',
    statusColor: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    highlights: ['功耗降低 68%', '自主知识产权光调制器拓扑', '已获头部云厂商技术顾问背书'],
    needDesignPartner: false,
  },
  {
    id: 'p4',
    name: 'SynapseBio AI',
    tagline: '生成式冷冻电镜结构解析与抗体高通量湿实验智能体闭环平台',
    category: 'bio',
    categoryLabel: 'AI 医疗与生物计算',
    stage: 'Seed+ 轮',
    targetRaise: '$2.8M USD',
    schools: ['哈佛医学院', '北京大学'],
    founderNames: 'Dr. Gu (哈佛生物博士后) / Dr. Song (北大生信杰青)',
    traction: '与 2 所三甲医院及 1 家跨国药企签署先导分子共研意向书',
    status: '开放医药健康专项校友合投配额',
    statusColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    highlights: ['7天内完成从序列生成到虚拟亲和力评分', '湿实验机器人联动', '自研专有结合构象库'],
    needDesignPartner: true,
  },
  {
    id: 'p5',
    name: 'NeuralMesh Network',
    tagline: '异构去中心化边缘算力网络与自适应大模型蒸馏调度协议',
    category: 'infra',
    categoryLabel: 'AI 基建 / 算力调度',
    stage: 'Angel 轮',
    targetRaise: '$1.2M USD',
    schools: ['浙江大学', '麻省理工学院 (MIT)'],
    founderNames: 'Jason Yan (连续创业者, 上家算力平台被并购) / Kevin Sun',
    traction: '汇聚 4,200+ 闲置企业级 GPU 节点，单月调度 token 量突破 120B',
    status: '校友种子轮意向超额认购 150%',
    statusColor: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    highlights: ['零冷启动容器热迁移技术', '成本较公有云节省 52%', '内置金融级抗重放验证'],
    needDesignPartner: false,
  },
  {
    id: 'p6',
    name: 'AeroVision Autonomous',
    tagline: '复杂未知环境下工业无人机具身三维感知与立体巡检大模型系统',
    category: 'embodied',
    categoryLabel: '具身智能 / 空间智能',
    stage: 'Pre-A 轮',
    targetRaise: '$3.0M USD',
    schools: ['北京航空航天大学', '伊利诺伊大学香槟分校 (UIUC)'],
    founderNames: 'Dr. Hou (北航无人机所核心) / Frank Gao (前大疆高级总监)',
    traction: '已中标 2 处国家电网省级特高压巡检合同，ARR 达 $1.1M',
    status: '【成局】闭门项目池推荐 · 寻求北美市场合投',
    statusColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    highlights: ['GPS拒止环境毫米级自主避障', '轻量化多模态实时缺陷检测', '续航自适配调度算法'],
    needDesignPartner: true,
  }
];

const ADVISORS = [
  {
    name: '陈顾问 (Dr. Chen)',
    role: '战略领袖导师 · 连续创业家',
    title: '两家纳斯达克科技上市公司联合创始人，IEEE Fellow，硅谷资深天使投资人',
    focus: '早期战略定型、跨太平洋团队搭建、美股与离岸架构',
    pedigree: '清华大学物理系 / 斯坦福大学工学院博士',
    badge: '名师智库理事',
  },
  {
    name: '周教授 (Prof. Zhou)',
    role: '硬科技首席科学顾问',
    title: '知名研究型大学讲席教授，人工智能与机器人学顶级会刊副主编',
    focus: '物理 AI 算法底座、高校专利技术出海转让、前沿成果 Peer Review',
    pedigree: '浙江大学机械工程 / 加州大学伯克利分校客座教授',
    badge: '技术审查席',
  },
  {
    name: '王律师 (Attorney Wang)',
    role: '创投法务与治理导师',
    title: '硅谷前三律师事务所高级合伙人，经手超过 100+ 起科技并购与跨国融资案',
    focus: 'SAFE / 优先股 Term Sheet 谈判避坑、知识产权防卫战、C-Corp 重组',
    pedigree: '北京大学法学院 / 哥伦比亚大学法学博士 (JD)',
    badge: '合规与治理',
  },
  {
    name: '刘总 (Partner Liu)',
    role: '产业落地与大客户导师',
    title: '前财富 500 强科技巨头全球资深副总裁，现任十亿美元产业基金管理合伙人',
    focus: 'B2B 早期客户拓展 (Design Partner)、全球供应链组织、企业级采购决策痛点',
    pedigree: '上海交通大学计算机 / 宾夕法尼亚大学沃顿商学院 MBA',
    badge: '产业闭环席',
  }
];

export default function App() {
  // Navigation & Tabs
  const [activeTab, setActiveTab] = useState<'round' | 'founders' | 'investors' | 'design-partners' | 'advisors'>('round');
  const [dealflowFilter, setDealflowFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Modals & Submission Feedback
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'founder' | 'investor' | 'partner' | 'advisor'>('founder');
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [submittedRefId, setSubmittedRefId] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<string>('');

  // Founder Form State
  const [fName, setFName] = useState('');
  const [fProjectName, setFProjectName] = useState('');
  const [fCategory, setFCategory] = useState('具身智能 / 物理 AI');
  const [fStage, setFStage] = useState('Seed 轮');
  const [fTargetRaise, setFTargetRaise] = useState('$1.5M - $3.0M');
  const [fSchools, setFSchools] = useState('');
  const [fEmail, setFEmail] = useState('');
  const [fWeChat, setFWeChat] = useState('');
  const [fPitchSummary, setFPitchSummary] = useState('');
  const [fDeckUrl, setFDeckUrl] = useState('');
  const [fJoinTheRound, setFJoinTheRound] = useState(true);

  // Investor Form State
  const [iName, setIName] = useState('');
  const [iFirm, setIFirm] = useState('');
  const [iRole, setIRole] = useState('合伙人 / GP');
  const [iTicketSize, setITicketSize] = useState('$100K - $500K');
  const [iSchools, setISchools] = useState('');
  const [iEmail, setIEmail] = useState('');
  const [iWeChat, setIWeChat] = useState('');
  const [iFocusSector, setIFocusSector] = useState('具身智能 / Agent 架构 / AI 基建');
  const [iAttendClosedDoor, setIAttendClosedDoor] = useState(true);

  // Design Partner Form State
  const [dpCompany, setDpCompany] = useState('');
  const [dpContactName, setDpContactName] = useState('');
  const [dpTitle, setDpTitle] = useState('VP of Engineering / CTO / Head of AI');
  const [dpNeed, setDpNeed] = useState('');
  const [dpEmail, setDpEmail] = useState('');

  // Toast / Shortlink handler
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(label);
    setTimeout(() => setCopiedLink(''), 2500);
  };

  const handleFounderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'FND-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmissionSuccess(true);
  };

  const handleInvestorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'INV-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmissionSuccess(true);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'PART-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmissionSuccess(true);
  };

  const filteredProjects = dealflowFilter === 'all' 
    ? SAMPLE_PROJECTS 
    : SAMPLE_PROJECTS.filter(p => p.category === dealflowFilter);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Banner: The Trinity Matrix Integration */}
      <aside aria-label="Ecosystem Switcher" className="border-b border-amber-500/20 bg-gradient-to-r from-[#070e22] via-[#0d1c3e] to-[#070e22] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-slate-300">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3 h-3 mr-1" /> 官方三位一体生态
            </span>
            <span className="hidden md:inline text-slate-400">
              北美高校联盟（NACUAA）姐妹分会与北卡浙大校友会（ZJUAA NC）联合发起：
            </span>
            <span className="text-amber-200/90 font-medium">鉴其势 · 荐其才 · 创其业</span>
          </div>

          <div className="flex items-center space-x-3 text-slate-300">
            <a 
              href="https://alumnisignal.com/zh-CN/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center hover:text-cyan-300 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 mr-1 text-cyan-400" />
              <span>《校友鉴》深报</span>
            </a>
            <span className="text-slate-600">|</span>
            <a 
              href="https://career.weiai.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center hover:text-emerald-300 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              <span>《校友荐》求职</span>
            </a>
            <span className="text-slate-600">|</span>
            <span className="flex items-center text-amber-300 font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              <Rocket className="w-3.5 h-3.5 mr-1 text-amber-400 animate-pulse" />
              <span>《校友创》创投 (Current)</span>
            </span>
          </div>
        </div>
      </aside>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#030712]/85 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-300 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-200">
                <div className="w-full h-full bg-[#070e22] rounded-[10px] flex items-center justify-center">
                  <span className="text-amber-400 font-black text-xl tracking-tighter">VF</span>
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                    ViFound
                  </span>
                  <span className="text-xl font-medium text-amber-400">· 校友创</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded">
                    Founders & VC
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 hidden sm:block tracking-wide">
                  全球高校校友与 AI 硬科技创投第三极 · 鉴其势 · 荐其才 · 创其业
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => { setActiveTab('round'); document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'round' 
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              【成局】闭门路演
            </button>
            <button
              onClick={() => { setActiveTab('founders'); document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'founders' 
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              创始人席
            </button>
            <button
              onClick={() => { setActiveTab('investors'); document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'investors' 
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              投资人认证
            </button>
            <button
              onClick={() => { setActiveTab('design-partners'); document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'design-partners' 
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              设计伙伴 (DP)
            </button>
            <button
              onClick={() => { setActiveTab('advisors'); document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'advisors' 
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              顾问智库
            </button>
            <a
              href="#dealflow"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              精选项目池
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                setModalType('investor');
                setShowSubmitModal(true);
                setSubmissionSuccess(false);
              }}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all shadow-sm"
            >
              <Lock className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              投资人认证
            </button>
            <button
              onClick={() => {
                setModalType('founder');
                setShowSubmitModal(true);
                setSubmissionSuccess(false);
              }}
              className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20 font-sans"
            >
              <Rocket className="w-3.5 h-3.5 mr-1.5" />
              提报项目 · 申请【成局】
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main>
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-radial from-brand-850 via-[#030712] to-[#030712] border-b border-slate-800/60">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium mb-6 animate-pulse">
              <Award className="w-4 h-4 text-amber-400" />
              <span>告别陈列式荣誉展品 · 聚焦正在发生的事业成局</span>
              <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
              大潮起于微末 · 伟业成于共创
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">
                全球高校校友与 AI 硬科技创投网络
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
              <strong className="text-white font-medium">ViFound（校友创）</strong>连接全球顶尖高校校友创始人、活跃 VC / 天使合伙人与第一批企业级设计伙伴。
              通过严密的同行技术审查、<span className="text-amber-300 font-medium">【成局】闭门路演</span>、联合合投池与名师智库，让早期好技术迅速完成资本与客户闭环。
            </p>

            {/* Quick Slogan Tagline */}
            <div className="inline-flex flex-wrap items-center justify-center gap-4 py-2 px-6 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-300 text-sm mb-10 shadow-inner">
              <span className="flex items-center text-cyan-300 font-semibold">
                <Globe className="w-4 h-4 mr-1.5" /> 鉴其势（洞察先机）
              </span>
              <span className="text-slate-600">→</span>
              <span className="flex items-center text-emerald-300 font-semibold">
                <UserCheck className="w-4 h-4 mr-1.5" /> 荐其才（引荐贤才）
              </span>
              <span className="text-slate-600">→</span>
              <span className="flex items-center text-amber-300 font-semibold">
                <Rocket className="w-4 h-4 mr-1.5" /> 创其业（携手成局）
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <button
                onClick={() => {
                  setModalType('founder');
                  setShowSubmitModal(true);
                  setSubmissionSuccess(false);
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-xl shadow-amber-500/25 flex items-center justify-center group"
              >
                <span>创始人直通提报</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setModalType('investor');
                  setShowSubmitModal(true);
                  setSubmissionSuccess(false);
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold text-slate-100 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all flex items-center justify-center group"
              >
                <Lock className="w-4 h-4 mr-2 text-amber-400" />
                <span>认证投资人 · 预约【成局】闭门席</span>
              </button>

              <button
                onClick={() => {
                  setModalType('partner');
                  setShowSubmitModal(true);
                  setSubmissionSuccess(false);
                }}
                className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm font-semibold text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/40 border border-cyan-800/50 transition-all flex items-center justify-center"
              >
                <Building2 className="w-4 h-4 mr-2" />
                <span>我是企业大客户 (申请成为设计伙伴)</span>
              </button>
            </div>

            {/* Quick Domain Shortlinks */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span className="text-slate-500">生态官方短链：</span>
              <button 
                onClick={() => copyToClipboard('https://found.vi.fyi', 'found')}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition-colors flex items-center"
              >
                <code>found.vi.fyi</code>
                {copiedLink === 'found' ? <Check className="w-3 h-3 ml-1 text-green-400" /> : <Copy className="w-3 h-3 ml-1 text-slate-500" />}
              </button>
              <button 
                onClick={() => copyToClipboard('https://f.vi.fyi', 'f')}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition-colors flex items-center"
              >
                <code>f.vi.fyi (极短)</code>
                {copiedLink === 'f' ? <Check className="w-3 h-3 ml-1 text-green-400" /> : <Copy className="w-3 h-3 ml-1 text-slate-500" />}
              </button>
              <button 
                onClick={() => copyToClipboard('https://round.vi.fyi', 'round')}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition-colors flex items-center"
              >
                <code>round.vi.fyi (闭门席)</code>
                {copiedLink === 'round' ? <Check className="w-3 h-3 ml-1 text-green-400" /> : <Copy className="w-3 h-3 ml-1 text-slate-500" />}
              </button>
              <button 
                onClick={() => copyToClipboard('https://vc.vi.fyi', 'vc')}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition-colors flex items-center"
              >
                <code>vc.vi.fyi (投资人)</code>
                {copiedLink === 'vc' ? <Check className="w-3 h-3 ml-1 text-green-400" /> : <Copy className="w-3 h-3 ml-1 text-slate-500" />}
              </button>
            </div>
          </div>
        </div>

        {/* Real-time Ecosystem Metrics Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-amber-400 mb-1">36+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">校友硬科技早期项目池</div>
              <div className="text-[11px] text-slate-500 mt-1">涵盖具身智能/物理AI/芯片光电</div>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-cyan-400 mb-1">$48M+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">协同领投与合投意向</div>
              <div className="text-[11px] text-slate-500 mt-1">校友基金与天使专项 Syndicate</div>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-emerald-400 mb-1">120+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">活跃校友 VC / 天使合伙人</div>
              <div className="text-[11px] text-slate-500 mt-1">一线美元基金 GP / 硅谷超级天使</div>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-purple-400 mb-1">20+</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">实战名师与连续创业导师</div>
              <div className="text-[11px] text-slate-500 mt-1">拒绝陈列展品 · 亲自出任战略顾问</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Trinity Matrix Architecture Explainer */}
      <section className="py-16 bg-[#070e22]/90 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              The Trinity Matrix · 生态三位一体
            </span>
            <h2 className="text-3xl font-bold text-white mt-3 mb-4">
              从洞察、求职，到硬科技创投的完整闭环
            </h2>
            <p className="text-slate-400 text-sm">
              三大平台同根同源，各司其职又互为支柱。我们不仅关注学术与人才流向，更直击科技成果转化的最核心战场：<strong className="text-slate-200">成局创办伟业</strong>。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-cyan-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wide">第一极 · 媒体与洞察</span>
                <span className="text-xs text-slate-500">已上线</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">《校友鉴》Alumni Signal</h3>
              <p className="text-xs text-cyan-300/80 font-medium mb-3">【鉴其势 · 审思】</p>
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                深度科技报道与文献溯源。依托 12 大主流社交与媒体矩阵，记录全球校友在人工智能、具身智能及跨学科前沿的技术突破。
              </p>
              <a
                href="https://alumnisignal.com/zh-CN/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>访问官网 alumnisignal.com</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            {/* Pillar 2 */}
            <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">第二极 · 人才与求职</span>
                <span className="text-xs text-slate-500">已上线</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">《校友荐》ViVouch</h3>
              <p className="text-xs text-emerald-300/80 font-medium mb-3">【荐其才 · 聚人】</p>
              <p className="text-slate-400 text-xs leading-relaxed mb-6">
                具名背书与校友 Web of Trust 信任网络。拒绝无序简历海投，通过校友真实声誉背书与理事会绿色通道，高效入职一线科技名企。
              </p>
              <a
                href="https://career.weiai.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>访问官网 career.weiai.ai</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            {/* Pillar 3 */}
            <div className="glass-card p-6 rounded-2xl border-2 border-amber-500/50 bg-amber-500/[0.04] relative group hover:border-amber-400 transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                <Rocket className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">第三极 · 创业与资本</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">本站旗舰</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">《校友创》ViFound</h3>
              <p className="text-xs text-amber-300 font-medium mb-3">【创其业 · 成局】</p>
              <p className="text-slate-300 text-xs leading-relaxed mb-6">
                全球高校校友创始人与投资人硬核网络。彻底取代老旧“名人堂”，专注在局者的【成局】闭门路演、联合领投、早期客户测试与顾问实战。
              </p>
              <div className="inline-flex items-center text-xs font-semibold text-amber-400">
                <span>直达入口 found.vi.fyi / f.vi.fyi</span>
                <Sparkles className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core 4 Pillars Navigation & Showcase */}
      <section id="core-pillars" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Four Engines of ViFound · 四轮驱动体系
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-4">
            不是摆拍式的讲台，而是真正的创业战壕
          </h2>
          <p className="text-slate-400 text-sm">
            我们只做四件事：促成闭门合投、连接真实同行、直通首批客户采购、提供顶级名师顾问保驾护航。
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 max-w-4xl mx-auto mb-12">
          <button
            onClick={() => setActiveTab('round')}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'round'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Handshake className="w-4 h-4" />
            <span>【成局】闭门路演与合投</span>
          </button>
          <button
            onClick={() => setActiveTab('founders')}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'founders'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>创始人同频席</span>
          </button>
          <button
            onClick={() => setActiveTab('design-partners')}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'design-partners'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>早期客户与设计伙伴</span>
          </button>
          <button
            onClick={() => setActiveTab('advisors')}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'advisors'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>名师与资深顾问智库</span>
          </button>
        </div>

        {/* Tab 1: 【成局】The Round */}
        {activeTab === 'round' && (
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-amber-500/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                  <span>专属于 Term Sheet 闭门签发的最高规格席位</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  【成局】The Round：不为陈列展览，只为把这一轮关上 (Close)
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  每期严格甄选 3~5 家通过同行深度技术审查（Peer Review 分数高于 85%）的高校校友硬科技早期项目。邀请 15~20 位真正手握支票簿的一线科技 VC 领投合伙人、超级天使与家族办公室，签署严格双向保密协议，在私密、高效的氛围中完成 15 分钟闭门 Q&A 与当场意向合投分配。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">无媒体与冗长客套</h4>
                      <p className="text-[11px] text-slate-400">闭门举行，直接讨论技术护城河、商业壁垒与估值条款。</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">校友 Syndicate 联合合投</h4>
                      <p className="text-[11px] text-slate-400">由知名校友基金领投后，向经过认证的校友天使开放跟投配额。</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">双向严格 NDA 保障</h4>
                      <p className="text-[11px] text-slate-400">所有参会投资机构必须签署保密承诺，绝不泄露核心未公开代码与架构。</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">7 天意向敲定机制</h4>
                      <p className="text-[11px] text-slate-400">会后设立专属战情群，7日内完成意向排他协议推进。</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => {
                      setModalType('investor');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-all shadow-lg shadow-amber-500/20"
                  >
                    投资人申请【成局】参会席位
                  </button>
                  <button
                    onClick={() => {
                      setModalType('founder');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
                  >
                    创始人提报下一期【成局】项目
                  </button>
                </div>
              </div>

              {/* Schedule Card */}
              <div className="lg:col-span-5">
                <div className="bg-[#070e22] border border-amber-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <h4 className="text-sm font-bold text-white">下一期【成局】席位开放</h4>
                    </div>
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      第 04 期 · 硅谷线下 / 线上同步
                    </span>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                      <span className="text-slate-400 flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-slate-500" /> 时间安排</span>
                      <span className="font-semibold text-slate-200">2026 年 Q4 季末闭门</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                      <span className="text-slate-400 flex items-center"><Compass className="w-3.5 h-3.5 mr-1 text-slate-500" /> 主题专场</span>
                      <span className="font-semibold text-amber-300">具身智能与多模态 Agent 闭门专场</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                      <span className="text-slate-400 flex items-center"><Users className="w-3.5 h-3.5 mr-1 text-slate-500" /> 席位限制</span>
                      <span className="font-semibold text-slate-200">仅限 5 家项目 / 20 位认证 GP 投资人</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                      <span className="text-slate-400 flex items-center"><Lock className="w-3.5 h-3.5 mr-1 text-slate-500" /> 准入机制</span>
                      <span className="font-semibold text-emerald-400">实名校友背书 + 严格 NDA 签署</span>
                    </div>
                  </div>

                  <div className="mt-6 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400">
                    <strong className="text-slate-200 block mb-1">特别提示：</strong>
                    【成局】非公开商业路演秀，参会投资人须具备实质出资决策权或出具可查证的 LP 证明，谢绝观摩与中间人中介转手。
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: 创始人同频席 */}
        {activeTab === 'founders' && (
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-cyan-500/30">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30">
                <span>在局者的真诚平视 · 拒绝仰望</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                创始人同频圈（Founders' Circle）：同等体温的战友互助
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                创业是一场孤独的硬仗。在这里，我们没有导师对学生的说教，只有同在战场打仗的 CEO、CTO 和核心联创。
                围绕在 0 到 1 或 1 到 10 阶段最棘手的现实问题：算力资源跨国调优、灵巧手供应链避坑、大客户采购回款周期、期权池激励设计，展开深度的同频复盘。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">算力与基础设施互助</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    初创企业 GPU 资源告急？校友网络直通闲置算力集群，按成本价互通有无，避免被云大厂锁死现金流。
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">联创与高阶人才配对</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    技术科学家找懂商业拓展的 CEO；商业老兵寻找懂大模型底层的 CTO。联动《校友荐》人才库，精准匹配同频伙伴。
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">防踩坑踩雷实战库</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    跨国合规、出海专利防卫、恶意 Term Sheet 条款甄别。先行者踩过的坑，让后来的校友一律绕行。
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={() => {
                    setModalType('founder');
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition-all shadow-lg shadow-cyan-500/20"
                >
                  加入创始人同频圈 · 提报项目
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: 设计伙伴与客户验证 */}
        {activeTab === 'design-partners' && (
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-emerald-500/30">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                <span>解决 AI 硬科技最头痛的 Cold Start（冷启动）</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                设计伙伴计划（Design Partners）：校友企业第一张真实采购订单
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                投资人投钱只是第一步，真正决定初创企业生死的是：有没有高质量的真实客户愿意试用并买单。
                ViFound 组织全球校友大厂的技术决策者（VP of Eng, Head of AI, 数字化转型总监），深度担任校友初创产品的首批 Design Partner，共同打磨产品体验并直接促成商业采购。
              </p>

              <div className="p-6 rounded-2xl bg-[#070e22] border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="text-sm font-bold text-white">Design Partner 协同流程</h4>
                  <span className="text-xs text-emerald-400 font-mono">从测试到商用采购 4 步法</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-amber-400 font-bold block mb-1">01. 需求精准匹配</span>
                    <p className="text-slate-400">大厂校友提出内部算力、Agent编排或智能检测痛点。</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-amber-400 font-bold block mb-1">02. 签署 POC 试点</span>
                    <p className="text-slate-400">提供 30~60 天闭门沙盒试点，获取真实业务反馈。</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-amber-400 font-bold block mb-1">03. 联名 Case Study</span>
                    <p className="text-slate-400">在《校友鉴》全球全媒体矩阵发布行业首个落地标杆案例。</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-amber-400 font-bold block mb-1">04. 优先采购下单</span>
                    <p className="text-slate-400">校友特惠与长期商业合同无缝转正，锁定首期 ARR。</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => {
                    setModalType('partner');
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-sm font-bold transition-all shadow-lg shadow-emerald-500/20"
                >
                  我是企业高管 · 申请成为设计伙伴 (Design Partner)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: 顾问智库 */}
        {activeTab === 'advisors' && (
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-purple-500/30">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30">
                <span>拒绝陈列式荣誉展品 · 转身实战顾问智库</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                名师与资深领袖顾问席（Council of Advisors）：真正的护航导师
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                原“名人堂”所希冀彰显的功勋人物、院士泰斗、德高望重的资深领袖，不再被高高挂在展板上受人膜拜，而是转任 <strong className="text-purple-300">荣誉顾问与战略导师</strong>。他们以丰富的阅历、广阔的政商学术视野和过往数十年的实战沉淀，切实为在局拼杀的年轻创始人指点迷津，出任独立董事或顾问委员会成员。
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {ADVISORS.map((adv, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-white">{adv.name}</span>
                      <span className="text-[10px] font-semibold bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                        {adv.badge}
                      </span>
                    </div>
                    <div className="text-xs text-amber-400 font-medium mb-1.5">{adv.role}</div>
                    <div className="text-xs text-slate-300 mb-2">{adv.title}</div>
                    <div className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 mt-2">
                      <span className="text-slate-500">背景：</span>{adv.pedigree}
                    </div>
                    <div className="text-[11px] text-purple-300/90 mt-1">
                      <span className="text-slate-500">核心指导：</span>{adv.focus}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => {
                    setModalType('advisor');
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-purple-400 hover:bg-purple-300 text-slate-950 text-sm font-bold transition-all shadow-lg shadow-purple-500/20"
                >
                  申请顾问闭门问诊 · 或自荐加入智库
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Interactive Dealflow Showcase */}
      <section id="dealflow" className="py-20 bg-[#070e22]/70 border-t border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified Dealflow · 严选项目池（脱敏展示）</span>
              </div>
              <h2 className="text-3xl font-bold text-white">
                最新过审校友硬科技早期项目
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                所有入池项目均经过技术审查与校友背景背书。点击项目可查看核心亮点并申请闭门引荐或跟投。
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setDealflowFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'all' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                全部赛道 ({SAMPLE_PROJECTS.length})
              </button>
              <button
                onClick={() => setDealflowFilter('embodied')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'embodied' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                具身智能 / 机器人
              </button>
              <button
                onClick={() => setDealflowFilter('agent')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'agent' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Agentic AI
              </button>
              <button
                onClick={() => setDealflowFilter('semiconductor')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'semiconductor' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                硬科技 / 芯片
              </button>
              <button
                onClick={() => setDealflowFilter('bio')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'bio' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                AI 医疗 / 生物
              </button>
              <button
                onClick={() => setDealflowFilter('infra')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  dealflowFilter === 'infra' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                算力与基建
              </button>
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {proj.categoryLabel}
                    </span>
                    <span className="text-xs font-mono font-semibold text-amber-400">
                      {proj.stage} · {proj.targetRaise}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors mb-2">
                    {proj.name}
                  </h3>

                  <p className="text-xs text-slate-300 mb-4 leading-relaxed line-clamp-2">
                    {proj.tagline}
                  </p>

                  {/* Founders & Alumni */}
                  <div className="mb-4 space-y-1.5 text-xs">
                    <div className="flex items-center text-slate-400">
                      <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-amber-400 shrink-0" />
                      <span className="truncate">校友：{proj.schools.join(' / ')}</span>
                    </div>
                    <div className="flex items-center text-slate-400">
                      <Users className="w-3.5 h-3.5 mr-1.5 text-cyan-400 shrink-0" />
                      <span className="truncate">联创：{proj.founderNames}</span>
                    </div>
                  </div>

                  {/* Traction */}
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-4">
                    <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1 text-emerald-400" />
                      商业进展 / 验证数据
                    </div>
                    <div className="text-xs text-slate-200">{proj.traction}</div>
                  </div>

                  {/* Status Badge */}
                  <div className={`p-2 rounded-lg text-xs font-medium border text-center mb-4 ${proj.statusColor}`}>
                    {proj.status}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
                  >
                    查看详情与亮点
                  </button>
                  <button
                    onClick={() => {
                      setModalType('investor');
                      setIFocusSector(`对接项目：${proj.name} (${proj.categoryLabel})`);
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="py-2 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors flex items-center"
                  >
                    <span>申请对接</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Dual NDA Security Card */}
      <section className="py-16 bg-[#030712]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-amber-500/20 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Shield className="w-4 h-4" />
                  <span>最高标准保密协议与利益保护</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  校友信任网络（Web of Trust）：纯净、无泄露、强自律
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-2xl">
                  我们深知硬科技未公开专利、商业规划与架构图对创始人的重要性。所有在 ViFound 提报的项目材料均受双向保密协议管辖；非公开路演仅对实名认证并签署 NDA 的机构开放，绝无任何第三方转包或商业倒卖。
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href="mailto:pitch@vifound.org"
                  className="inline-flex items-center px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all shadow-sm"
                >
                  <Lock className="w-4 h-4 mr-2 text-amber-400" />
                  <span>查阅合规模板与 NDA 范本</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Chapters & Joint Sponsors Banner */}
      <section className="py-14 bg-[#070e22] border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            战略发起与姊妹分会协同矩阵
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs font-medium text-slate-300">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北美高校联盟 · 北加州分会
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北美高校联盟 · 硅谷分会
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北美高校联盟 · 北卡分会
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北美高校联盟 · 华盛顿DC分会
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北美高校联盟 · 华州分会
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
              北卡浙大校友会 (ZJUAA NC)
            </div>
          </div>
          <div className="mt-6 text-xs text-slate-500">
            协同技术引擎支持：VI AI Foundation & Alumni Signal Global Network
          </div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#02050e] border-t border-slate-800/80 py-14 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black text-base">
                  VF
                </div>
                <span className="text-base font-bold text-white">ViFound · 校友创</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                全球高校校友与 AI 硬科技创投协同网络。鉴其势 · 荐其才 · 创其业。专注【成局】闭门路演、联合合投池、设计伙伴早期采购与名师顾问智库。
              </p>
              <div className="text-slate-500 text-[11px]">
                官方联系邮箱：<a href="mailto:pitch@vifound.org" className="text-amber-400 hover:underline">pitch@vifound.org</a> / <a href="mailto:pitch@alumnisignal.com" className="text-amber-400 hover:underline">pitch@alumnisignal.com</a>
              </div>
              <div className="text-slate-500 text-[11px]">
                官方微信公号 / 联络：<span className="text-slate-300 font-mono">agentalliance</span>
              </div>
            </div>

            {/* Col 1 */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                三位一体矩阵
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="https://alumnisignal.com/zh-CN/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">《校友鉴》Alumni Signal</a></li>
                <li><a href="https://career.weiai.ai" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">《校友荐》ViVouch 求职</a></li>
                <li><a href="https://found.vi.fyi" className="text-amber-300 font-semibold">《校友创》ViFound 创投</a></li>
                <li><a href="https://round.vi.fyi" className="hover:text-amber-300 transition-colors">【成局】The Round 闭门路演</a></li>
              </ul>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                核心功能通道
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => { setModalType('founder'); setShowSubmitModal(true); }} className="hover:text-white transition-colors">创始人项目提报</button></li>
                <li><button onClick={() => { setModalType('investor'); setShowSubmitModal(true); }} className="hover:text-white transition-colors">投资人席位认证</button></li>
                <li><button onClick={() => { setModalType('partner'); setShowSubmitModal(true); }} className="hover:text-white transition-colors">企业设计伙伴申请</button></li>
                <li><button onClick={() => { setModalType('advisor'); setShowSubmitModal(true); }} className="hover:text-white transition-colors">名师顾问智库咨询</button></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                极速短链
              </h4>
              <ul className="space-y-2 font-mono text-slate-400 text-[11px]">
                <li><a href="https://found.vi.fyi" className="hover:text-amber-300 transition-colors">found.vi.fyi (主站)</a></li>
                <li><a href="https://f.vi.fyi" className="hover:text-amber-300 transition-colors">f.vi.fyi (极短直达)</a></li>
                <li><a href="https://round.vi.fyi" className="hover:text-amber-300 transition-colors">round.vi.fyi (成局席)</a></li>
                <li><a href="https://vc.vi.fyi" className="hover:text-amber-300 transition-colors">vc.vi.fyi (投资池)</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
            <div>
              © 2026 ViFound · 校友创. All Rights Reserved. Jointly hosted by VI AI Foundation, NACUAA Sister Chapters & ZJUAA NC.
            </div>
            <div className="flex space-x-4">
              <span>双向严格 NDA 保护</span>
              <span>·</span>
              <span>校友具名信誉网络</span>
              <span>·</span>
              <span>免责声明与风险提示</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#070e22] border border-amber-500/30 rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 text-xs text-amber-400 font-bold uppercase mb-2">
              <span>{selectedProject.categoryLabel}</span>
              <span>·</span>
              <span>{selectedProject.stage}</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{selectedProject.name}</h3>
            <p className="text-sm text-slate-300 mb-6">{selectedProject.tagline}</p>

            <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">目标融资额度</span>
                <span className="text-base font-bold text-amber-400">{selectedProject.targetRaise}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">联合合投状态</span>
                <span className="text-xs font-semibold text-emerald-400">{selectedProject.status}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6 text-xs">
              <div>
                <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                  <GraduationCap className="w-4 h-4 mr-1 text-amber-400" />
                  核心团队校友背景
                </h4>
                <p className="text-slate-400">{selectedProject.founderNames} （{selectedProject.schools.join(' / ')}）</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                  <Zap className="w-4 h-4 mr-1 text-cyan-400" />
                  核心技术突破与壁垒
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300 pl-1">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1 text-emerald-400" />
                  商业验证与实测数据
                </h4>
                <p className="text-slate-300">{selectedProject.traction}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setModalType('investor');
                  setIFocusSector(`项目对接申请：${selectedProject.name}`);
                  setShowSubmitModal(true);
                  setSubmissionSuccess(false);
                }}
                className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center"
              >
                <Lock className="w-3.5 h-3.5 mr-1.5" />
                <span>我是投资人 · 签署 NDA 并预约闭门会</span>
              </button>
              {selectedProject.needDesignPartner && (
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setModalType('partner');
                    setDpNeed(`申请为 ${selectedProject.name} 提供设计伙伴早期 POC 测试`);
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="py-3 px-4 rounded-xl bg-cyan-900/50 hover:bg-cyan-800/50 text-cyan-200 border border-cyan-700/50 font-semibold text-xs transition-colors"
                >
                  我是企业客户 · 申请测试此产品
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Intake Submission Modal (Dual Track: Founder / Investor / Partner / Advisor) */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#070e22] border border-amber-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Navigation Switches */}
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-6">
              <button
                onClick={() => { setModalType('founder'); setSubmissionSuccess(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  modalType === 'founder' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                创始人提报
              </button>
              <button
                onClick={() => { setModalType('investor'); setSubmissionSuccess(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  modalType === 'investor' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                投资人认证
              </button>
              <button
                onClick={() => { setModalType('partner'); setSubmissionSuccess(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  modalType === 'partner' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                设计伙伴 (大客户)
              </button>
              <button
                onClick={() => { setModalType('advisor'); setSubmissionSuccess(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  modalType === 'advisor' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                名师顾问
              </button>
            </div>

            {/* Success State */}
            {submissionSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/40">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-2xl font-bold text-white">提报已成功受理！</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  专属审查追踪编号：<span className="font-mono text-amber-400 font-bold">{submittedRefId}</span>。
                  我们的技术审查委员会将在 48 小时内完成初步核验，并通过微信或加密邮箱与您联系下一步【成局】闭门事宜。
                </p>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 text-left space-y-1">
                  <div>• 资料受《双向校友保密协定》严格保护。</div>
                  <div>• 可随时向微信 <span className="text-amber-300 font-mono">agentalliance</span> 查询进展。</div>
                  <div>• 官方核验邮箱：pitch@vifound.org</div>
                </div>
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors"
                >
                  完成并返回
                </button>
              </div>
            ) : (
              <>
                {/* Form Type: Founder */}
                {modalType === 'founder' && (
                  <form onSubmit={handleFounderSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">创始人项目直通提报</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">申请下一期【成局】闭门路演席位或校友 Syndicate 合投池</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">创始人姓名 *</label>
                        <input
                          type="text"
                          required
                          value={fName}
                          onChange={(e) => setFName(e.target.value)}
                          placeholder="例如：陈博士 / Alex Lin"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">母校 / 校友背景 *</label>
                        <input
                          type="text"
                          required
                          value={fSchools}
                          onChange={(e) => setFSchools(e.target.value)}
                          placeholder="例如：清华、浙大、斯坦福、CMU"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">项目/公司名称 *</label>
                        <input
                          type="text"
                          required
                          value={fProjectName}
                          onChange={(e) => setFProjectName(e.target.value)}
                          placeholder="例如：OmniActuate"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">赛道方向 *</label>
                        <select
                          value={fCategory}
                          onChange={(e) => setFCategory(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>具身智能 / 物理 AI / 机器人</option>
                          <option>Agentic AI / 自治智能体</option>
                          <option>AI 基础设施 / 算力与推理调度</option>
                          <option>AI 医疗 / 生物计算</option>
                          <option>硬科技半导体 / 硅光子芯片</option>
                          <option>其他硬科技</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">当前融资阶段</label>
                        <select
                          value={fStage}
                          onChange={(e) => setFStage(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>Angel 种子轮</option>
                          <option>Pre-A 轮</option>
                          <option>Series A 轮</option>
                          <option>Series B 及以上</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">目标融资规模 (USD)</label>
                        <input
                          type="text"
                          value={fTargetRaise}
                          onChange={(e) => setFTargetRaise(e.target.value)}
                          placeholder="例如：$2M - $3M"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">联系邮箱 *</label>
                        <input
                          type="email"
                          required
                          value={fEmail}
                          onChange={(e) => setFEmail(e.target.value)}
                          placeholder="founder@venture.com"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">微信 ID *</label>
                        <input
                          type="text"
                          required
                          value={fWeChat}
                          onChange={(e) => setFWeChat(e.target.value)}
                          placeholder="方便建立微信战情对接"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">核心技术突破与商业进展 (100字内) *</label>
                      <textarea
                        required
                        rows={3}
                        value={fPitchSummary}
                        onChange={(e) => setFPitchSummary(e.target.value)}
                        placeholder="说明您的核心技术壁垒、现有客户 POC 进展及为什么现在是最好时机..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">商业计划书 Deck 链接 / 网盘密码</label>
                      <input
                        type="text"
                        value={fDeckUrl}
                        onChange={(e) => setFDeckUrl(e.target.value)}
                        placeholder="Google Drive / DocSend / 飞书云文档链接"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="joinRoundCheck"
                        checked={fJoinTheRound}
                        onChange={(e) => setFJoinTheRound(e.target.checked)}
                        className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                      />
                      <label htmlFor="joinRoundCheck" className="text-[11px] text-slate-300">
                        同步申请下一期【成局】闭门路演 15 分钟席位 (限额 5 家)
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                    >
                      提交审查并申请保密引荐
                    </button>
                  </form>
                )}

                {/* Form Type: Investor */}
                {modalType === 'investor' && (
                  <form onSubmit={handleInvestorSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">投资人实名认证与闭门席预约</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">仅限科技 VC 合伙人、家族办公室投资总监与高净值校友天使</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">您的姓名 *</label>
                        <input
                          type="text"
                          required
                          value={iName}
                          onChange={(e) => setIName(e.target.value)}
                          placeholder="例如：张合伙人"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">投资机构 / 基金名称 *</label>
                        <input
                          type="text"
                          required
                          value={iFirm}
                          onChange={(e) => setIFirm(e.target.value)}
                          placeholder="例如：XYZ Capital / 个人天使"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">职务 / 头衔 *</label>
                        <select
                          value={iRole}
                          onChange={(e) => setIRole(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>管理合伙人 / GP</option>
                          <option>合伙人 / Partner</option>
                          <option>执行董事 / 投资总监 (MD/ED)</option>
                          <option>家族办公室 CIO / 决策人</option>
                          <option>高净值个人天使 / Super Angel</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">单笔投资额度区间</label>
                        <select
                          value={iTicketSize}
                          onChange={(e) => setITicketSize(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>$50K - $100K (天使跟投)</option>
                          <option>$100K - $500K (校友合投主力)</option>
                          <option>$500K - $2M (领投方)</option>
                          <option>$2M+ (成长期合投)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">母校 / 校友背景</label>
                        <input
                          type="text"
                          value={iSchools}
                          onChange={(e) => setISchools(e.target.value)}
                          placeholder="例如：斯坦福、浙大、北大、哈佛"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">工作邮箱 (用于资质核验) *</label>
                        <input
                          type="email"
                          required
                          value={iEmail}
                          onChange={(e) => setIEmail(e.target.value)}
                          placeholder="name@fund.com"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">微信 ID *</label>
                      <input
                        type="text"
                        required
                        value={iWeChat}
                        onChange={(e) => setIWeChat(e.target.value)}
                        placeholder="微信号"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">重点关注垂直领域 / 指定项目</label>
                      <input
                        type="text"
                        value={iFocusSector}
                        onChange={(e) => setIFocusSector(e.target.value)}
                        placeholder="例如：具身智能、灵巧手、光互联芯片、OmniActuate"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="attendClosedCheck"
                        checked={iAttendClosedDoor}
                        onChange={(e) => setIAttendClosedDoor(e.target.checked)}
                        className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                      />
                      <label htmlFor="attendClosedCheck" className="text-[11px] text-slate-300">
                        预约下一期【成局】闭门席位并愿意遵守双向 NDA 协议
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                    >
                      申请投资人认证并获取项目池完整权限
                    </button>
                  </form>
                )}

                {/* Form Type: Design Partner */}
                {modalType === 'partner' && (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">申请成为设计伙伴 (Design Partner)</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">面向企业技术决策者（CTO / VP / AI负责人），获取前沿技术优先试用权</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">企业名称 *</label>
                        <input
                          type="text"
                          required
                          value={dpCompany}
                          onChange={(e) => setDpCompany(e.target.value)}
                          placeholder="例如：某智能硬件巨头 / 跨国云服务"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">联系人姓名与职务 *</label>
                        <input
                          type="text"
                          required
                          value={dpContactName}
                          onChange={(e) => setDpContactName(e.target.value)}
                          placeholder="例如：李VP (VP of Eng)"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">企业内部技术痛点 / 寻找的解决方案 *</label>
                      <textarea
                        required
                        rows={3}
                        value={dpNeed}
                        onChange={(e) => setDpNeed(e.target.value)}
                        placeholder="例如：需要采购高精度机器人抓取系统，或需要搭建低成本企业内部 Agent 流程..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">工作邮箱 *</label>
                      <input
                        type="email"
                        required
                        value={dpEmail}
                        onChange={(e) => setDpEmail(e.target.value)}
                        placeholder="tech@corp.com"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-cyan-500/20"
                    >
                      提交设计伙伴对接申请
                    </button>
                  </form>
                )}

                {/* Form Type: Advisor */}
                {modalType === 'advisor' && (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">名师顾问智库：闭门问诊与专家入驻</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">向院士、泰斗教授、连续创业家申请 1-on-1 咨询，或自荐加入顾问团</p>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">您的姓名与背景 *</label>
                      <input
                        type="text"
                        required
                        placeholder="姓名 / 母校 / 现任机构"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">申请意向 *</label>
                      <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500">
                        <option>我是创始人，申请陈顾问（战略领袖）闭门指导</option>
                        <option>我是创始人，申请周教授（硬科技底座）技术审查</option>
                        <option>我是创始人，申请王律师（Term Sheet/并购）法务咨询</option>
                        <option>我是资深专家 / 连续创业者，申请入驻名师智库</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">详细诉求 / 简介 *</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="请简要描述您希望探讨的核心议题或您能为校友创始人提供的具体辅导方向..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">联系方式 (微信 / 邮箱) *</label>
                      <input
                        type="text"
                        required
                        placeholder="WeChat ID / Email"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-purple-400 hover:bg-purple-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-purple-500/20"
                    >
                      提交智库联络申请
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
