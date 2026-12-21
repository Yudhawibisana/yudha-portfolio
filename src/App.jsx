
import { useEffect, useState, useRef } from 'react'
import profileImg from './assets/Ydha_foto.png'
import './App.css'

// Spotlight hover helper for subtle cursor-following radial glow on cards
function handleCardSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

const heroRoles = [
  'Fullstack Web Developer',
  'IT Support & Jaringan',
  'Laravel & React Builder',
]

const projectCategories = ['Semua', 'Tugas Akhir', 'Aplikasi Web', 'Proyek Magang']

// Reveal wrapper component
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let timerId
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timerId = setTimeout(() => el.classList.add('visible'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timerId) clearTimeout(timerId)
    }
  }, [delay])
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

const navItems = [
  ['about', 'Tentang Saya'],
  ['skills', 'Keahlian'],
  ['projects', 'Proyek'],
  ['experience', 'Pengalaman'],
  ['education', 'Pendidikan'],
  ['certificates', 'Sertifikat'],
  ['contact', 'Kontak'],
]

const techSkills = [
  { name: 'Laravel', logo: '/tech/laravel.svg' },
  { name: 'PHP', logo: '/tech/php.svg' },
  { name: 'JavaScript', logo: '/tech/javascript.svg' },
  { name: 'React.js', logo: '/tech/react.svg' },
  { name: 'Python', logo: '/tech/python.svg' },
  { name: 'MySQL', logo: '/tech/mysql.svg' },
  { name: 'Git', logo: '/tech/git.svg' },
  { name: 'HTML5', logo: '/tech/html5.svg' },
  { name: 'CSS3', logo: '/tech/css.svg' },
]

const skillGroups = [
  {
    title: 'Pengembangan Web',
    subtitle: 'Pengembangan aplikasi dan website',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    items: [
      { name: 'Laravel' },
      { name: 'PHP' },
      { name: 'JavaScript' },
      { name: 'React.js' },
      { name: 'Python' },
    ],
  },
  {
    title: 'Database & Tools',
    subtitle: 'Pengelolaan data dan alat pengembangan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    items: [
      { name: 'MySQL' },
      { name: 'Git' },
    ],
  },
  {
    title: 'Dukungan TI & Jaringan',
    subtitle: 'Pemeliharaan perangkat dan infrastruktur',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
        <path d="M12 12V8" />
      </svg>
    ),
    items: [
      { name: 'Troubleshooting Perangkat' },
      { name: 'Instalasi Windows' },
      { name: 'Jaringan Komputer' },
      { name: 'Konfigurasi CCTV & NVR' },
      { name: 'Perakitan & Upgrade Hardware' },
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'LiterasiID',
    type: 'Tugas Akhir',
    description:
      'Merancang dan mengembangkan aplikasi ujian literasi digital untuk siswa sekolah dasar menggunakan Laravel. Menerapkan algoritma Fisher-Yates untuk mengacak urutan soal serta mengintegrasikan Electron.js untuk mendukung pelaksanaan ujian melalui aplikasi desktop.',
    tech: ['Laravel', 'MySQL', 'JavaScript', 'Electron.js'],
  },
  {
    number: '02',
    title: 'Study Group Platform',
    type: 'Aplikasi Web',
    description:
      'Mengembangkan platform berbasis web yang membantu mahasiswa menemukan dan bergabung dengan kelompok belajar sesuai minat pembelajaran. Platform ini memudahkan mahasiswa mencari teman belajar dan berkolaborasi dalam kegiatan akademik.',
    tech: ['Laravel', 'PHP', 'JavaScript', 'MySQL'],
  },
  {
    number: '03',
    title: 'Website Manajemen Perpustakaan',
    type: 'Aplikasi Web',
    description:
      'Mengembangkan sistem manajemen perpustakaan berbasis web untuk mendukung pengelolaan informasi perpustakaan dan data buku melalui satu platform terpusat.',
    tech: ['Laravel', 'PHP', 'JavaScript', 'MySQL'],
  },
  {
    number: '04',
    title: 'Website Absensi Karyawan',
    type: 'Proyek Magang',
    description:
      'Berkontribusi dalam pengembangan website absensi karyawan menggunakan Laravel, termasuk pengerjaan fitur aplikasi dan pengelolaan data.',
    tech: ['Laravel', 'PHP', 'MySQL'],
  },
]

