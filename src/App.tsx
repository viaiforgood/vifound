import React, { useState } from 'react';
import {
  Rocket,
  TrendingUp,
  Shield,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Building2,
  GraduationCap,
  Lock,
  Clock,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  Award,
  Compass,
  Globe,
  UserCheck,
  Zap,
  X,
  Cpu,
  Users,
  Handshake,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from './config';

interface CommunityProject {
  id: string;
  name: string;
  tagline: string;
  category: 'embodied' | 'agent' | 'infra' | 'bio' | 'semiconductor';
  categoryLabel: string;
  stage: string;
  collabNeed: string;
  schools: string[];
  founderNames: string;
  progress: string;
  status: string;
  statusColor: string;
  highlights: string[];
  needDesignPartner: boolean;
}

const SAMPLE_PROJECTS: CommunityProject[] = [
  {
    id: 'p1',
    name: 'OmniActuate Robotics',
    tagline: '基于视觉-触觉基础模型的具身智能泛化灵巧手与执行器系统',
    category: 'embodied',
    categoryLabel: '具身智能 / 机器人',
    stage: '早期产品验证',
    collabNeed: '寻求工业设计伙伴',
    schools: ['斯坦福大学', '浙江大学'],
    founderNames: 'Dr. Lin (机器人算法研究者) / Dr. Chen (浙大机器人博士)',
    progress: '已完成实验室多场景抓取测试，正在对接 2 家制造业校友企业进行沙盒 POC 验证',
    status: '开放工业场景 Design Partner 试用交流',
    statusColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    highlights: ['自建多模态触觉力控数据集', '端到端控制延迟低至 12ms', '轻量化高扭矩灵巧骨架原型'],
    needDesignPartner: true,
  },
  {
    id: 'p2',
    name: 'AgenticSwarm OS',
    tagline: '面向企业级生产环境的多智能体协作编排与安全执行框架',
    category: 'agent',
    categoryLabel: 'Agentic AI / 智能体',
    stage: '开源与种子研发',
    collabNeed: '招募联创 / 架构交流',
    schools: ['清华大学', '卡内基梅隆大学 (CMU)'],
    founderNames: 'Alex Zhao (CMU CS 博士) / Vicky Wang (系统架构师)',
    progress: '开源社区活跃演进中，已与多家校友研发团队开展内部工作流试用交流',
    status: '寻求系统安全导师评审与企业试点反馈',
    statusColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    highlights: ['可审计工作流状态机', '私有化部署与最小权限隔离', '支持多 Agent 并行协同'],
    needDesignPartner: true,
  },
  {
    id: 'p3',
    name: 'PhotonMatrix Micro',
    tagline: '高能效硅光子片上互连与新一代 AI 推理光互联架构探索',
    category: 'semiconductor',
    categoryLabel: '硬科技 / 芯片光电',
    stage: '流片测试期',
    collabNeed: 'Demo Day 交流 / 导师指导',
    schools: ['加州大学伯克利分校', '上海交通大学'],
    founderNames: 'Prof. Tang (光电工程学者) / Ray Liu (芯片架构工程师)',
    progress: '已完成多通道光电混合流片验证，正在寻找供应链与企业技术顾问深度交流',
    status: '入选校友创闭门 Demo Day 技术分享',
    statusColor: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    highlights: ['显著降低片间互连功耗', '自主光调制器拓扑结构', '获多位光电领域校友学者同行评议'],
    needDesignPartner: false,
  },
  {
    id: 'p4',
    name: 'SynapseBio AI',
    tagline: '生成式结构解析与高通量实验辅助智能体科研协作平台',
    category: 'bio',
    categoryLabel: 'AI 医疗与生物计算',
    stage: '科研转化期',
    collabNeed: '科研合作 / 行业引荐',
    schools: ['哈佛医学院', '北京大学'],
    founderNames: 'Dr. Gu (计算生物博士后) / Dr. Song (生物信息学者)',
    progress: '正与医疗科研实验室探讨先导分子筛选协作流程，期望链接医药合规与临床导师',
    status: '开放跨学科科研伙伴与行业顾问对接',
    statusColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    highlights: ['缩短虚拟亲和力初筛周期', '实验自动化流程接口', '高质量公开结构基准评测'],
    needDesignPartner: true,
  },
  {
    id: 'p5',
    name: 'NeuralMesh Compute',
    tagline: '异构边缘算力调度与自适应模型蒸馏开源工具链',
    category: 'infra',
    categoryLabel: 'AI 基建 / 算力调度',
    stage: '早期社区共建',
    collabNeed: '联创匹配 / 社区测试',
    schools: ['浙江大学', '麻省理工学院 (MIT)'],
    founderNames: 'Jason Yan (连续创业校友) / Kevin Sun (分布式系统工程师)',
    progress: '已完成异构 GPU 集群调度原型，欢迎高校实验室与初创团队共同测试反馈',
    status: '招募分布式系统共创伙伴与早期试用团队',
    statusColor: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    highlights: ['低延迟容器热迁移调度', '支持混合云与本地异构卡', '开源友好的监控与隔离层'],
    needDesignPartner: false,
  },
  {
    id: 'p6',
    name: 'AeroVision Autonomous',
    tagline: '复杂未知环境下工业无人机具身三维感知与巡检辅助系统',
    category: 'embodied',
    categoryLabel: '具身智能 / 空间智能',
    stage: '场景试点期',
    collabNeed: '北美产业场景对接',
    schools: ['北京航空航天大学', '伊利诺伊大学香槟分校 (UIUC)'],
    founderNames: 'Dr. Hou (无人机导航算法研究者) / Frank Gao (硬件系统工程负责人)',
    progress: '已完成多轮户外复杂地形飞行测试，正在探索北美基础设施巡检试点伙伴',
    status: '寻求北美工业基础设施 Design Partner 与合规导师',
    statusColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    highlights: ['弱信号环境自主避障感知', '轻量化多模态实时缺陷识别', '模块化续航调度设计'],
    needDesignPartner: true,
  },
];

const ADVISORS = [
  {
    name: '陈导师 (Dr. Chen)',
    role: '战略与创业经验导师 · 连续创业校友',
    title: '曾联合创办多家科技企业，IEEE Fellow，长期公益辅导高校校友早期创业团队',
    focus: '从 0 到 1 方向打磨、跨太平洋团队协作、公司治理经验分享',
    pedigree: '清华大学物理系 / 斯坦福大学工学院博士',
    badge: '创业导师',
  },
  {
    name: '周教授 (Prof. Zhou)',
    role: '硬科技学术与工程顾问',
    title: '研究型大学讲席教授，人工智能与机器人领域期刊编委',
    focus: '物理 AI 技术路线评估、实验室成果转化路径、技术同行评议',
    pedigree: '浙江大学机械工程 / 加州大学伯克利分校访问学者',
    badge: '技术评议席',
  },
  {
    name: '王律师 (Attorney Wang)',
    role: '创业法务与合规公益导师',
    title: '硅谷资深科技公司法律顾问，长期为早期科技创始人提供公益合规科普',
    focus: '公司设立与股权结构科普、知识产权保护、开源协议与跨境合规避坑',
    pedigree: '北京大学法学院 / 哥伦比亚大学法学博士 (JD)',
    badge: '合规与治理',
  },
  {
    name: '刘前辈 (Mentor Liu)',
    role: '产业落地与企业客户导师',
    title: '前跨国科技企业工程副总裁，深耕企业软件与供应链落地二十余年',
    focus: 'B2B 早期设计伙伴 (Design Partner) 共建、企业采购流程解析、产品市场契合度打磨',
    pedigree: '上海交通大学计算机 / 宾夕法尼亚大学沃顿商学院 MBA',
    badge: '产业落地席',
  },
];

function BrandMark({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      role="img"
      aria-label="校友创 · Alumni Foundry"
      className={className}
    >
      <rect width="512" height="512" rx="112" fill="#0B1D36" />
      <rect
        x="24"
        y="24"
        width="464"
        height="464"
        rx="92"
        fill="none"
        stroke="#C4A35A"
        strokeOpacity="0.45"
        strokeWidth="12"
      />
      <path
        fill="#F8FAFC"
        d="M256 96 L392 384 L334 384 L298 304 L214 304 L178 384 L120 384 Z M256 196 L232 254 L280 254 Z"
      />
      <rect x="212" y="344" width="88" height="36" rx="8" fill="#C4A35A" />
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'demoday' | 'founders' | 'design-partners' | 'advisors'>('demoday');
  const [showcaseFilter, setShowcaseFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<CommunityProject | null>(null);

  // Modals & Submission Feedback
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'founder' | 'connector' | 'partner' | 'advisor'>('founder');
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [submittedRefId, setSubmittedRefId] = useState<string>('');
  const [submittedMailto, setSubmittedMailto] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<string>('');

  // Founder Form State
  const [fName, setFName] = useState('');
  const [fProjectName, setFProjectName] = useState('');
  const [fCategory, setFCategory] = useState('具身智能 / 物理 AI / 机器人');
  const [fStage, setFStage] = useState('想法与原型阶段');
  const [fNeed, setFNeed] = useState('寻找联创 / 参加闭门 Demo Day / 对接企业设计伙伴');
  const [fSchools, setFSchools] = useState('');
  const [fEmail, setFEmail] = useState('');
  const [fWeChat, setFWeChat] = useState('');
  const [fSummary, setFSummary] = useState('');
  const [fIntroUrl, setFIntroUrl] = useState('');
  const [fJoinDemoDay, setFJoinDemoDay] = useState(true);

  // Ecosystem Connector Form State
  const [cName, setCName] = useState('');
  const [cOrg, setCOrg] = useState('');
  const [cRole, setCRole] = useState('行业资深从业者 / 创业校友');
  const [cSchools, setCSchools] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cWeChat, setCWeChat] = useState('');
  const [cFocusSector, setCFocusSector] = useState('具身智能 / Agent 架构 / AI 基建');
  const [cAttendDemoDay, setCAttendDemoDay] = useState(true);

  // Design Partner Form State
  const [dpCompany, setDpCompany] = useState('');
  const [dpContactName, setDpContactName] = useState('');
  const [dpNeed, setDpNeed] = useState('');
  const [dpEmail, setDpEmail] = useState('');

  // Advisor Form State
  const [advName, setAdvName] = useState('');
  const [advIntent, setAdvIntent] = useState('我是创始人，申请导师闭门交流 (Office Hours)');
  const [advDetail, setAdvDetail] = useState('');
  const [advContact, setAdvContact] = useState('');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(label);
    setTimeout(() => setCopiedLink(''), 2500);
  };

  const buildMailto = (subject: string, lines: string[]) => {
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleFounderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'AF-FND-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友创 · Alumni Foundry] 创始人/项目社区登记 ${fProjectName} (${ref})`, [
        `参考编号: ${ref}`,
        `姓名: ${fName}`,
        `母校: ${fSchools}`,
        `项目名称: ${fProjectName}`,
        `领域方向: ${fCategory}`,
        `当前阶段: ${fStage}`,
        `协作诉求: ${fNeed}`,
        `邮箱: ${fEmail}`,
        `微信: ${fWeChat}`,
        `项目简介: ${fSummary}`,
        `公开介绍/链接: ${fIntroUrl || '无'}`,
        `报名闭门 Demo Day: ${fJoinDemoDay ? '是' : '否'}`,
      ])
    );
    setSubmissionSuccess(true);
  };

  const handleConnectorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'AF-CON-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友创 · Alumni Foundry] 生态伙伴与 Demo Day 报名 ${cName} (${ref})`, [
        `参考编号: ${ref}`,
        `姓名: ${cName}`,
        `机构/公司: ${cOrg}`,
        `角色: ${cRole}`,
        `母校: ${cSchools}`,
        `邮箱: ${cEmail}`,
        `微信: ${cWeChat}`,
        `关注方向/对接意向: ${cFocusSector}`,
        `预约闭门 Demo Day 交流: ${cAttendDemoDay ? '是' : '否'}`,
      ])
    );
    setSubmissionSuccess(true);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'AF-DP-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友创 · Alumni Foundry] 企业设计伙伴申请 ${dpCompany} (${ref})`, [
        `参考编号: ${ref}`,
        `企业名称: ${dpCompany}`,
        `联系人与职务: ${dpContactName}`,
        `工作邮箱: ${dpEmail}`,
        `场景需求: ${dpNeed}`,
      ])
    );
    setSubmissionSuccess(true);
  };

  const handleAdvisorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'AF-ADV-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRefId(ref);
    setSubmittedMailto(
      buildMailto(`[校友创 · Alumni Foundry] 导师智库联络 ${advName} (${ref})`, [
        `参考编号: ${ref}`,
        `姓名与背景: ${advName}`,
        `意向: ${advIntent}`,
        `联系方式: ${advContact}`,
        `详细说明: ${advDetail}`,
      ])
    );
    setSubmissionSuccess(true);
  };

  const filteredProjects =
    showcaseFilter === 'all'
      ? SAMPLE_PROJECTS
      : SAMPLE_PROJECTS.filter((p) => p.category === showcaseFilter);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Banner: Trinity Ecosystem Switcher */}
      <aside
        aria-label="Trinity Ecosystem Switcher"
        className="border-b border-amber-500/20 bg-gradient-to-r from-[#070e22] via-[#0d1c3e] to-[#070e22] text-xs py-2 px-4"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-slate-300">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3 h-3 mr-1" /> Trinity 校友生态
            </span>
            <span className="hidden md:inline text-slate-400">
              校友讯 · 校友荐 · 校友创
            </span>
            <span className="text-amber-200/80 hidden lg:inline">
              | Alumni Signal · Alumni Vouch · Alumni Foundry
            </span>
          </div>

          <div className="flex items-center space-x-3 text-slate-300">
            <a
              href={SITE_CONFIG.trinity.signal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-cyan-300 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 mr-1 text-cyan-400" />
              <span>校友讯 · Alumni Signal</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={SITE_CONFIG.trinity.vouch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-emerald-300 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              <span>校友荐 · Alumni Vouch</span>
            </a>
            <span className="text-slate-600">|</span>
            <span className="flex items-center text-amber-300 font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              <Rocket className="w-3.5 h-3.5 mr-1 text-amber-400" />
              <span>校友创 · Alumni Foundry</span>
            </span>
          </div>
        </div>
      </aside>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#030712]/85 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center min-w-0 shrink-0">
            <a href="#" className="flex items-center space-x-2.5 sm:space-x-3 group">
              <BrandMark className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl shadow-lg shadow-amber-500/15 group-hover:scale-105 transition-transform duration-200 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-baseline space-x-1.5 whitespace-nowrap">
                  <span className="text-base sm:text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                    {SITE_CONFIG.brandZh}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-amber-400">
                    · {SITE_CONFIG.brandEn}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 hidden xl:block tracking-wide whitespace-nowrap">
                  {SITE_CONFIG.sloganZh}
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 shrink-0">
            <button
              onClick={() => {
                setActiveTab('demoday');
                document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'demoday'
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Demo Day
            </button>
            <button
              onClick={() => {
                setActiveTab('founders');
                document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'founders'
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              联创共创圈
            </button>
            <button
              onClick={() => {
                setActiveTab('design-partners');
                document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'design-partners'
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              设计伙伴
            </button>
            <button
              onClick={() => {
                setActiveTab('advisors');
                document.getElementById('core-pillars')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === 'advisors'
                  ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              导师智库
            </button>
            <a
              href="#showcase"
              className="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              项目展示
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-2.5 shrink-0">
            <button
              onClick={() => {
                setModalType('connector');
                setShowSubmitModal(true);
                setSubmissionSuccess(false);
              }}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all shadow-sm"
            >
              <Handshake className="w-3.5 h-3.5 mr-1.5 text-amber-400 shrink-0" />
              生态伙伴
            </button>
            <button
              onClick={() => {
                setModalType('founder');
                setShowSubmitModal(true);
                setSubmissionSuccess(false);
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 transition-all shadow-lg shadow-amber-500/20"
            >
              <Rocket className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              加入校友创
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main>
        {/* Hero Masthead */}
        <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-radial from-[#0B1D36] via-[#030712] to-[#030712] border-b border-slate-800/60">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              {/* Nonprofit Community Badge */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium mb-7">
                <Award className="w-4 h-4 text-amber-400" />
                <span>非营利公益校友创业社区与资源协作网络 · Nonprofit Alumni Founders Network</span>
              </div>

              {/* Canonical Masthead */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4 leading-tight">
                <span className="block">{SITE_CONFIG.brandZh}</span>
                <span className="block mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold text-amber-300 tracking-normal">
                  {SITE_CONFIG.brandEn}
                </span>
              </h1>

              {/* Official Slogan */}
              <div className="mb-8 space-y-1.5">
                <p className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 tracking-wide">
                  {SITE_CONFIG.sloganZh}
                </p>
                <p
                  className="text-base sm:text-lg italic text-amber-200/85"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {SITE_CONFIG.sloganEn}
                </p>
              </div>

              {/* Positioning Paragraph (Nonprofit Community & Resource Network) */}
              <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-3xl mx-auto leading-relaxed font-light">
                <strong className="text-white font-medium">{SITE_CONFIG.brandFull}</strong>{' '}
                是面向全球高校校友创业者的非营利共创社区与资源协作网络。我们专注于{' '}
                <span className="text-amber-300 font-medium">联创匹配、闭门 Demo Day、资深导师辅导、早期企业设计伙伴与社区资源引荐</span>
                ，帮助早期技术团队跨越从实验室原型到真实产品与客户的冷启动鸿沟。
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <button
                  onClick={() => {
                    setModalType('founder');
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-xl shadow-amber-500/20 flex items-center justify-center group"
                >
                  <span>创始人 / 联创社区登记</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    setModalType('connector');
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-slate-100 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all flex items-center justify-center"
                >
                  <Handshake className="w-4 h-4 mr-2 text-amber-400" />
                  <span>预约闭门 Demo Day · 生态交流</span>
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
                  <span>成为企业设计伙伴 (Design Partner)</span>
                </button>
              </div>

              {/* Canonical Domain Share Pill */}
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
                <span className="text-slate-500">官方域名：</span>
                <button
                  onClick={() => copyToClipboard(SITE_CONFIG.canonicalOrigin, 'canonical')}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 transition-colors flex items-center font-mono"
                >
                  <code>{SITE_CONFIG.canonicalHost}</code>
                  {copiedLink === 'canonical' ? (
                    <Check className="w-3.5 h-3.5 ml-1.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 ml-1.5 text-slate-500" />
                  )}
                </button>
                <span className="text-slate-600">·</span>
                <span>公益免费 · 不收佣金 · 不运营基金</span>
              </div>
            </div>
          </div>

          {/* Community Focus Strip (No Fund / Capital Solicitation Metrics) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-amber-400 mb-1">联创匹配</div>
                <div className="text-xs text-slate-300 font-semibold">Co-Founder Matching</div>
                <div className="text-[11px] text-slate-500 mt-1">科研学者 × 工程与商业共创伙伴</div>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-cyan-400 mb-1">闭门 Demo Day</div>
                <div className="text-xs text-slate-300 font-semibold">Closed-Door Demos</div>
                <div className="text-[11px] text-slate-500 mt-1">小范围技术演示、同行评议与交流</div>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-emerald-400 mb-1">设计伙伴</div>
                <div className="text-xs text-slate-300 font-semibold">Design Partners</div>
                <div className="text-[11px] text-slate-500 mt-1">校友企业真实场景沙盒试用与反馈</div>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
                <div className="text-2xl font-black text-purple-400 mb-1">导师智库</div>
                <div className="text-xs text-slate-300 font-semibold">Alumni Mentorship</div>
                <div className="text-[11px] text-slate-500 mt-1">连续创业者、教授与法务合规公益辅导</div>
              </div>
            </div>
          </div>
        </section>

        {/* Trinity Ecosystem Section */}
        <section className="py-16 bg-[#070e22]/90 border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Trinity · 校友生态三位一体
              </span>
              <h2 className="text-3xl font-bold text-white mt-3 mb-4">
                校友讯 · 校友荐 · 校友创
              </h2>
              <p className="text-slate-400 text-sm">
                Alumni Signal · Alumni Vouch · Alumni Foundry — 从前沿科技信息洞察、校友信任内推协作，到早期创业共创与社区资源支持。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pillar 1: Alumni Signal */}
              <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-cyan-500/40 transition-all">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wide">信息与洞察</span>
                  <span className="text-xs text-slate-500">alumnisignal.org</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">校友讯 · Alumni Signal</h3>
                <p className="text-xs text-cyan-300/80 font-medium mb-3">学人明辨 · 鉴往知来</p>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  中英双语每日 AI 早报与深度科技观察。聚焦安全合规、物理 AI、大模型与科研前沿，坚持一手信源与独立判断。
                </p>
                <a
                  href={SITE_CONFIG.trinity.signal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>访问 alumnisignal.org</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              {/* Pillar 2: Alumni Vouch */}
              <div className="glass-card p-6 rounded-2xl border border-slate-800 relative group hover:border-emerald-500/40 transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">人才与举荐</span>
                  <span className="text-xs text-slate-500">alumnivouch.org</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">校友荐 · Alumni Vouch</h3>
                <p className="text-xs text-emerald-300/80 font-medium mb-3">有校友具名，才叫举荐</p>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  非营利校友具名内推与职业互助协作网络。基于真实经历佐证与声誉互信，减少无效海投，让优秀校友彼此看见。
                </p>
                <a
                  href={SITE_CONFIG.trinity.vouch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>访问 alumnivouch.org</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>

              {/* Pillar 3: Alumni Foundry */}
              <div className="glass-card p-6 rounded-2xl border-2 border-amber-500/50 bg-amber-500/[0.04] relative group hover:border-amber-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                  <Rocket className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">创业与共创</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    当前站点
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{SITE_CONFIG.brandFull}</h3>
                <p className="text-xs text-amber-300 font-medium mb-3">{SITE_CONFIG.sloganZh}</p>
                <p className="text-slate-300 text-xs leading-relaxed mb-6">
                  校友创业者公益共创社区与资源协作网络。提供联创匹配、闭门 Demo Day、资深导师辅导、企业设计伙伴与社区引荐支持。
                </p>
                <div className="inline-flex items-center text-xs font-semibold text-amber-400 font-mono">
                  <span>{SITE_CONFIG.canonicalHost}</span>
                  <Sparkles className="w-3.5 h-3.5 ml-1.5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core 4 Community Programs */}
        <section id="core-pillars" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Community Programs · 四大公益共创模块
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-4">
              实用、透明、同行互助的校友创业社区
            </h2>
            <p className="text-slate-400 text-sm">
              聚焦早期创业者最真实的四大需求：闭门 Demo 交流、联创与经验共享、首批设计伙伴试用、资深校友公益辅导。
            </p>
          </div>

          {/* Tab Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 max-w-4xl mx-auto mb-12">
            <button
              onClick={() => setActiveTab('demoday')}
              className={`flex-1 min-w-[150px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'demoday'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Handshake className="w-4 h-4" />
              <span>闭门 Demo Day 与社区引荐</span>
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
              <span>联创匹配与同频圈</span>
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
              <span>企业设计伙伴 (DP)</span>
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
              <span>校友导师与顾问智库</span>
            </button>
          </div>

          {/* Tab 1: Closed-Door Demo Day & Warm Introductions */}
          {activeTab === 'demoday' && (
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-amber-500/30">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                    <span>小范围闭门产品演示 · 同行评议与生态引荐</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    闭门 Demo Day：展示真实原型，获得直白反馈与温暖引荐
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    每期邀请 3~5 支高校校友早期团队，面向经过实名审核的校友技术专家、资深创业者、企业业务负责人及独立行业生态伙伴，进行 15 分钟产品演示与坦诚 Q&A。社区协助促成会后的双边交流与资源引荐，一切潜在合作由参与方在社区外独立自主判断与推进。
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white">聚焦技术与产品本质</h4>
                        <p className="text-[11px] text-slate-400">不搞浮夸包装，直接拆解技术可行性、客户痛点与落地路径。</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white">社区公益引荐机制</h4>
                        <p className="text-[11px] text-slate-400">基于双方双向同意的 Warm Intro，连接导师、客户与独立生态伙伴。</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white">尊重保密与知识产权</h4>
                        <p className="text-[11px] text-slate-400">闭门场次实行实名邀请制与社区保密自律约定，保护未公开研发成果。</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-white">纯公益零中介费</h4>
                        <p className="text-[11px] text-slate-400">社区不运营基金、不抽佣、不参与交易，保持纯粹的校友互助立场。</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-4">
                    <button
                      onClick={() => {
                        setModalType('founder');
                        setShowSubmitModal(true);
                        setSubmissionSuccess(false);
                      }}
                      className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-all shadow-lg shadow-amber-500/20"
                    >
                      创始人报名下期 Demo Day
                    </button>
                    <button
                      onClick={() => {
                        setModalType('connector');
                        setShowSubmitModal(true);
                        setSubmissionSuccess(false);
                      }}
                      className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition-all"
                    >
                      校友 / 生态伙伴预约观摩席
                    </button>
                  </div>
                </div>

                {/* Next Demo Day Info Card */}
                <div className="lg:col-span-5">
                  <div className="bg-[#070e22] border border-amber-500/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                      <div className="flex items-center space-x-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                        <h4 className="text-sm font-bold text-white">校友创闭门 Demo Day 征集中</h4>
                      </div>
                      <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        硅谷线下 / 线上同步
                      </span>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                        <span className="text-slate-400 flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1 text-slate-500" /> 举办节奏
                        </span>
                        <span className="font-semibold text-slate-200">季度专题闭门交流</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                        <span className="text-slate-400 flex items-center">
                          <Compass className="w-3.5 h-3.5 mr-1 text-slate-500" /> 重点主题
                        </span>
                        <span className="font-semibold text-amber-300">Physical AI · 安全智能体 · 硬科技</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                        <span className="text-slate-400 flex items-center">
                          <Users className="w-3.5 h-3.5 mr-1 text-slate-500" /> 交流规模
                        </span>
                        <span className="font-semibold text-slate-200">3~5 支分享团队 / 小范围受邀席位</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-800/60">
                        <span className="text-slate-400 flex items-center">
                          <Lock className="w-3.5 h-3.5 mr-1 text-slate-500" /> 参与机制
                        </span>
                        <span className="font-semibold text-emerald-400">实名校友审核 + 闭门保密自律</span>
                      </div>
                    </div>

                    <div className="mt-6 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                      <strong className="text-slate-200 block mb-1">公益社区声明：</strong>
                      Demo Day 为非营利技术交流与创业教育活动，不构成公开募资（General Solicitation）、证券要约或投资建议。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Founder Matching & Co-Builder Circle */}
          {activeTab === 'founders' && (
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-cyan-500/30">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30">
                  <span>平等对话的共创战友 · Co-Builder Circle</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  创始人同频圈与联创匹配：同行者彼此照亮
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  早期创业最难的往往不是想法，而是找到互补的联合创始人与能说真话的同行者。在这里，正在一线搭建产品的 CEO、CTO 与科研学者围绕真实难题展开小范围复盘：技术选型、供应链避坑、跨境合规、早期组织搭建与资源共享。
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                      <Users className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">联创与核心伙伴匹配</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      帮助技术研究者对接熟悉产品与商业化的共创伙伴，并联动{' '}
                      <a
                        href={SITE_CONFIG.trinity.vouch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-300 hover:underline"
                      >
                        校友荐 (Alumni Vouch)
                      </a>{' '}
                      支持核心工程师推荐。
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">工程与资源经验共享</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      分享开源工具链、云端创业扶持额度申请、算力选型与硬件打样经验，少走弯路、降低试错成本。
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3">
                      <Shield className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">创业合规与实战复盘</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      围绕美国公司设立、税务合规、数据隐私与 AI 安全边界等主题，定期组织公益专题分享与问答。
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
                    加入创始人同频圈 · 登记共创需求
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Design Partners */}
          {activeTab === 'design-partners' && (
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-emerald-500/30">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                  <span>跨过冷启动 · 从真实业务反馈打磨产品</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  企业设计伙伴计划（Design Partners）：链接首批真实试用场景
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  对早期科技团队而言，高质量的真实业务场景与直言不讳的工程反馈至关重要。校友创（Alumni Foundry）邀请在科技企业担任技术与业务负责人的校友作为早期 Design Partner，在可控沙盒环境中评估新工具并给出落地建议。
                </p>

                <div className="p-6 rounded-2xl bg-[#070e22] border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h4 className="text-sm font-bold text-white">Design Partner 协作路径</h4>
                    <span className="text-xs text-emerald-400 font-mono">社区牵线 · 双方自主推进</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">01. 场景需求对齐</span>
                      <p className="text-slate-400">企业校友梳理内部工具效率、Agent 安全或自动化痛点。</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">02. 双向引荐交流</span>
                      <p className="text-slate-400">社区引荐匹配的校友初创团队，双方独立讨论试用边界。</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">03. 沙盒 POC 反馈</span>
                      <p className="text-slate-400">通过小范围试点验证核心指标，快速迭代产品可靠性。</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-1">04. 技术实践分享</span>
                      <p className="text-slate-400">经双方同意，可在《校友讯》分享开源与工程落地经验。</p>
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
                    申请成为企业设计伙伴 (Design Partner)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Mentors & Advisory Network */}
          {activeTab === 'advisors' && (
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-purple-500/30">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-500/30">
                  <span>薪火相传 · 资深校友公益辅导</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  资深校友导师与顾问智库（Mentors &amp; Advisors）
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  汇聚在学术研究、工程架构、企业管理与法律合规领域拥有长期积累的校友前辈，以志愿 Office Hours 和闭门技术评议的形式，为早期校友创始人提供客观、务实的建议与同行支持。
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {ADVISORS.map((adv, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-white">{adv.name}</span>
                        <span className="text-[10px] font-semibold bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                          {adv.badge}
                        </span>
                      </div>
                      <div className="text-xs text-amber-400 font-medium mb-1.5">{adv.role}</div>
                      <div className="text-xs text-slate-300 mb-2">{adv.title}</div>
                      <div className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 mt-2">
                        <span className="text-slate-500">背景：</span>
                        {adv.pedigree}
                      </div>
                      <div className="text-[11px] text-purple-300/90 mt-1">
                        <span className="text-slate-500">辅导方向：</span>
                        {adv.focus}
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
                    预约导师 Office Hours · 或志愿加入智库
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Community Project Showcase (Sample Profiles, Non-Solicitation) */}
        <section id="showcase" className="py-20 bg-[#070e22]/70 border-t border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Community Showcase · 校友共创项目示例（脱敏档案）</span>
                </div>
                <h2 className="text-3xl font-bold text-white">
                  前沿科技共创方向与协作需求
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  以下为脱敏示例档案，展示社区重点关注的联创、设计伙伴与技术交流场景，不构成任何募资或证券推介。
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
                {[
                  ['all', `全部方向 (${SAMPLE_PROJECTS.length})`],
                  ['embodied', '具身智能 / 机器人'],
                  ['agent', 'Agentic AI'],
                  ['semiconductor', '硬科技 / 光电'],
                  ['bio', 'AI 医疗 / 生物'],
                  ['infra', '算力与基建'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setShowcaseFilter(key)}
                    className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                      showcaseFilter === key
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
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
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {proj.categoryLabel}
                      </span>
                      <span className="text-xs font-medium text-amber-400">
                        {proj.stage}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors mb-2">
                      {proj.name}
                    </h3>

                    <p className="text-xs text-slate-300 mb-4 leading-relaxed line-clamp-2">
                      {proj.tagline}
                    </p>

                    <div className="mb-4 space-y-1.5 text-xs">
                      <div className="flex items-center text-slate-400">
                        <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-amber-400 shrink-0" />
                        <span className="truncate">校友背景：{proj.schools.join(' / ')}</span>
                      </div>
                      <div className="flex items-center text-slate-400">
                        <Users className="w-3.5 h-3.5 mr-1.5 text-cyan-400 shrink-0" />
                        <span className="truncate">团队：{proj.founderNames}</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-4">
                      <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1 text-emerald-400" />
                        研发进展与社区诉求
                      </div>
                      <div className="text-xs text-slate-200">{proj.progress}</div>
                    </div>

                    <div className={`p-2 rounded-lg text-xs font-medium border text-center mb-4 ${proj.statusColor}`}>
                      {proj.status}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
                    >
                      查看技术亮点
                    </button>
                    <button
                      onClick={() => {
                        setModalType('connector');
                        setCFocusSector(`社区交流意向：${proj.name} (${proj.categoryLabel})`);
                        setShowSubmitModal(true);
                        setSubmissionSuccess(false);
                      }}
                      className="py-2 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors flex items-center"
                    >
                      <span>请求社区引荐</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nonprofit Governance & Community Principles */}
        <section className="py-16 bg-[#030712]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-amber-500/20 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Shield className="w-4 h-4" />
                    <span>非营利公益原则与社区边界声明</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    校友互信网络：非营利、重隐私、零中介撮合
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-2xl">
                    <strong>{SITE_CONFIG.brandFull}</strong> 为非营利公益校友创业社区与资源协作网络，专注于联创匹配、闭门 Demo Day、导师辅导、设计伙伴与社区资源引荐。本平台<strong>不设立、不管理也不推广任何投资基金或融资工具</strong>，不从事证券发行、公开募资（General Solicitation）或投融资居间业务；社区内的任何资源对接均基于双向自愿，后续交流由双方独立自主决定并自行承担尽调与合规责任。
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('[校友创 · Alumni Foundry] 社区联络与咨询')}`}
                    className="inline-flex items-center px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all shadow-sm"
                  >
                    <Mail className="w-4 h-4 mr-2 text-amber-400" />
                    <span>联系社区志愿者团队</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#02050e] border-t border-slate-800/80 py-14 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center space-x-3">
                <BrandMark className="w-9 h-9 rounded-lg shrink-0" />
                <div>
                  <div className="text-base font-bold text-white">{SITE_CONFIG.brandFull}</div>
                  <div className="text-[11px] text-amber-300/90">
                    {SITE_CONFIG.sloganZh} · {SITE_CONFIG.sloganEn}
                  </div>
                </div>
              </div>
              <div className="text-slate-300 text-xs leading-relaxed space-y-1 pt-1">
                <p>由 ZJUAA NC × NACUAA 联合支持</p>
                <p>
                  <a
                    href="https://viaiforgood.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300/90 hover:underline"
                  >
                    VI AI for Good Foundation (501(c)(3))
                  </a>{' '}
                  提供公益运营与技术支持
                </p>
              </div>
              <div className="text-slate-500 text-[11px] pt-1 space-y-1">
                <div>
                  联络邮箱：
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-amber-400 hover:underline"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                  <span className="mx-1.5 text-slate-700">·</span>
                  备用：
                  <a
                    href={`mailto:${SITE_CONFIG.backupEmail}`}
                    className="text-slate-400 hover:text-slate-200 hover:underline"
                  >
                    {SITE_CONFIG.backupEmail}
                  </a>
                </div>
                <div>
                  微信公众号：<span className="text-slate-300 font-mono">{SITE_CONFIG.wechatOfficialAccount}</span>
                </div>
              </div>
            </div>

            {/* Col 1: Trinity */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                Trinity · 校友生态
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a
                    href={SITE_CONFIG.trinity.signal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-300 transition-colors"
                  >
                    校友讯 · Alumni Signal
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.trinity.vouch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300 transition-colors"
                  >
                    校友荐 · Alumni Vouch
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.trinity.foundry.url} className="text-amber-300 font-semibold">
                    校友创 · Alumni Foundry
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 2: Community Programs */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                社区参与通道
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button
                    onClick={() => {
                      setModalType('founder');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    创始人 / 联创登记
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setModalType('connector');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    闭门 Demo Day 预约
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setModalType('partner');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    企业设计伙伴申请
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setModalType('advisor');
                      setShowSubmitModal(true);
                      setSubmissionSuccess(false);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    校友导师智库联络
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Domain */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
                官方入口
              </h4>
              <ul className="space-y-2 font-mono text-slate-400 text-[11px]">
                <li>
                  <a href={SITE_CONFIG.canonicalOrigin} className="text-amber-300 hover:underline">
                    {SITE_CONFIG.canonicalHost}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.trinity.signal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-300 transition-colors"
                  >
                    alumnisignal.org
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.trinity.vouch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300 transition-colors"
                  >
                    alumnivouch.org
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
            <div>
              © 2026 {SITE_CONFIG.brandFull}. Trinity: 校友讯 · 校友荐 · 校友创
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span>非营利公益社区</span>
              <span>·</span>
              <span>不运营基金 / 非公开募资</span>
              <span>·</span>
              <span>双向自愿引荐</span>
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
              aria-label="关闭弹窗"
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
                <span className="text-slate-400 block mb-1">当前社区协作重点</span>
                <span className="text-sm font-bold text-amber-400">{selectedProject.collabNeed}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">当前社区状态</span>
                <span className="text-xs font-semibold text-emerald-400">{selectedProject.status}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6 text-xs">
              <div>
                <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                  <GraduationCap className="w-4 h-4 mr-1 text-amber-400" />
                  核心团队校友背景
                </h4>
                <p className="text-slate-400">
                  {selectedProject.founderNames}（{selectedProject.schools.join(' / ')}）
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                  <Zap className="w-4 h-4 mr-1 text-cyan-400" />
                  技术亮点与研发方向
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
                  当前验证进展
                </h4>
                <p className="text-slate-300">{selectedProject.progress}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setModalType('connector');
                  setCFocusSector(`请求社区引荐交流：${selectedProject.name}`);
                  setShowSubmitModal(true);
                  setSubmissionSuccess(false);
                }}
                className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center"
              >
                <Handshake className="w-3.5 h-3.5 mr-1.5" />
                <span>请求社区双向引荐交流</span>
              </button>
              {selectedProject.needDesignPartner && (
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setModalType('partner');
                    setDpNeed(`申请与 ${selectedProject.name} 探讨设计伙伴沙盒试用`);
                    setShowSubmitModal(true);
                    setSubmissionSuccess(false);
                  }}
                  className="py-3 px-4 rounded-xl bg-cyan-900/50 hover:bg-cyan-800/50 text-cyan-200 border border-cyan-700/50 font-semibold text-xs transition-colors"
                >
                  申请成为该方向设计伙伴
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Community Intake Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#070e22] border border-amber-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowSubmitModal(false)}
              aria-label="关闭弹窗"
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Track Switches */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3 mb-6">
              {[
                ['founder', '创始人 / 联创'],
                ['connector', '生态伙伴 / Demo Day'],
                ['partner', '企业设计伙伴'],
                ['advisor', '导师智库'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => {
                    setModalType(key as 'founder' | 'connector' | 'partner' | 'advisor');
                    setSubmissionSuccess(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    modalType === key ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Confirmation State */}
            {submissionSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/40">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-2xl font-bold text-white">登记信息已生成</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  参考编号：<span className="font-mono text-amber-400 font-bold">{submittedRefId}</span>。
                  请点击下方按钮通过邮件直接发送给校友创社区志愿者团队，或关注微信公众号{' '}
                  <span className="text-amber-300 font-mono">{SITE_CONFIG.wechatOfficialAccount}</span> 备注编号联系。
                </p>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 text-left space-y-1">
                  <div>• 社区联络邮箱：{SITE_CONFIG.contactEmail}（备用：{SITE_CONFIG.backupEmail}）</div>
                  <div>• 微信公众号：{SITE_CONFIG.wechatOfficialAccount}</div>
                  <div>• 校友创为非营利公益社区，不运营基金且不收取任何费用。</div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={submittedMailto}
                    className="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors inline-flex items-center justify-center"
                  >
                    <Mail className="w-4 h-4 mr-1.5" />
                    一键通过邮件发送登记表
                  </a>
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors"
                  >
                    关闭
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Form 1: Founder / Co-Founder */}
                {modalType === 'founder' && (
                  <form onSubmit={handleFounderSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">创始人与联创社区登记</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        申请加入校友创共创圈、匹配联合创始人、对接设计伙伴或报名闭门 Demo Day
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">您的姓名 *</label>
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
                        <label className="block text-slate-300 font-medium mb-1">项目 / 团队名称 *</label>
                        <input
                          type="text"
                          required
                          value={fProjectName}
                          onChange={(e) => setFProjectName(e.target.value)}
                          placeholder="例如：OmniActuate（可填筹备中）"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">技术方向 *</label>
                        <select
                          value={fCategory}
                          onChange={(e) => setFCategory(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>具身智能 / 物理 AI / 机器人</option>
                          <option>Agentic AI / 智能体与安全</option>
                          <option>AI 基础设施 / 算力与工具链</option>
                          <option>AI 医疗 / 生物计算</option>
                          <option>硬科技硬件 / 芯片光电</option>
                          <option>其他科技创新方向</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">当前研发阶段</label>
                        <select
                          value={fStage}
                          onChange={(e) => setFStage(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>想法与原型阶段</option>
                          <option>开源 / 实验室验证阶段</option>
                          <option>早期产品与试点阶段</option>
                          <option>成长与规模落地阶段</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">主要社区协作诉求</label>
                        <input
                          type="text"
                          value={fNeed}
                          onChange={(e) => setFNeed(e.target.value)}
                          placeholder="联创匹配 / 导师交流 / 设计伙伴"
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
                          placeholder="founder@example.com"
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
                          placeholder="方便社区志愿者实名联络"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">产品方向与共创需求简介 *</label>
                      <textarea
                        required
                        rows={3}
                        value={fSummary}
                        onChange={(e) => setFSummary(e.target.value)}
                        placeholder="请简述您在解决什么技术/行业问题，以及希望在社区获得的帮助（请勿粘贴敏感机密数据）..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">官网 / GitHub / 公开介绍链接（选填）</label>
                      <input
                        type="text"
                        value={fIntroUrl}
                        onChange={(e) => setFIntroUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="joinDemoCheck"
                        checked={fJoinDemoDay}
                        onChange={(e) => setFJoinDemoDay(e.target.checked)}
                        className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                      />
                      <label htmlFor="joinDemoCheck" className="text-[11px] text-slate-300">
                        希望受邀参加下一期校友创闭门 Demo Day 产品演示与技术交流
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                    >
                      生成登记表并联系社区
                    </button>
                  </form>
                )}

                {/* Form 2: Ecosystem Connector / Demo Day Attendee */}
                {modalType === 'connector' && (
                  <form onSubmit={handleConnectorSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">生态伙伴与闭门 Demo Day 预约</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        面向愿意提供行业洞见、技术评议与温暖引荐的资深校友、企业管理者与独立生态伙伴
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">您的姓名 *</label>
                        <input
                          type="text"
                          required
                          value={cName}
                          onChange={(e) => setCName(e.target.value)}
                          placeholder="例如：张校友"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">所在机构 / 公司 *</label>
                        <input
                          type="text"
                          required
                          value={cOrg}
                          onChange={(e) => setCOrg(e.target.value)}
                          placeholder="企业 / 实验室 / 创业团队 / 独立校友"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">社区角色 *</label>
                        <select
                          value={cRole}
                          onChange={(e) => setCRole(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option>行业资深从业者 / 创业校友</option>
                          <option>高校学者 / 技术评议志愿者</option>
                          <option>产业生态伙伴 / 孵化加速器联络人</option>
                          <option>独立行业观察者 / 校友引荐人</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">母校 / 校友背景</label>
                        <input
                          type="text"
                          value={cSchools}
                          onChange={(e) => setCSchools(e.target.value)}
                          placeholder="例如：斯坦福、浙大、北大"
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
                          value={cEmail}
                          onChange={(e) => setCEmail(e.target.value)}
                          placeholder="name@organization.com"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">微信 ID *</label>
                        <input
                          type="text"
                          required
                          value={cWeChat}
                          onChange={(e) => setCWeChat(e.target.value)}
                          placeholder="微信号"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">关注的技术领域或交流意向</label>
                      <input
                        type="text"
                        value={cFocusSector}
                        onChange={(e) => setCFocusSector(e.target.value)}
                        placeholder="例如：具身智能、安全智能体、开源工具链"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="attendDemoCheck"
                        checked={cAttendDemoDay}
                        onChange={(e) => setCAttendDemoDay(e.target.checked)}
                        className="rounded border-slate-700 text-amber-500 focus:ring-amber-500"
                      />
                      <label htmlFor="attendDemoCheck" className="text-[11px] text-slate-300">
                        愿意遵守闭门 Demo Day 社区保密自律准则并基于双向同意开展交流
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                    >
                      提交闭门交流预约
                    </button>
                  </form>
                )}

                {/* Form 3: Design Partner */}
                {modalType === 'partner' && (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">申请成为企业设计伙伴 (Design Partner)</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        面向企业技术与业务负责人，与校友初创团队共建真实场景 POC 与产品反馈
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-medium mb-1">企业名称 *</label>
                        <input
                          type="text"
                          required
                          value={dpCompany}
                          onChange={(e) => setDpCompany(e.target.value)}
                          placeholder="例如：某科技企业 / 制造业研发中心"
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
                          placeholder="例如：李校友 (VP of Engineering)"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">企业内部场景需求 / 期望评估的技术方向 *</label>
                      <textarea
                        required
                        rows={3}
                        value={dpNeed}
                        onChange={(e) => setDpNeed(e.target.value)}
                        placeholder="例如：探索工业机器人质检试点，或评估企业内部安全智能体编排工具..."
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
                        placeholder="tech@company.com"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-cyan-500/20"
                    >
                      提交设计伙伴联络申请
                    </button>
                  </form>
                )}

                {/* Form 4: Advisor / Mentor */}
                {modalType === 'advisor' && (
                  <form onSubmit={handleAdvisorSubmit} className="space-y-4 text-xs">
                    <div>
                      <h3 className="text-xl font-bold text-white">校友导师智库：预约辅导与志愿加入</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        预约资深校友导师 1-on-1 公益交流，或自荐成为社区志愿导师
                      </p>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">您的姓名与背景 *</label>
                      <input
                        type="text"
                        required
                        value={advName}
                        onChange={(e) => setAdvName(e.target.value)}
                        placeholder="姓名 / 母校 / 现任机构"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">申请意向 *</label>
                      <select
                        value={advIntent}
                        onChange={(e) => setAdvIntent(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      >
                        <option>我是创始人，申请导师闭门交流 (Office Hours)</option>
                        <option>我是创始人，申请技术路线同行评议</option>
                        <option>我是创始人，申请创业合规与治理科普交流</option>
                        <option>我是资深专家 / 连续创业校友，志愿加入导师智库</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">详细议题 / 简介 *</label>
                      <textarea
                        rows={3}
                        required
                        value={advDetail}
                        onChange={(e) => setAdvDetail(e.target.value)}
                        placeholder="请简述希望探讨的问题或您可提供的公益辅导方向..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-medium mb-1">联系方式 (微信 / 邮箱) *</label>
                      <input
                        type="text"
                        required
                        value={advContact}
                        onChange={(e) => setAdvContact(e.target.value)}
                        placeholder="WeChat ID / Email"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-purple-400 hover:bg-purple-300 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-purple-500/20"
                    >
                      提交导师智库联络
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
