"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiFlask,
  SiTailwindcss, SiJavascript, SiTypescript, SiPython,
  SiHtml5, SiCss3, SiMongodb, SiPostgresql, SiMysql,
  SiPrisma, SiSequelize, SiDocker, SiGit, SiGithub,
  SiPandas, SiNumpy, SiGo, SiLangchain,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { DiRedis } from "react-icons/di";
import { TbChartLine, TbBinaryTree, TbChartDots3, TbDatabaseSearch } from "react-icons/tb";
import { MdOutlineTimer } from "react-icons/md";
import { Vibrate } from "lucide-react";

const skills = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "var(--color-text-primary)" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "var(--color-text-primary)" },
  { name: "Flask", icon: SiFlask, color: "var(--color-text-primary)" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },

  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Go", icon: SiGo, color: "#00ADD8" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss3, color: "#1572B6" },

  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "VectorDB", icon: TbChartDots3, color: "#cd5915ff" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Prisma ORM", icon: SiPrisma, color: "var(--color-text-primary)" },
  { name: "Sequelize ORM", icon: SiSequelize, color: "#52B0E7" },
  { name: "Redis Streams", icon: DiRedis, color: "#DC382D" },

  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Docker Compose", icon: SiDocker, color: "#2496ED" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "var(--color-text-primary)" },

  { name: "Prophet", icon: TbChartLine, color: "#ff7a18" },
  { name: "LangChain", icon: SiLangchain, color: "#4971e6ff" },
  { name: "RAG", icon: TbDatabaseSearch, color: "#ed6ca4ff" },
  { name: "pandas", icon: SiPandas, color: "#E70488" },
  { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
  { name: "Isolation Forest", icon: TbBinaryTree, color: "#ff4d6d" },
  // { name: "Time-Series Forecasting", icon: MdOutlineTimer, color: "#c918ff" },
];

/* ---------------- SKILL PILL ---------------- */

function SkillPill({ skill, index, isMobile, explode, inView }) {
  const Icon = skill.icon;

  if (isMobile) {
    const total = skills.length;

    // Golden-angle sunflower pattern — fills a disk evenly, center included
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const angle = index * goldenAngle;

    // sqrt gives uniform *area* density (not just radius density)
    const normalizedRadius = Math.sqrt((index + 0.5) / total);
    const maxRadius = window.innerHeight * 0.55;
    const minRadius = maxRadius * 0.25;
    const radius = minRadius + (maxRadius - minRadius) * normalizedRadius;

    const explodeX = Math.cos(angle) * radius;
    const explodeY = Math.sin(angle) * radius;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={
          explode
            ? {
              x: explodeX,
              y: explodeY,
              rotate: angle * 25,
              scale: [1, 1.18, 1.12],
              opacity: 1,
            }
            : {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: 1,
            }
        }
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 18,
          mass: 1.1,
          delay: index * 0.02,
        }}
        whileTap={{ scale: 1.12 }}
        style={{
          position: "relative",
          zIndex: explode ? 20 : 1,
        }}
        className="
        inline-flex items-center justify-center
        gap-1.5 sm:gap-2 rounded-lg
        bg-[var(--color-glass-bg)]
        border border-dashed border-[var(--color-glass-border)]
        backdrop-blur-none sm:backdrop-blur-md
        shadow-sm sm:shadow-md shadow-[var(--color-shadow-card)]
        transition-transform duration-150
        px-2.5 py-1 text-[11px]
        sm:px-4 sm:py-2 sm:text-sm
        pill-item
      "
      >
        <Icon
          className="shrink-0 h-3.5 w-3.5 sm:h-4 sm:w-4"
          style={{ color: skill.color }}
        />

        <span className="font-medium theme-text-primary whitespace-nowrap text-[11px] sm:text-sm">
          {skill.name}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
      transition={{
        delay: Math.min(index * 0.01, 0.15),
        duration: 0.3,
        ease: "easeOut",
      }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.95}
      whileHover={{
        scale: 1.05,
        boxShadow:
          "0 0 20px rgba(255,122,24,0.25),0 0 40px rgba(201,24,255,0.15)",
        borderColor: "rgba(255,122,24,0.45)",
      }}
      whileTap={{ scale: 0.96 }}
      className="
        inline-flex items-center justify-center
        gap-1.5 sm:gap-2 rounded-lg
        bg-[var(--color-glass-bg)] border border-dashed border-[var(--color-glass-border)]
        backdrop-blur-none sm:backdrop-blur-md
        cursor-grab active:cursor-grabbing
        shadow-sm sm:shadow-md shadow-[var(--color-shadow-card)] sm:hover:shadow-lg
        transition-transform duration-150
        px-2.5 py-1 text-[11px]
        sm:px-4 sm:py-2 sm:text-sm
        pill-item
      "
      style={{ willChange: "transform" }}
    >
      <Icon
        className="shrink-0 h-3.5 w-3.5 sm:h-4 sm:w-4"
        style={{ color: skill.color }}
      />
      <span className="font-medium theme-text-primary whitespace-nowrap text-[11px] sm:text-sm">
        {skill.name}
      </span>
    </motion.div>
  );
}