const experiences = [
  {
    category: 'Freelance',
    tone: 'emerald',
    period: 'Januari 2026 – November 2026',
    duration: '11 Bulan',
    role: 'IT Support',
    company: 'PT Global Alfa Solusindo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    description:
      'Melakukan staging dan konfigurasi CCTV ke NVR, termasuk penggantian HDD pada perangkat NVR. Menangani persiapan laptop dan PC dalam jumlah besar untuk berbagai perusahaan, termasuk penggantian RAM pada laptop.',
    highlights: ['Staging CCTV & NVR', 'Penggantian HDD & RAM', 'Setup Laptop & PC'],
  },
  {
    category: 'Magang',
    tone: 'sky',
    period: 'Maret – Agustus 2025',
    duration: '6 Bulan',
    role: 'Fullstack Developer',
    company: 'PT Winnicode Garuda Teknologi',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    description:
      'Mengembangkan website absensi karyawan berbasis web menggunakan Laravel. Terlibat dalam pengembangan fitur aplikasi, pembuatan dan pengelolaan basis data, serta implementasi fungsi pada sisi frontend dan backend untuk mendukung proses pencatatan kehadiran karyawan.',
    highlights: ['Laravel Fullstack', 'Basis Data & Backend', 'Website Absensi'],
  },
  {
    category: 'Organisasi',
    tone: 'indigo',
    period: 'Oktober 2024 – 2025',
    duration: '1 Tahun',
    role: 'Anggota PSDM',
    company: 'Himpunan Mahasiswa Informatika',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    description:
      'Terlibat dalam kegiatan pengembangan sumber daya mahasiswa, pelaksanaan program kerja organisasi, serta kegiatan internal untuk meningkatkan kemampuan dan mempererat hubungan antaranggota.',
    highlights: ['Pengembangan SDM', 'Program Kerja', 'Kolaborasi Internal'],
  },
]

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yudha-wibisana/',
    className: 'linkedin',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"
        />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/6285899557426',
    className: 'whatsapp',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.35.14 11.93c0 2.1.55 4.16 1.6 5.97L.04 24l6.25-1.64a11.94 11.94 0 0 0 5.78 1.47h.01c6.58 0 11.94-5.35 11.94-11.93 0-3.19-1.24-6.18-3.5-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.89-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.91 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"
        />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/xyudh19_/',
    className: 'instagram',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
        />
      </svg>
    ),
  },
]

const certificates = [
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    description: 'Jaringan Komputer dan Dasar-Dasar Teknologi Informasi',
    logo: '/certificates/Cisco.png',
    file: '/certificates/CCNA-_Introduction_to_Networks_certificate_Yudha-Wibisana.pdf',
  },
  {
    title: 'Sertifikat PHKM',
    issuer: 'Universitas Mercu Buana',
    description: 'Sertifikat Partisipasi',
    logo: '/certificates/Logo-Umb.png',
    file: '/certificates/PHKM_YUDHA.pdf',
  },
   {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google – Coursera',
    description: 'Fundamental data analytics, pengenalan data, dan proses analisis data.',
    logo: '/certificates/Cousera.png',
    file: '/certificates/Sert-Coursera+YudhaWibisana.pdf',
  },
  {
    title: 'Sertifikat Magang Fullstack Developer',
    issuer: 'PT Winnicode Garuda Teknologi',
    description: 'Pengalaman magang dalam pengembangan website absensi karyawan berbasis Laravel',
    logo: '/certificates/winni-logo.jpg',
    file: '/certificates/Magang.pdf',
  },
   {
    title: 'Data Quest',
    issuer: 'Universitas Mercu Buana',
    description: 'Pelatihan dan pengembangan keterampilan di bidang data.',
    logo: '/certificates/Logo-Umb.png',
    file: '/certificates/DataQuest.pdf',
  },
  {
    title: 'AI Fundamentals',
    issuer: 'Data Camp',
    description: 'Pengenalan dasar kecerdasan buatan (Artificial Intelligence), konsep, dan penerapannya.',
    logo: '/certificates/datacamp.png',
    file: '/certificates/AiFundamentals-Yudha.pdf',
  },
]

