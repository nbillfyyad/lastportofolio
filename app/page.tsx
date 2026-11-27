"use client";

import React, { useState, useEffect, useRef, MouseEvent } from "react";
import Link from "next/link";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { FaTiktok } from "react-icons/fa6";
import {
  Globe,
  AtSign,
  Share2,
  Mail,
  ExternalLink,
  Code2,
  Terminal,
  Database,
  Layers,
  Sparkles,
  Clock,
  Send,
  X,
  Award,
  Trophy,
  ArrowUpRight,
  User,
  FolderGit2,
  MessageCircle,
  Hand,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROJECTS, ProjectItem } from "@/data/projects";

// Ganti dengan nomor WA kamu (format internasional tanpa + atau 0 di depan, contoh: 6281234567890)
const WHATSAPP_NUMBER = "6282111441770";
// Ganti dengan alamat Gmail tujuan kamu
const GMAIL_TARGET = "nbillfyyad28@gmail.com";
// Endpoint Formspree kamu
const FORMSPREE_URL = "https://formspree.io/f/xrpqdddl";

// Ganti dengan link sosial media kamu
const TIKTOK_URL = "https://www.tiktok.com/@si_snapcat?_r=1&_t=ZS-9BkUbJuxdG4";
const INSTAGRAM_URL = "https://www.instagram.com/nbillfyyad?fqnt=bGhsN29oZTJqaHpk";
const LINKEDIN_URL = "https://www.linkedin.com/in/nabil-fayyad-nahrul-ilmi-febriano-882373435?utm_source=share_via&utm_content=profile&utm_medium=member_android";

interface EducationItem {
  id: number;
  school: string;
  major: string;
  period: string;
  note: string;
  logoUrl?: string;
}

const EDUCATIONS: EducationItem[] = [
  {
    id: 1,
    school: "SMKS Bustanul Falah",
    major: "Computer and Network Engineering",
    period: "Graduated 2026",
    note: "Vocational High School (SMK)",
    logoUrl: "/bufa.png",
  },
  {
    id: 2,
    school: "SMKS Ibnu Sina",
    major: "Computer and Network Engineering",
    period: "Grade 10 (1st Year)",
    note: "Vocational High School (SMK)",
    logoUrl: "/ibsi.png",
  },
];

const CERTIFICATES = [
  {
    id: 1,
    title: "Sekolah Pasar Modal (SPM) — Basic, Intermediate & Advanced",
    issuer: "Bursa Efek Indonesia (IDX)",
    year: "2026",
    credentialUrl: "/spm 1.jpeg",
  },
  {
    id: 2,
    title: "Sekolah Pasar Modal (SPM) — Basic, Intermediate & Advanced",
    issuer: "Bursa Efek Indonesia (IDX",
    year: "2026",
    credentialUrl: "/spm 2.jpeg",
  },
];

const ACHIEVEMENTS = [
  {
    id: 1,
    title: "Certificate of Recognition",
    detail: "Earning high grades.",
    tag: "Learning & School",
    imageUrl: "/piagam1.jpeg",
  },
  {
    id: 2,
    title: "Certificate of Recognition",
    detail: "Earning high grades.",
    tag: "Learning & School",
    imageUrl: "/piagam2.jpeg",
  },
  {
    id: 3,
    title: "Certificate of Recognition",
    detail: "Earning high grades.",
    tag: "Learning & School",
    imageUrl: "/piagam3.jpeg",
  },
];

const EXPERIENCES = [
  {
    id: 1,
    role: "Founder & Operator",
    organization: "Nbill STORE",
    period: "2021 - 2024",
    description:
      "provides online sales services such as top-ups, games, PPOB, and the sale of online game accounts to the public.",
    tags: ["Retail", "Customer Service", "Freelancer", "Technology"],
  },
  {
    id: 2,
    role: "Store Crew, Graphic Designer, and service technician (field work experience)",
    organization: "Master Komputer",
    period: "July 2025 - November 2025",
    description:
      "Performing repairs, creating designs, and providing customer service to help customers find replacement parts for electronic devices.",
    tags: ["Operations", "Service", "Detail", "Customer Service", "Technology"],
  },
  {
    id: 3,
    role: "Store Crew (Internship)",
    organization: "KDS Genteng",
    period: "February 2026 - March 2026",
    description:
      "Provide services related to locating customer products, organizing and keeping products clean, and conducting inventory counts.",
    tags: [
      "customer service",
      "cleaning",
      "stock management",
      "inventory",
      "teamwork",
      "attention to detail",
    ],
  },
  {
    id: 4,
    role: "Store Crew",
    organization: "CV Joeragan Tas Cangaan",
    period: "May 2026 - October 2026",
    description:
      "Provide services related to locating customer products, organizing and keeping products clean, and conducting inventory counts.",
    tags: [
      "customer service",
      "cleaning",
      "stock management",
      "inventory",
      "teamwork",
      "attention to detail",
    ],
  },
];

interface CommentItem {
  id: string;
  author: string;
  text: string;
  time: string;
}

const FALLBACK_COMMENTS: CommentItem[] = [
  {
    id: "init-1",
    author: "Raka",
    text: "Tampilan dark glossy gray-nya kerasa clean dan responsif banget.",
    time: "Contoh",
  },
  {
    id: "init-2",
    author: "Dina",
    text: "Navigasi cepat ke bagian sertif, achiev, dan project-nya bikin gampang dicari.",
    time: "Contoh",
  },
  {
    id: "init-3",
    author: "Dimas",
    text: "Keren juga bisa langsung kirim pesan ke WhatsApp dan email.",
    time: "Contoh",
  },
];

const ROLES = [
  "Investor & Trader ",
  "Vibe coder",
  "Employee & Freelancer",
  "Gamer",
  "Graphic Designer",
  "Critical thinker",
  "Entrepreneur",
  "Junior Developer",
  "Web Development",
];