/* continuous shake used for the mobile hint (and the iOS "tap to enable" prompt) */
const SHAKE_ANIMATE = { x: [0, -3, 3, -3, 3, 0], rotate: [0, -4, 4, -4, 4, 0] };
const SHAKE_TRANSITION = { duration: 0.7, repeat: Infinity, ease: "easeInOut" };

/* ---------------- MAIN COMPONENT ---------------- */

export default function TechStack3() {
  const [shakeText, setShakeText] = useState("Shake your phone");
  const [explode, setExplode] = useState(false);
  const explodingRef = useRef(false);
  const lastMotionAtRef = useRef(0);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-60px" });

  const [isMobile, setIsMobile] = useState(false);

  /* mobile detection */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const DME = window.DeviceMotionEvent;
    if (typeof DME?.requestPermission !== "function") return undefined;
    const requestOnGesture = () => {
      DME.requestPermission().catch(() => {});
      window.removeEventListener("touchend", requestOnGesture);
      window.removeEventListener("click", requestOnGesture);
    };
    window.addEventListener("touchend", requestOnGesture);
    window.addEventListener("click", requestOnGesture);
    return () => {
      window.removeEventListener("touchend", requestOnGesture);
      window.removeEventListener("click", requestOnGesture);
    };
  }, []);

  /* shake detection */
  useEffect(() => {
    if (!isMobile || !isInView) return undefined;
    if (typeof window === "undefined") return undefined;
    if (typeof window.DeviceMotionEvent === "undefined") return undefined;

    function handleMotion(event) {
      const now = performance.now();
      if (now - lastMotionAtRef.current < 120) return;
      lastMotionAtRef.current = now;

      const { x = 0, y = 0, z = 0 } =
        event.accelerationIncludingGravity || {};

      const value = Math.abs(x) + Math.abs(y) + Math.abs(z);

      if (value > 30 && !explodingRef.current) {
        explodingRef.current = true;

        setShakeText("Thanks for the shake!");

        setTimeout(() => setExplode(true), 300);

        setTimeout(() => {
          setExplode(false);
          explodingRef.current = false;
          setShakeText("Shake your phone");
        }, 2000);
      }
    }

    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [isInView, isMobile]);

  return (
    <section id="skills" ref={ref} className="relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center mb-5 sm:mb-7">
            <h2 className="text-heading font-bold heading-font text-gradient">
              Tech Stack
            </h2>

            <div className="flex items-center gap-2 text-gray-300 text-xs italic font-bold select-none">
              {isMobile ? (
                <motion.div
                  className="flex items-center gap-2"
                  animate={SHAKE_ANIMATE}
                  transition={SHAKE_TRANSITION}
                >
                  <span className="text-gray-400">{shakeText}</span>
                  <Vibrate className="w-5 h-5 text-gray-400" />
                </motion.div>
              ) : (
                <motion.div
                  className="flex items-center gap-2"
                  animate={{ x: [0, 7, -7, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="text-gray-400">Drag the pills</span>
                  <span className="text-lg">🫳</span>
                </motion.div>
              )}
            </div>
          </div>

          {/* SKILLS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative flex flex-wrap sm:justify-start justify-center gap-0.5 sm:gap-1 overflow-visible"
          >
            {skills.map((skill, i) => (
              <SkillPill
                key={skill.name}
                skill={skill}
                index={i}
                isMobile={isMobile}
                explode={explode}
                inView={isInView}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