function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
          title={social.name}
          className={social.className}
        >
          {social.icon}
        </a>
      ))}
    </div>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState(() => {
    const path = window.location.pathname.replace('/', '')
    return path && navItems.some(([secId]) => secId === path) ? path : 'about'
  })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [projectFilter, setProjectFilter] = useState('Semua')
  const [previewCert, setPreviewCert] = useState(null)
  const [copiedKey, setCopiedKey] = useState('')
  const headerRef = useRef(null)
  const copyTimerRef = useRef(null)
  const isManualNavRef = useRef(false)
  const manualNavTimerRef = useRef(null)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    if (savedTheme) {
      return savedTheme
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'))
  }

  const scrollToSection = (id, smooth = true) => {
    if (id === 'about') {
      window.scrollTo({
        top: 0,
        behavior: smooth ? 'smooth' : 'auto',
      })
      return
    }

    const el = document.getElementById(id)
    if (el) {
      const headerOffset = window.innerWidth <= 768 ? 84 : 118
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: smooth ? 'smooth' : 'auto',
      })
    }
  }

  const lockScrollSpy = (durationMs = 650) => {
    isManualNavRef.current = true
    if (manualNavTimerRef.current) clearTimeout(manualNavTimerRef.current)
    manualNavTimerRef.current = setTimeout(() => {
      isManualNavRef.current = false
    }, durationMs)
  }

  const navigateTo = (id) => {
    lockScrollSpy(700)
    setMobileMenuOpen(false)
    window.history.pushState('', '', `/${id}`)
    setActiveSection(id)
    scrollToSection(id, true)
  }

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const activeNavLabel = navItems.find(([id]) => id === activeSection)?.[1] || 'Tentang Saya'

  // Calm hero role rotator
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  // Certificate preview modal Escape & body scroll lock
  useEffect(() => {
    if (!previewCert) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewCert(null)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [previewCert])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedKey(key)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopiedKey(''), 2200)
  }

  const filteredProjects =
    projectFilter === 'Semua'
      ? projects
      : projects.filter((project) => project.type === projectFilter)

  useEffect(() => {
    // Handle initial load dengan path (misal /experience) tanpa #
    const path = window.location.pathname.replace('/', '')
    let initialScrollTimer
    if (path && navItems.some(([secId]) => secId === path)) {
      lockScrollSpy(350)
      initialScrollTimer = setTimeout(() => {
        scrollToSection(path, false)
      }, 80)
    }

    const handlePopState = () => {
      const nextPath = window.location.pathname.replace('/', '')
      const targetId = navItems.some(([secId]) => secId === nextPath) ? nextPath : 'about'
      lockScrollSpy(700)
      setActiveSection(targetId)
      scrollToSection(targetId, true)
    }

    window.addEventListener('popstate', handlePopState)

    const sections = document.querySelectorAll('main section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualNavRef.current) return
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          )

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-110px 0px -48% 0px',
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      window.removeEventListener('popstate', handlePopState)
      if (initialScrollTimer) clearTimeout(initialScrollTimer)
      if (manualNavTimerRef.current) clearTimeout(manualNavTimerRef.current)
    }
  }, [])

  // Sync URL pathname saat activeSection berubah dari scroll
  useEffect(() => {
    if (window.location.pathname !== `/${activeSection}`) {
      window.history.replaceState('', '', `/${activeSection}`)
    }
  }, [activeSection])

  // Track scroll progress bar & top/bottom section edges
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      setScrollProgress(progress)
      setIsScrolled(scrollTop > 24)

      if (!isManualNavRef.current) {
        if (scrollTop <= 40) {
          setActiveSection('about')
        } else if (docHeight > 0 && scrollTop >= docHeight - 30) {
          setActiveSection('contact')
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="page">
      <div className="ambient-bg" aria-hidden="true">
        <span className="ambient-orb ambient-orb-1" />
        <span className="ambient-orb ambient-orb-2" />
      </div>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <header className={`floating-header ${isScrolled ? 'scrolled' : ''}`} ref={headerRef}>
        <nav className="floating-nav" aria-label="Navigasi utama">
          <a
            href="/about"
            className="nav-brand"
            aria-label="Kembali ke atas"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('about')
            }}
          >
            <img src={profileImg} alt="Yudha Wibisana" className="nav-brand-photo" />
          </a>

          <div className="nav-mobile-center">
            <span className="nav-mobile-name">Yudha W.</span>
            <span className="nav-mobile-section">{activeNavLabel}</span>
          </div>

          <div className="nav-links">
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`/${id}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo(id)
                }}
                className={activeSection === id ? 'active' : ''}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
              title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-icon">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className={`nav-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        <div
          id="mobile-nav-menu"
          className={`mobile-menu-panel ${mobileMenuOpen ? 'open' : ''}`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="mobile-menu-grid">
            {navItems.map(([id, label], index) => (
              <a
                key={id}
                href={`/${id}`}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo(id)
                }}
                className={`${activeSection === id ? 'active' : ''} ${index === navItems.length - 1 ? 'mobile-menu-last' : ''}`.trim()}
              >
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="content">
        <section id="about" className="intro">
          <div className="hero-layout">
            <div className="hero-text">
              <p className="eyebrow">
                Halo, saya Yudha Wibisana, lulusan S1 Informatika dari
                Universitas Mercu Buana.
              </p>

              <h1>Pengembangan Web & Dukungan TI.</h1>

              <div className="hero-role-rotator" aria-live="polite">
                <span className="hero-role-dot" aria-hidden="true" />
                <span className="hero-role-prefix">Fokus saat ini:</span>
                <span key={heroRoles[roleIndex]} className="hero-role-text">
                  {heroRoles[roleIndex]}
                </span>
              </div>

              <div className="prose">
                <p>
                  Saya memiliki ketertarikan pada bidang pengembangan web
                  dan dukungan teknologi informasi, serta senang mempelajari
                  hal baru dan mengembangkan solusi melalui teknologi.
                </p>

                <p>
                  Saat ini, saya terus mengasah kemampuan melalui berbagai
                  proyek dan pengalaman di bidang teknologi.
                </p>

                <p>
                  Di waktu luang, saya senang mencoba hal baru,
                  mengeksplorasi teknologi, dan mengembangkan ide menjadi
                  sesuatu yang bisa digunakan.
                </p>
              </div>

              <div className="tech-stack">
                <span className="tech-stack-label">
                  TEKNOLOGI & KEAHLIAN
                </span>

                <div className="tech-stack-list">
                  {techSkills.map((skill) => (
                    <div
                      className="tech-item"
                      key={skill.name}
                      title={skill.name}
                    >
                      <img
                        src={skill.logo}
                        alt={`Logo ${skill.name}`}
                        loading="lazy"
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-actions" aria-label="Aksi curriculum vitae">
                <span className="cv-actions-label">CURRICULUM VITAE</span>

                <a
                  href="/certificates/Cv_Yudha-Wibisana.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-action cv-action-view"
                >
                  <span className="cv-action-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <rect x="8" y="2" width="8" height="4" rx="1" />
                      <path d="M12 11v6" />
                      <path d="m9.5 14.5 2.5 2.5 2.5-2.5" />
                    </svg>
                  </span>
                  <span className="cv-action-copy">
                    <strong>Lihat CV</strong>
                    <small>Buka di tab baru</small>
                  </span>
                  <span className="cv-action-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="/certificates/Cv_Yudha-Wibisana.pdf"
                  download="Cv_Yudha-Wibisana.pdf"
                  className="cv-action cv-action-download"
                >
                  <span className="cv-action-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 21h14" />
                    </svg>
                  </span>
                  <span className="cv-action-copy">
                    <strong>Unduh CV</strong>
                    <small>Format PDF</small>
                  </span>
                </a>
              </div>

              <div className="hero-footer-actions">
                <SocialLinks />

                <a
                  href="/projects"
                  className="secondary-link"
                  onClick={(e) => {
                    e.preventDefault()
                    navigateTo('projects')
                  }}
                >
                  <span>Lihat Proyek Saya</span>
                  <span className="secondary-link-arrow" aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <aside className="hero-aside">
              <div className="hero-image">
                <img src={profileImg} alt="Yudha Wibisana" />
                <span className="photo-caption">Yudha Wibisana</span>
              </div>

              <div className="hero-highlights" aria-label="Ringkasan profil">
                <div className="hero-highlight-item">
                  <strong>S1</strong>
                  <span>Informatika · UMB</span>
                </div>
                <div className="hero-highlight-item">
                  <strong>3.66</strong>
                  <span>IPK / 4.00</span>
                </div>
              </div>
            </aside>
          </div>

          <div className="intro-bottom">
            <span>Berdomisili di Jakarta Pusat</span>

            <span className="availability">
              <span className="status-dot" />
              Telah mendapatkan magang
            </span>
          </div>
        </section>

        <section id="skills" className="block">
          <Reveal>
            <div className="section-heading">
              <span>01 / KEMAMPUAN</span>
              <h2>Keahlian</h2>
            </div>
          </Reveal>

          <div className="skill-groups">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 100}>
                <article className="skill-group spotlight-card" onMouseMove={handleCardSpotlight}>
                  <div className="skill-group-heading">
                    <span className="skill-group-icon">{group.icon}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.subtitle}</p>
                    </div>
                  </div>

                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <div className="skill-pill" key={skill.name}>
                        <span className="skill-pill-bullet" />
                        <span className="skill-pill-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="block">
          <Reveal>
            <div className="section-heading section-heading-row">
              <div>
                <span>02 / HASIL KARYA</span>
                <h2>Proyek</h2>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filter kategori proyek">
                {projectCategories.map((category) => {
                  const count =
                    category === 'Semua'
                      ? projects.length
                      : projects.filter((p) => p.type === category).length
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={projectFilter === category}
                      className={`filter-tab ${projectFilter === category ? 'active' : ''}`}
                      onClick={() => setProjectFilter(category)}
                    >
                      <span>{category}</span>
                      <span className="filter-tab-count">{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <div className="project-list">
            {filteredProjects.map((project, i) => (
              <article
                key={`${projectFilter}-${project.number}`}
                className="project-card spotlight-card project-card-enter"
                style={{ animationDelay: `${i * 60}ms` }}
                onMouseMove={handleCardSpotlight}
              >
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <p className="project-type">{project.type}</p>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="tags">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="block">
          <Reveal>
            <div className="section-heading">
              <span>03 / RIWAYAT KEGIATAN</span>
              <h2>Pengalaman</h2>
            </div>
          </Reveal>

          <div className="experience-list">
            {experiences.map((experience, i) => (
              <Reveal key={experience.company} delay={i * 100}>
                <article className={`experience-item experience-tone-${experience.tone}`}>
                  <div className="experience-timeline" aria-hidden="true">
                    <span className={`experience-node ${i === 0 ? 'experience-node-latest' : ''}`} />
                  </div>

                  <div className="experience-card spotlight-card" onMouseMove={handleCardSpotlight}>
                    <div className="experience-header">
                      <div className="experience-title-group">
                        <span className="experience-role-icon">{experience.icon}</span>
                        <div>
                          <h3>{experience.role}</h3>
                          <p className="company">{experience.company}</p>
                        </div>
                      </div>

                      <div className="experience-meta">
                        <span className="experience-category">
                          <span className="experience-category-dot" aria-hidden="true" />
                          {experience.category}
                        </span>
                        <div className="experience-period">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          <span>{experience.period}</span>
                          <span className="experience-duration">{experience.duration}</span>
                        </div>
                      </div>
                    </div>

                    <p className="experience-description">
                      {experience.description}
                    </p>

                    <ul className="experience-tags" aria-label="Fokus peran">
                      {experience.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="education" className="block">
          <Reveal>
            <div className="section-heading">
              <span>04 / LATAR BELAKANG</span>
              <h2>Pendidikan</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="education-card spotlight-card" onMouseMove={handleCardSpotlight}>
              <div className="education-info">
                <div className="education-logo">
                  <img
                    src="/certificates/Logo-Umb.png"
                    alt="Logo Universitas Mercu Buana"
                  />
                </div>

                <div className="education-text">
                  <span className="education-status">LULUS</span>
                  <h3>Sarjana Informatika (S1)</h3>
                  <p>Universitas Mercu Buana</p>
                </div>
              </div>

              <div className="education-detail">
                <span>IPK</span>
                <strong>
                  3.66 <small>/ 4.00</small>
                </strong>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="certificates" className="block">
          <Reveal>
            <div className="section-heading">
              <span>05 / SERTIFIKASI</span>
              <h2>Sertifikat</h2>
            </div>
          </Reveal>

          <div className="certificate-list">
            {certificates.map((certificate, i) => (
              <Reveal key={certificate.title} delay={i * 70}>
                <article className="certificate-card spotlight-card" onMouseMove={handleCardSpotlight}>
                  <div className="certificate-icon">
                    {certificate.logo ? (
                      <img
                        src={certificate.logo}
                        alt={`Logo ${certificate.issuer}`}
                      />
                    ) : (
                      <span>{certificate.icon}</span>
                    )}
                  </div>

                  <div className="certificate-content">
                    <h3>{certificate.title}</h3>
                    <p>{certificate.issuer}</p>
                    <span>{certificate.description}</span>

                    <div className="certificate-actions">
                      <a
                        href={certificate.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="certificate-button"
                        onClick={(e) => {
                          if (window.innerWidth > 768) {
                            e.preventDefault()
                            setPreviewCert(certificate)
                          }
                        }}
                      >
                        <span>Lihat Sertifikat ↗</span>
                      </a>

                      <a
                        href={certificate.file}
                        download
                        className="certificate-download"
                      >
                        <span>↓ Unduh</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <section id="contact" className="block contact spotlight-card" onMouseMove={handleCardSpotlight}>
            <span className="contact-eyebrow">
              PUNYA PROYEK ATAU PELUANG KERJA?
            </span>

            <h2>Mari Terhubung.</h2>

            <p>
              Saya terbuka untuk berdiskusi mengenai peluang kerja,
              kolaborasi, maupun hal lainnya yang berkaitan dengan teknologi.
            </p>

            <SocialLinks />

            <div className="contact-quick-actions">
              <button
                type="button"
                className={`quick-copy-btn ${copiedKey === 'wa' ? 'copied' : ''}`}
                onClick={() => handleCopyText('wa', '085899557426')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {copiedKey === 'wa' ? (
                    <polyline points="20 6 9 17 4 12" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </>
                  )}
                </svg>
                <span>
                  {copiedKey === 'wa' ? 'Nomor WA Tersalin!' : 'Salin No. WA (0858-9955-7426)'}
                </span>
              </button>

              <button
                type="button"
                className={`quick-copy-btn ${copiedKey === 'link' ? 'copied' : ''}`}
                onClick={() => handleCopyText('link', window.location.origin)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {copiedKey === 'link' ? (
                    <polyline points="20 6 9 17 4 12" />
                  ) : (
                    <>
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </>
                  )}
                </svg>
                <span>
                  {copiedKey === 'link' ? 'Link Portofolio Tersalin!' : 'Salin Link Portofolio'}
                </span>
              </button>
            </div>
          </section>
        </Reveal>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Yudha Wibisana</p>
          <button
            type="button"
            className="back-to-top"
            onClick={() => navigateTo('about')}
          >
            Kembali ke atas ↑
          </button>
        </footer>
      </main>

      {previewCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setPreviewCert(null)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-modal-title-wrap">
                <h3 id="cert-modal-title">{previewCert.title}</h3>
                <p>{previewCert.issuer}</p>
              </div>

              <div className="cert-modal-actions">
                <a
                  href={previewCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-btn cert-modal-btn-primary"
                >
                  Buka Tab Baru ↗
                </a>
                <a
                  href={previewCert.file}
                  download
                  className="cert-modal-btn"
                >
                  ↓ Unduh
                </a>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Tutup pratinjau sertifikat"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              <iframe
                src={previewCert.file}
                title={previewCert.title}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