function smoothScrollToSection(
  e: MouseEvent<HTMLAnchorElement>,
  targetId: string
) {
  e.preventDefault();
  const cleanId = targetId.replace(/^#/, "");
  const targetEl = document.getElementById(cleanId);
  if (!targetEl) return;

  const navbarOffset = 88;
  const elementTop = targetEl.getBoundingClientRect().top + window.scrollY;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const destinationY = Math.min(maxScroll, Math.max(0, elementTop - navbarOffset));

  window.scrollTo({
    top: destinationY,
    behavior: "smooth",
  });
}

function formatCommentTime(createdAt?: Timestamp | null): string {
  if (!createdAt || typeof createdAt.toDate !== "function") return "Baru saja";
  const date = createdAt.toDate();
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function SchoolLogoBadge({
  logoUrl,
  schoolName,
}: {
  logoUrl?: string;
  schoolName: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-zinc-950/90 border border-zinc-800/90 flex items-center justify-center shrink-0 overflow-hidden">
      {logoUrl && !imgError ? (
        <img
          src={logoUrl}
          alt={`${schoolName} logo`}
          onError={() => setImgError(true)}
          className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
        />
      ) : (
        <GraduationCap className="w-6 h-6 text-zinc-300" />
      )}
    </div>
  );
}

function AquariusMeteorBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const aquariusNodes = [
      { x: 0.72, y: 0.22, r: 2.8, label: "Sadalmelik" },
      { x: 0.78, y: 0.18, r: 2.3, label: "Sadalsuud" },
      { x: 0.67, y: 0.29, r: 2.2 },
      { x: 0.62, y: 0.34, r: 2.1 },
      { x: 0.66, y: 0.39, r: 2.0 },
      { x: 0.7, y: 0.35, r: 2.1 },
      { x: 0.75, y: 0.31, r: 1.9 },
      { x: 0.79, y: 0.42, r: 2.0 },
      { x: 0.84, y: 0.48, r: 1.9 },
      { x: 0.88, y: 0.55, r: 2.1 },
      { x: 0.82, y: 0.61, r: 1.8 },
      { x: 0.77, y: 0.68, r: 2.2 },
    ];

    const aquariusEdges: [number, number][] = [
      [1, 0],
      [0, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 3],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 10],
      [10, 11],
    ];

    interface AmbientStar {
      x: number;
      y: number;
      r: number;
      alpha: number;
      twinkleSpeed: number;
      phase: number;
    }

    interface Comet {
      x: number;
      y: number;
      vx: number;
      vy: number;
      len: number;
      alpha: number;
      width: number;
    }

    let stars: AmbientStar[] = [];
    let comets: Comet[] = [];

    function spawnComet(randomPos = false): Comet {
      const startX = randomPos
        ? Math.random() * width * 1.2
        : Math.random() * (width + height * 0.6) - height * 0.2;
      const startY = randomPos ? Math.random() * height * 0.8 : -40;
      const speed = 420 + Math.random() * 340;
      const angle = Math.PI * 0.22 + (Math.random() - 0.5) * 0.1;
      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 110 + Math.random() * 110,
        alpha: 0.32 + Math.random() * 0.42,
        width: 1.2 + Math.random() * 1.3,
      };
    }

    function initScene() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(
        130,
        Math.max(55, Math.floor((width * height) / 14000))
      );
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.5,
        alpha: 0.18 + Math.random() * 0.52,
        twinkleSpeed: 1 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
      }));

      comets = Array.from({ length: 7 }, (_, i) => spawnComet(i < 4));
    }

    initScene();
    window.addEventListener("resize", initScene);

    let rafId = 0;
    let lastTime = performance.now();

    function render(now: number) {
      rafId = requestAnimationFrame(render);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tSec = now / 1000;

      ctx!.clearRect(0, 0, width, height);

      const bgGrad = ctx!.createRadialGradient(
        width * 0.72,
        height * 0.24,
        35,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.88
      );
      bgGrad.addColorStop(0, "rgba(34, 36, 42, 0.48)");
      bgGrad.addColorStop(0.55, "rgba(15, 16, 20, 0.78)");
      bgGrad.addColorStop(1, "rgba(6, 6, 8, 0.95)");
      ctx!.fillStyle = bgGrad;
      ctx!.fillRect(0, 0, width, height);

      for (const s of stars) {
        const pulse = 0.65 + 0.35 * Math.sin(tSec * s.twinkleSpeed + s.phase);
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(212, 212, 216, ${(s.alpha * pulse).toFixed(3)})`;
        ctx!.fill();
      }

      ctx!.save();
      ctx!.strokeStyle = "rgba(161, 161, 170, 0.22)";
      ctx!.lineWidth = 1.1;
      for (const [i, j] of aquariusEdges) {
        const a = aquariusNodes[i];
        const b = aquariusNodes[j];
        ctx!.beginPath();
        ctx!.moveTo(a.x * width, a.y * height);
        ctx!.lineTo(b.x * width, b.y * height);
        ctx!.stroke();
      }

      ctx!.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx!.textBaseline = "middle";
      for (let idx = 0; idx < aquariusNodes.length; idx++) {
        const n = aquariusNodes[idx];
        const px = n.x * width;
        const py = n.y * height;
        const glow = 0.75 + 0.25 * Math.sin(tSec * 2.1 + idx);

        ctx!.beginPath();
        ctx!.arc(px, py, n.r * 3.2, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(212, 212, 216, ${(0.11 * glow).toFixed(3)})`;
        ctx!.fill();

        ctx!.beginPath();
        ctx!.arc(px, py, n.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(244, 244, 245, ${(0.86 * glow).toFixed(3)})`;
        ctx!.fill();

        if (n.label) {
          ctx!.fillStyle = "rgba(161, 161, 170, 0.45)";
          ctx!.fillText(n.label, px + 8, py);
        }
      }
      ctx!.restore();

      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;

        const speed = Math.hypot(c.vx, c.vy) || 1;
        const dirX = c.vx / speed;
        const dirY = c.vy / speed;
        const tailX = c.x - dirX * c.len;
        const tailY = c.y - dirY * c.len;

        const grad = ctx!.createLinearGradient(c.x, c.y, tailX, tailY);
        grad.addColorStop(0, `rgba(244, 244, 245, ${c.alpha.toFixed(3)})`);
        grad.addColorStop(0.38, `rgba(161, 161, 170, ${(c.alpha * 0.42).toFixed(3)})`);
        grad.addColorStop(1, "rgba(113, 113, 122, 0)");

        ctx!.beginPath();
        ctx!.moveTo(c.x, c.y);
        ctx!.lineTo(tailX, tailY);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = c.width;
        ctx!.lineCap = "round";
        ctx!.stroke();

        ctx!.beginPath();
        ctx!.arc(c.x, c.y, c.width * 1.35, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(250, 250, 250, ${Math.min(1, c.alpha * 1.15).toFixed(3)})`;
        ctx!.fill();

        if (c.y - c.len > height + 60 || c.x - c.len > width + 60) {
          comets[i] = spawnComet(false);
        }
      }
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", initScene);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

function GlossySpotlightCard({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glossy-surface relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-zinc-500/50 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.12), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function ThreeLanyardCard() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";
    renderer.domElement.style.pointerEvents = "none";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, -0.2, 7.6);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const dl = new THREE.DirectionalLight(0xffffff, 1.6);
    dl.position.set(2.5, 4.5, 6.5);
    scene.add(dl);
    const rimLight = new THREE.PointLight(0xffffff, 1.45, 16);
    rimLight.position.set(-2.5, -0.5, 4.5);
    scene.add(rimLight);

    const CW = 600;
    const CH = 848;
    const cv = document.createElement("canvas");
    cv.width = CW;
    cv.height = CH;
    const cx = cv.getContext("2d");
    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 8;

    let photo: HTMLImageElement | null = null;
    let glarePhase = 0;

    function rr(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawCard(phase: number) {
      if (!cx) return;
      cx.clearRect(0, 0, CW, CH);

      cx.save();
      rr(cx, 0, 0, CW, CH, 48);
      cx.clip();

      if (photo && photo.width > 0 && photo.height > 0) {
        const s = Math.max(CW / photo.width, CH / photo.height);
        const w = photo.width * s;
        const h = photo.height * s;
        cx.drawImage(photo, (CW - w) / 2, (CH - h) / 2, w, h);
      } else {
        const g = cx.createLinearGradient(0, 0, CW, CH);
        g.addColorStop(0, "#27272a");
        g.addColorStop(0.55, "#18181b");
        g.addColorStop(1, "#09090b");
        cx.fillStyle = g;
        cx.fillRect(0, 0, CW, CH);

        cx.fillStyle = "rgba(255,255,255,.9)";
        cx.font = "bold 150px system-ui,sans-serif";
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText("NF", CW / 2, CH / 2);
      }

      const sweepY = ((phase % 1) + 1) % 1;
      const centerY = -CH * 0.25 + sweepY * (CH * 1.5);
      const centerX = CW * 0.5 + Math.sin(phase * Math.PI * 2) * (CW * 0.14);

      cx.save();
      cx.translate(centerX, centerY);
      cx.rotate(-0.36);

      const mainBeam = cx.createLinearGradient(0, -130, 0, 130);
      mainBeam.addColorStop(0, "rgba(255,255,255,0)");
      mainBeam.addColorStop(0.35, "rgba(255,255,255,0.08)");
      mainBeam.addColorStop(0.5, "rgba(255,255,255,0.28)");
      mainBeam.addColorStop(0.65, "rgba(255,255,255,0.08)");
      mainBeam.addColorStop(1, "rgba(255,255,255,0)");
      cx.fillStyle = mainBeam;
      cx.fillRect(-CW * 1.2, -130, CW * 2.4, 260);

      const thinBeam = cx.createLinearGradient(0, -24, 0, 24);
      thinBeam.addColorStop(0, "rgba(255,255,255,0)");
      thinBeam.addColorStop(0.5, "rgba(255,255,255,0.34)");
      thinBeam.addColorStop(1, "rgba(255,255,255,0)");
      cx.fillStyle = thinBeam;
      cx.fillRect(-CW * 1.2, -24, CW * 2.4, 48);

      cx.restore();

      rr(cx, CW / 2 - 52, 24, 104, 18, 9);
      cx.fillStyle = "rgba(9, 9, 11, 0.88)";
      cx.fill();
      cx.lineWidth = 2;
      cx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      cx.stroke();

      cx.restore();

      tex.needsUpdate = true;
    }

    drawCard(glarePhase);

    const img = new Image();
    img.src = "/idcard.jpeg";
    img.onload = () => {
      photo = img;
      drawCard(glarePhase);
    };

    const CARD_W = 2.6;
    const CARD_H = (CARD_W * CH) / CW;
    const card = new THREE.Group();
    scene.add(card);

    const frontMat = new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.5,
      roughness: 0.12,
      metalness: 0.42,
    });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W, CARD_H), frontMat);
    front.position.z = 0.015;
    card.add(front);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x334155,
      emissiveIntensity: 0.25,
      metalness: 1.0,
      roughness: 0.06,
    });

    const connectorGroup = new THREE.Group();
    scene.add(connectorGroup);

    const silverClasp = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.22, 0.14),
      silverMat
    );
    silverClasp.position.set(0, -0.04, 0.015);
    connectorGroup.add(silverClasp);

    const silverHookRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.125, 0.038, 14, 32),
      silverMat
    );
    silverHookRing.position.set(0, 0.13, 0.02);
    connectorGroup.add(silverHookRing);

    const silverPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.5, 14),
      silverMat
    );
    silverPin.rotation.z = Math.PI / 2;
    silverPin.position.set(0, -0.04, 0.02);
    connectorGroup.add(silverPin);

    const N = 7;
    const SEG = 0.44;
    const DT = 1 / 120;
    const G = 26;
    const DAMP = 0.992;
    const ITER = 14;
    const TOP_Y = 3.55;
    let anchorX = 1.65;

    interface VerletPt {
      x: number;
      y: number;
      ox: number;
      oy: number;
    }

    const P: VerletPt[] = [];
    for (let i = 0; i < N; i++) {
      const y = TOP_Y - i * SEG;
      P.push({ x: anchorX, y, ox: anchorX, oy: y });
    }
    const CL = N - 1;
    P.push({ x: anchorX, y: P[CL].y - CARD_H, ox: anchorX, oy: P[CL].y - CARD_H });
    P[N].ox = anchorX - 0.14;
    const BOT = N;

    let dragging = false;
    const target = { x: anchorX, y: 0 };

    function step() {
      for (let i = 1; i < P.length; i++) {
        const p = P[i];
        if (dragging && i === BOT) continue;
        const vx = (p.x - p.ox) * DAMP;
        const vy = (p.y - p.oy) * DAMP;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx;
        p.y += vy - G * DT * DT;
      }
      if (dragging) {
        const b = P[BOT];
        b.ox = b.x;
        b.oy = b.y;
        b.x += (target.x - b.x) * 0.35;
        b.y += (target.y - b.y) * 0.35;
      }
      for (let k = 0; k < ITER; k++) {
        for (let j = 0; j < P.length - 1; j++) {
          const a = P[j];
          const c = P[j + 1];
          const rest = j === CL ? CARD_H : SEG;
          const dx = c.x - a.x;
          const dy = c.y - a.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          const diff = (d - rest) / d;
          if (j === 0) {
            c.x -= dx * diff;
            c.y -= dy * diff;
            continue;
          }
          const pinC = dragging && j + 1 === BOT;
          const wa = pinC ? 1 : 0.5;
          const wc = pinC ? 0 : 0.5;
          a.x += dx * diff * wa;
          a.y += dy * diff * wa;
          c.x -= dx * diff * wc;
          c.y -= dy * diff * wc;
        }
        P[0].x = anchorX;
        P[0].y = TOP_Y;
      }
    }

    const strapMat = new THREE.MeshStandardMaterial({
      color: 0x050506,
      emissive: 0x000000,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    let strapMesh: THREE.Mesh | null = null;

    const STRAP_HALF_W = 0.145;
    const STRAP_HALF_T = 0.011;

    function createFlatStrapGeometry(points: THREE.Vector3[]): THREE.BufferGeometry {
      const curve = new THREE.CatmullRomCurve3(points);
      const samples = 44;
      const sampled = curve.getPoints(samples);

      const positions: number[] = [];
      const indices: number[] = [];

      for (let i = 0; i <= samples; i++) {
        const pt = sampled[i];
        const tangent = curve.getTangent(i / samples).normalize();
        const side = new THREE.Vector3(-tangent.y, tangent.x, 0);
        if (side.lengthSq() < 0.0001) side.set(1, 0, 0);
        side.normalize();

        const sx = side.x * STRAP_HALF_W;
        const sy = side.y * STRAP_HALF_W;
        const zFront = pt.z + STRAP_HALF_T;
        const zBack = pt.z - STRAP_HALF_T;

        positions.push(
          pt.x - sx,
          pt.y - sy,
          zFront,
          pt.x + sx,
          pt.y + sy,
          zFront,
          pt.x + sx,
          pt.y + sy,
          zBack,
          pt.x - sx,
          pt.y - sy,
          zBack
        );
      }

      for (let i = 0; i < samples; i++) {
        const base = i * 4;
        const next = (i + 1) * 4;

        indices.push(base + 0, next + 0, next + 1);
        indices.push(base + 0, next + 1, base + 1);

        indices.push(base + 2, next + 2, next + 3);
        indices.push(base + 2, next + 3, base + 3);

        indices.push(base + 3, next + 3, next + 0);
        indices.push(base + 3, next + 0, base + 0);

        indices.push(base + 1, next + 1, next + 2);
        indices.push(base + 1, next + 2, base + 2);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    }

    function updateStrap() {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < N; i++) {
        pts.push(new THREE.Vector3(P[i].x, P[i].y, 0.01));
      }

      const geo = createFlatStrapGeometry(pts);

      if (strapMesh) {
        strapMesh.geometry.dispose();
        strapMesh.geometry = geo;
      } else {
        strapMesh = new THREE.Mesh(geo, strapMat);
        scene.add(strapMesh);
      }
    }

    const ray = new THREE.Raycaster();
    const m = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3();
    const dom = renderer.domElement;

    function updateNdc(clientX: number, clientY: number) {
      const r = dom.getBoundingClientRect();
      if (!r.width || !r.height) return;
      m.set(
        ((clientX - r.left) / r.width) * 2 - 1,
        -((clientY - r.top) / r.height) * 2 + 1
      );
      ray.setFromCamera(m, camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        target.x = hit.x;
        target.y = hit.y;
      }
    }

    function onWindowPointerDown(e: PointerEvent) {
      updateNdc(e.clientX, e.clientY);
      ray.setFromCamera(m, camera);
      if (ray.intersectObject(front).length) {
        dragging = true;
        document.body.style.cursor = "grabbing";
      }
    }

    function onWindowPointerMove(e: PointerEvent) {
      updateNdc(e.clientX, e.clientY);
      if (dragging) return;
      ray.setFromCamera(m, camera);
      document.body.style.cursor = ray.intersectObject(front).length ? "grab" : "";
    }

    function onWindowPointerUp() {
      if (dragging) {
        dragging = false;
        document.body.style.cursor = "";
      }
    }

    window.addEventListener("pointerdown", onWindowPointerDown);
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);

    function resize() {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      const ratio = w / h;
      camera.aspect = ratio;

      const isDesktop = window.innerWidth >= 1024;
      const newAnchorX = !isDesktop
        ? 0
        : Math.min(2.7, Math.max(1.3, ratio * 1.15));
      const dx = newAnchorX - anchorX;
      anchorX = newAnchorX;
      for (let i = 0; i < P.length; i++) {
        P[i].x += dx;
        P[i].ox += dx;
      }

      if (!isDesktop) {
        camera.position.z = ratio < 0.8 ? 8.8 : 7.8;
      } else if (ratio < 1.2) {
        camera.position.z = 8.0;
      } else {
        camera.position.z = 7.4;
      }
      camera.updateProjectionMatrix();
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let last = performance.now();
    let acc = 0;
    let lastGlareDraw = 0;

    function frame(now: number) {
      rafId = requestAnimationFrame(frame);
      const dtSec = Math.min((now - last) / 1000, 0.05);
      acc += dtSec;
      last = now;
      while (acc >= DT) {
        step();
        acc -= DT;
      }

      glarePhase = (glarePhase + dtSec * 0.24) % 1;
      if (now - lastGlareDraw >= 32) {
        drawCard(glarePhase);
        lastGlareDraw = now;
      }

      dl.position.x = Math.sin(glarePhase * Math.PI * 2) * 3.5;
      dl.position.y = 3.5 + Math.cos(glarePhase * Math.PI * 2) * 1.5;

      const a = P[CL];
      const b = P[BOT];
      const cxp = (a.x + b.x) / 2;
      const cyp = (a.y + b.y) / 2;
      card.position.set(cxp, cyp, 0);
      card.rotation.z = Math.atan2(-(a.x - b.x), a.y - b.y);
      card.rotation.y = 0;

      connectorGroup.position.set(a.x, a.y, 0);
      connectorGroup.rotation.z = card.rotation.z;

      updateStrap();
      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointerdown", onWindowPointerDown);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
      document.body.style.cursor = "";
      if (strapMesh) strapMesh.geometry.dispose();
      strapMat.dispose();
      silverMat.dispose();
      silverClasp.geometry.dispose();
      silverHookRing.geometry.dispose();
      silverPin.geometry.dispose();
      front.geometry.dispose();
      frontMat.dispose();
      tex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="pointer-events-none relative lg:absolute lg:inset-0 z-0 w-full h-[460px] sm:h-[520px] lg:h-full overflow-visible select-none flex flex-col items-center justify-center">
      <div ref={mountRef} className="w-full h-full" />
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-400 mt-2 lg:mt-0 lg:absolute lg:bottom-4 lg:right-[4vw]">
        <Hand className="w-3 h-3" /> Tarik kartunya
      </span>
    </div>
  );
}

export default function PortfolioPage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [timeWIB, setTimeWIB] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // State Contact Me (Formspree + WhatsApp)
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [isSendingContact, setIsSendingContact] = useState(false);

  // State Menu Komen (Firestore Real-time)
  const [comments, setComments] = useState<CommentItem[]>(FALLBACK_COMMENTS);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentStatus, setCommentStatus] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeWIB(
        now.toLocaleTimeString("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB"
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const q = query(collection(db, "comments"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: CommentItem[] = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            author: String(data.author || "Anonim"),
            text: String(data.text || ""),
            time: formatCommentTime(data.createdAt as Timestamp | undefined),
          };
        });
        if (items.length > 0) {
          setComments(items);
        }
      },
      () => {
        setCommentStatus("Mode lokal aktif (cek koneksi atau aturan Firestore).");
      }
    );

    return () => unsubscribe();
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const buildFormattedMessage = () => {
    return `Halo, saya ${contactName} (${contactEmail}).\n\nPesan:\n${contactMessage}`;
  };

  const handleSendFormspree = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim() || isSendingContact) {
      return;
    }

    setIsSendingContact(true);
    setContactStatus("");

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          message: contactMessage.trim(),
        }),
      });

      if (res.ok) {
        setContactName("");
        setContactEmail("");
        setContactMessage("");
        setContactStatus("Pesan berhasil terkirim!");
      } else {
        setContactStatus("Gagal mengirim pesan. Coba lagi ya.");
      }
    } catch {
      setContactStatus("Gagal mengirim pesan. Cek koneksi lalu coba lagi.");
    } finally {
      setIsSendingContact(false);
    }
  };

  const handleSendToWhatsApp = () => {
    if (!contactName.trim() || !contactMessage.trim()) {
      setContactStatus("Enter your name and message first before sending it on WhatsApp.");
      return;
    }

    const text = encodeURIComponent(buildFormattedMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
    setContactStatus("WhatsApp opens with an automatic message.");
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAuthor = commentAuthor.trim().slice(0, 40);
    const cleanText = commentText.trim().slice(0, 220);
    if (!cleanAuthor || !cleanText || isSubmittingComment) return;

    setIsSubmittingComment(true);
    setCommentStatus("");

    try {
      await addDoc(collection(db, "comments"), {
        author: cleanAuthor,
        text: cleanText,
        createdAt: serverTimestamp(),
      });
      setCommentAuthor("");
      setCommentText("");
      setCommentStatus("Your comment has been posted successfully!");
    } catch {
      setCommentStatus("Failed to post a comment. Please try again later.");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  return (
    <div className="relative w-full min-h-dvh font-sans selection:bg-zinc-600 selection:text-white">
      <AquariusMeteorBackground />

      {/* Floating Navbar */}
      <header
        className={`fixed top-[2.5vh] inset-x-0 z-40 px-[4vw] transition-transform duration-500 ease-out origin-center ${
          isScrolled ? "scale-[1.015]" : "scale-100"
        }`}
      >
        <nav
          className={`relative w-full rounded-2xl px-[3vw] h-14 flex items-center justify-between gap-4 overflow-hidden backdrop-blur-md saturate-125 transition-all duration-500 border ${
            isScrolled
              ? "bg-gradient-to-b from-white/[0.08] via-zinc-300/[0.04] to-zinc-900/25 border-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.24),0_12px_30px_-12px_rgba(0,0,0,0.55)]"
              : "bg-gradient-to-b from-white/[0.05] via-zinc-300/[0.025] to-zinc-900/15 border-white/12 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_8px_24px_-12px_rgba(0,0,0,0.4)]"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
          />

          <a
            href="#home"
            onClick={(e) => smoothScrollToSection(e, "#home")}
            className="relative z-10 font-mono font-bold text-sm tracking-wider flex items-center gap-2 shrink-0 text-zinc-100"
          >
            <span className="w-2 h-2 rounded-full bg-zinc-200 shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
            <span>
              nabilfebriano<span className="text-zinc-300/80">.my.id</span>
            </span>
          </a>

          <div className="relative z-10 hidden md:flex items-center gap-6 text-xs font-medium text-zinc-300/85">
            <a
              href="#home"
              onClick={(e) => smoothScrollToSection(e, "#home")}
              className="hover:text-white transition"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => smoothScrollToSection(e, "#about")}
              className="hover:text-white transition"
            >
              About
            </a>
            <a
              href="#education"
              onClick={(e) => smoothScrollToSection(e, "#education")}
              className="hover:text-white transition"
            >
              Education
            </a>
            <a
              href="#experiences"
              onClick={(e) => smoothScrollToSection(e, "#experiences")}
              className="hover:text-white transition"
            >
              Experiences
            </a>
            <a
              href="#certificates"
              onClick={(e) => smoothScrollToSection(e, "#certificates")}
              className="hover:text-white transition"
            >
              Certificates
            </a>
            <a
              href="#achievments"
              onClick={(e) => smoothScrollToSection(e, "#achievments")}
              className="hover:text-white transition"
            >
              Achievments
            </a>
            <a
              href="#projects"
              onClick={(e) => smoothScrollToSection(e, "#projects")}
              className="hover:text-white transition"
            >
              Projects
            </a>
            <a
              href="#comments"
              onClick={(e) => smoothScrollToSection(e, "#comments")}
              className="hover:text-white transition"
            >
              Comments
            </a>
          </div>

          <div className="relative z-10 flex items-center gap-3 shrink-0">
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-zinc-200/90 bg-zinc-900/35 px-2.5 py-1 rounded-lg border border-white/15 backdrop-blur-sm">
              <Clock className="w-3 h-3 text-zinc-200" />
              {timeWIB || "16:37 WIB"}
            </span>
            <a
              href="#contact"
              onClick={(e) => smoothScrollToSection(e, "#contact")}
              className="btn-chrome px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white"
            >
              Contact Me
            </a>
          </div>
        </nav>
      </header>

      <main className="relative z-10 w-full px-[4vw] pt-[14vh] pb-[10vh] space-y-[10vh]">
        {/* HOME SECTION */}
        <section
          id="home"
          className="relative w-full lg:min-h-[82dvh] flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-0 py-6 lg:py-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 lg:pointer-events-none space-y-6 w-full lg:w-[62%]"
          >
            <div className="lg:pointer-events-auto inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/70 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-zinc-200 animate-pulse" />
              <span>Home &bull; My Portfolio Web</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold tracking-tight leading-[1.08]">
                Hi, I&apos;m <span className="text-chrome">Nabil Fayyad Nahrul Ilmi Febriano</span>
              </h1>
              <div className="h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="font-mono text-sm sm:text-base text-zinc-400 flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-zinc-300" />
                    {ROLES[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              It all started with an interest in technology, which grew into a passion for me; I&apos;ve always wanted to explore new things and learn everything there is to know about technology around the world.
            </p>

            <div className="pt-2 space-y-2.5">
              <div className="lg:pointer-events-auto flex flex-wrap items-center gap-2.5">
                <a
                  href="#about"
                  onClick={(e) => smoothScrollToSection(e, "#about")}
                  className="btn-chrome px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" /> Go to About
                </a>
                <a
                  href="#education"
                  onClick={(e) => smoothScrollToSection(e, "#education")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-1.5"
                >
                  <GraduationCap className="w-3.5 h-3.5" /> Go to Education
                </a>
                <a
                  href="#experiences"
                  onClick={(e) => smoothScrollToSection(e, "#experiences")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-1.5"
                >
                  <Briefcase className="w-3.5 h-3.5" /> Go to Experiences
                </a>
                <a
                  href="#certificates"
                  onClick={(e) => smoothScrollToSection(e, "#certificates")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5" /> Go to Certificates
                </a>
                <a
                  href="#achievments"
                  onClick={(e) => smoothScrollToSection(e, "#achievments")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-1.5"
                >
                  <Trophy className="w-3.5 h-3.5" /> Go to Achievments
                </a>
                <a
                  href="#projects"
                  onClick={(e) => smoothScrollToSection(e, "#projects")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 transition inline-flex items-center gap-1.5"
                >
                  <FolderGit2 className="w-3.5 h-3.5" /> Go to Projects
                </a>
              </div>
            </div>
          </motion.div>

          {/* KARTU KALUNG 3D */}
          <ThreeLanyardCard />
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">About Me</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              About my background and interests.
            </p>
          </div>

          <GlossySpotlightCard className="p-6 sm:p-8 space-y-4">
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              I am a vocational high school graduate who focuses on developing technology that is both functional and engaging. I enjoy combining coding, design, and 3D experiences to create memorable digital products.
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              by building web projects using HTML, CSS, JavaScript, Next.js, Laravel, PHP, React.js, Three.js, and MySQL, and exploring clean, responsive user interfaces.
            </p>
          </GlossySpotlightCard>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Education</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              My vocational school background and major.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EDUCATIONS.map((edu) => (
              <GlossySpotlightCard key={edu.id} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <SchoolLogoBadge logoUrl={edu.logoUrl} schoolName={edu.school} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                      {edu.school}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300">
                      {edu.major}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {edu.note}
                    </p>
                    <p className="text-xs font-mono text-zinc-400 pt-1">
                      {edu.period}
                    </p>
                  </div>
                </div>
              </GlossySpotlightCard>
            ))}
          </div>
        </section>

        {/* EXPERIENCES SECTION */}
        <section id="experiences" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Experiences</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              History of roles, fieldwork, and projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EXPERIENCES.map((exp) => (
              <GlossySpotlightCard
                key={exp.id}
                className="p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 text-zinc-200">
                      <Briefcase className="w-4 h-4 shrink-0" /> {exp.period}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-white leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400">{exp.organization}</p>
                  <p className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed pt-1">
                    {exp.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/80">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-zinc-400 bg-zinc-950/70 px-2 py-0.5 rounded border border-zinc-800/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlossySpotlightCard>
            ))}
          </div>
        </section>

        {/* TECH STACK */}
        <section id="stack" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Tech Stack & Arsenal</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              The core technologies I use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlossySpotlightCard className="p-5 space-y-3">
              <Code2 className="w-6 h-6 text-zinc-200" />
              <div>
                <h3 className="font-semibold text-sm text-white">Frontend</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Next.js, React, TypeScript, Tailwind CSS
                </p>
              </div>
            </GlossySpotlightCard>

            <GlossySpotlightCard className="p-5 space-y-3">
              <Database className="w-6 h-6 text-zinc-200" />
              <div>
                <h3 className="font-semibold text-sm text-white">Backend & DB</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  PHP, Laravel, MySQL, REST API
                </p>
              </div>
            </GlossySpotlightCard>

            <GlossySpotlightCard className="p-5 space-y-3">
              <Terminal className="w-6 h-6 text-zinc-200" />
              <div>
                <h3 className="font-semibold text-sm text-white">DevOps & OS</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Git, GitHub, Vercel, Linux, Firebase, Cloudflare, Laragon
                </p>
              </div>
            </GlossySpotlightCard>

            <GlossySpotlightCard className="p-5 space-y-3">
              <Layers className="w-6 h-6 text-zinc-200" />
              <div>
                <h3 className="font-semibold text-sm text-white">Design Tools</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Photoshop, UI Prototyping, Assets, CorelDraw, Alight Motion, Capcut, Canva
                </p>
              </div>
            </GlossySpotlightCard>
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section id="certificates" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Certificates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CERTIFICATES.map((cert) => {
              const imgSrc =
                "fileUrl" in cert && typeof cert.fileUrl === "string"
                  ? cert.fileUrl
                  : "credentialUrl" in cert && typeof cert.credentialUrl === "string"
                  ? cert.credentialUrl
                  : "";
              const hasImage =
                Boolean(imgSrc) &&
                imgSrc !== "#" &&
                !imgSrc.toLowerCase().split("?")[0].endsWith(".pdf");

              return (
                <GlossySpotlightCard key={cert.id} className="p-2">
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950/90 border border-zinc-800/80 flex items-center justify-center">
                    {hasImage ? (
                      <img
                        src={imgSrc}
                        alt=""
                        aria-label={`Sertifikat ${cert.id}`}
                        className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <Award className="w-8 h-8 text-zinc-400" />
                    )}
                  </div>
                </GlossySpotlightCard>
              );
            })}
          </div>
        </section>

        {/* ACHIEVMENTS SECTION */}
        <section id="achievments" className="w-full space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Achievments</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((item) => {
              const imgSrc =
                "imageUrl" in item && typeof item.imageUrl === "string"
                  ? item.imageUrl
                  : "photoUrl" in item && typeof item.photoUrl === "string"
                  ? item.photoUrl
                  : "";
              const hasImage =
                Boolean(imgSrc) &&
                imgSrc !== "#" &&
                !imgSrc.toLowerCase().split("?")[0].endsWith(".pdf");

              return (
                <GlossySpotlightCard key={item.id} className="p-2">
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950/90 border border-zinc-800/80 flex items-center justify-center">
                    {hasImage ? (
                      <img
                        src={imgSrc}
                        alt=""
                        aria-label={`Pencapaian ${item.id}`}
                        className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <Trophy className="w-8 h-8 text-zinc-400" />
                    )}
                  </div>
                </GlossySpotlightCard>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="w-full space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Projects</h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Open the details page for each project to learn about its architecture, key features, challenges, and solutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 self-start">
              {["All", "Full-Stack", "Frontend", "System", "Motion Graphic"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                      activeFilter === cat
                        ? "bg-zinc-700 text-white shadow"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <GlossySpotlightCard
                key={project.id}
                className="p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-zinc-800/90 border border-zinc-700 text-zinc-300">
                      {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono text-zinc-400 hover:text-white transition"
                    >
                      Quick View
                    </button>
                  </div>
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-zinc-400 bg-zinc-950/70 px-2 py-0.5 rounded border border-zinc-800/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="btn-chrome w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5"
                  >
                    View Page Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </GlossySpotlightCard>
            ))}
          </div>
        </section>

        {/* CONTACT ME */}
        <section
          id="contact"
          className="w-full glossy-surface rounded-3xl p-6 sm:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Contact Me</h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Send a direct message via <span className="text-zinc-200">Contact Form</span> or{" "}
                <span className="text-zinc-200">WhatsApp</span>, or visit my social media below.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center gap-1.5"
                >
                  <FaTiktok className="w-4 h-4" /> TikTok
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center gap-1.5"
                >
                  <AtSign className="w-4 h-4" /> Instagram
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center gap-1.5"
                >
                  <Share2 className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={`mailto:${GMAIL_TARGET}`}
                  className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <form onSubmit={handleSendFormspree} className="space-y-3">
              <input
                type="text"
                name="name"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="your name"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
              />
              <input
                type="email"
                name="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
              />
              <textarea
                name="message"
                rows={3}
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder="Write a message or project details..."
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isSendingContact}
                  className="btn-chrome px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <Mail className="w-4 h-4" />
                  {isSendingContact ? "Sending..." : "Send Message"}
                  <Send className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleSendToWhatsApp}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-700 hover:border-zinc-500 hover:text-white transition inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Send to WhatsApp
                </button>
              </div>

              {contactStatus && (
                <p className="text-xs font-mono text-zinc-300 pt-1">{contactStatus}</p>
              )}
            </form>
          </div>
        </section>

        {/* COMMENTS MENU */}
        <section
          id="comments"
          className="w-full glossy-surface rounded-3xl p-6 sm:p-10 space-y-6 overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-chrome">Comments Menu</h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Comments continuously scroll from right to left in real-time without interruption.
              </p>
            </div>
            <span className="text-xs font-mono text-zinc-400 bg-zinc-900/80 px-3 py-1 rounded-lg border border-zinc-800">
              Live &bull; {comments.length} Comments
            </span>
          </div>

          <div className="relative w-full overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#111317] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#111317] to-transparent z-10" />

            <motion.div
              className="flex w-max gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: Math.max(14, comments.length * 5),
                ease: "linear",
              }}
            >
              {[...comments, ...comments].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="w-72 sm:w-80 shrink-0 p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/90 flex flex-col justify-between space-y-3"
                >
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-800/70">
                    <span className="font-semibold text-white">{item.author}</span>
                    <span className="font-mono text-zinc-500">{item.time}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <form onSubmit={handleAddComment} className="space-y-3 pt-2">
            <input
              type="text"
              required
              maxLength={40}
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              placeholder="Your name (max. 40 characters)"
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
            />
            <textarea
              rows={2}
              required
              maxLength={220}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write your comment (max. 220 characters)..."
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmittingComment}
                className="btn-chrome px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white disabled:opacity-60"
              >
                {isSubmittingComment ? "Sending..." : "Post Comment"}
              </button>
              {commentStatus && (
                <span className="text-xs font-mono text-zinc-300">{commentStatus}</span>
              )}
            </div>
          </form>
        </section>
      </main>

      {/* MODAL PREVIEW CEPAT PROYEK */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glossy-surface max-w-lg w-full rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-zinc-400">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedProject.fullDesc}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-700 text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  onClick={() => setSelectedProject(null)}
                  className="btn-chrome px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-2"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" /> Halaman Detail Lengkap
                </Link>
                {selectedProject.demo && selectedProject.demo !== "#" && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white inline-flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                  </a>
                )}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white inline-flex items-center gap-2"
                >
                  <Globe className="w-3.5 h-3.5" /> Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="relative z-10 w-full border-t border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md">
        <div className="w-full px-[4vw] pt-10 pb-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 space-y-2.5">
              <a
                href="#home"
                onClick={(e) => smoothScrollToSection(e, "#home")}
                className="font-mono font-bold text-base tracking-wider inline-flex items-center gap-2 text-white"
              >
                <span className="w-2 h-2 rounded-full bg-zinc-200 shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
                <span>
                  nabilfebriano<span className="text-zinc-400">.my.id</span>
                </span>
              </a>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
                A personal portfolio website showcasing my experiences, projects, and achievements in the field of technology and development.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                Navigation
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => smoothScrollToSection(e, "#home")}
                    className="hover:text-white transition"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => smoothScrollToSection(e, "#about")}
                    className="hover:text-white transition"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#education"
                    onClick={(e) => smoothScrollToSection(e, "#education")}
                    className="hover:text-white transition"
                  >
                    Educations
                  </a>
                </li>
                <li>
                  <a
                    href="#experiences"
                    onClick={(e) => smoothScrollToSection(e, "#experiences")}
                    className="hover:text-white transition"
                  >
                    Experiences
                  </a>
                </li>
                <li>
                  <a
                    href="#certificates"
                    onClick={(e) => smoothScrollToSection(e, "#certificates")}
                    className="hover:text-white transition"
                  >
                    Certificates
                  </a>
                </li>
                <li>
                  <a
                    href="#achievments"
                    onClick={(e) => smoothScrollToSection(e, "#achievments")}
                    className="hover:text-white transition"
                  >
                    Achievments
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => smoothScrollToSection(e, "#projects")}
                    className="hover:text-white transition"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => smoothScrollToSection(e, "#contact")}
                    className="hover:text-white transition"
                  >
                    Contacts
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 md:text-right">
              <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                connect
              </p>
              <div className="flex md:justify-end flex-wrap items-center gap-2">
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center justify-center"
                >
                  <FaTiktok className="w-4 h-4" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center justify-center"
                >
                  <AtSign className="w-4 h-4" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center justify-center"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${GMAIL_TARGET}`}
                  aria-label="Email"
                  title="Email"
                  className="w-9 h-9 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition inline-flex items-center justify-center"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
            <span>&copy; 2026 NabilFebriano. All rights reserved.</span>
            <a
              href="#home"
              onClick={(e) => smoothScrollToSection(e, "#home")}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white bg-zinc-900/90 border border-zinc-800 hover:border-zinc-600 px-3.5 py-1.5 rounded-xl transition"
            >
              <span>Back to Top</span>
              <span aria-hidden="true">&uarr;</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
