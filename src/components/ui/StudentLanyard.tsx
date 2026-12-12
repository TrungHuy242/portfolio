import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { HandGrabbing } from '@phosphor-icons/react';
import { PERSONAL_INFO } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RopeNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned?: boolean;
}

const SEGMENTS = 4;
const REST_LENGTH = 120;
const SEG_LEN = REST_LENGTH / SEGMENTS;

/**
 * Interactive 2D Verlet-rope + rigid-body pendulum Student ID Lanyard.
 * Supports pointer grab, corner-torque tilt, elastic strap stretch, and smooth swing release.
 */
const StudentLanyard = () => {
  const { lang } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const leftStrapRef = useRef<SVGPathElement>(null);
  const rightStrapRef = useRef<SVGPathElement>(null);
  const claspGroupRef = useRef<SVGGElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const physRef = useRef<{
    anchorX: number;
    nodes: RopeNode[];
    angle: number;
    angVel: number;
    dragging: boolean;
    pointerId: number | null;
    targetX: number;
    targetY: number;
    grabOffsetX: number;
    grabOffsetY: number;
    lastPointerX: number;
    lastPointerY: number;
    pointerVx: number;
    pointerVy: number;
  }>({
    anchorX: 200,
    nodes: [],
    angle: 0,
    angVel: 0,
    dragging: false,
    pointerId: null,
    targetX: 200,
    targetY: REST_LENGTH,
    grabOffsetX: 0,
    grabOffsetY: 60,
    lastPointerX: 0,
    lastPointerY: 0,
    pointerVx: 0,
    pointerVy: 0,
  });

  const rafRef = useRef<number | null>(null);
  const startLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const getCenterX = () => stage.clientWidth / 2;

    const initPhysics = (dropEntrance: boolean) => {
      const cx = getCenterX();
      const p = physRef.current;
      p.anchorX = cx;

      const startOffsetX = dropEntrance ? 36 : 0;
      const startLiftY = dropEntrance ? -52 : 0;

      const nodes: RopeNode[] = [];
      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS;
        const nx = cx + startOffsetX * t;
        const ny = Math.max(0, i * SEG_LEN + startLiftY * t);
        nodes.push({
          x: nx,
          y: ny,
          oldX: nx - (dropEntrance ? t * 2.4 : 0),
          oldY: ny - (dropEntrance ? t * 3.6 : 0),
          pinned: i === 0,
        });
      }
      p.nodes = nodes;
      p.angle = dropEntrance ? 0.15 : 0;
      p.angVel = dropEntrance ? -0.016 : 0;
    };

    const renderFrame = () => {
      const p = physRef.current;
      const nodes = p.nodes;
      if (nodes.length === 0) return;

      const tip = nodes[SEGMENTS];
      const mid = nodes[Math.floor(SEGMENTS / 2)];
      const cx = p.anchorX;

      const leftAnchorX = cx - 28;
      const rightAnchorX = cx + 28;
      const ctrlLeftX = (leftAnchorX + mid.x) * 0.5 - 3;
      const ctrlRightX = (rightAnchorX + mid.x) * 0.5 + 3;
      const ctrlY = mid.y * 0.92;

      if (leftStrapRef.current) {
        leftStrapRef.current.setAttribute(
          'd',
          `M ${leftAnchorX.toFixed(1)} 0 Q ${ctrlLeftX.toFixed(1)} ${ctrlY.toFixed(1)} ${(tip.x - 4).toFixed(1)} ${tip.y.toFixed(1)}`,
        );
      }
      if (rightStrapRef.current) {
        rightStrapRef.current.setAttribute(
          'd',
          `M ${rightAnchorX.toFixed(1)} 0 Q ${ctrlRightX.toFixed(1)} ${ctrlY.toFixed(1)} ${(tip.x + 4).toFixed(1)} ${tip.y.toFixed(1)}`,
        );
      }
      if (claspGroupRef.current) {
        const deg = (p.angle * 180) / Math.PI;
        claspGroupRef.current.setAttribute(
          'transform',
          `translate(${tip.x.toFixed(2)}, ${tip.y.toFixed(2)}) rotate(${(deg * 0.45).toFixed(2)})`,
        );
      }
      if (cardRef.current) {
        const deg = (p.angle * 180) / Math.PI;
        cardRef.current.style.transform = `translate3d(${(tip.x - cx).toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`;
      }
    };

    let lastTime = performance.now();

    const stepPhysics = (now: number) => {
      const p = physRef.current;
      const rawDt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const nodes = p.nodes;
      if (nodes.length === 0) return;

      const SUBSTEPS = 4;
      const dt = rawDt / SUBSTEPS;
      const gravity = 1550;

      for (let s = 0; s < SUBSTEPS; s++) {
        for (let i = 1; i <= SEGMENTS; i++) {
          const n = nodes[i];
          const vx = (n.x - n.oldX) * 0.988;
          const vy = (n.y - n.oldY) * 0.988;
          n.oldX = n.x;
          n.oldY = n.y;
          n.x += vx;
          n.y += vy + gravity * dt * dt;
        }

        if (p.dragging) {
          const tip = nodes[SEGMENTS];
          const desiredTipX = p.targetX - p.grabOffsetX;
          const desiredTipY = Math.max(24, p.targetY - p.grabOffsetY);

          const dxA = desiredTipX - p.anchorX;
          const dyA = desiredTipY;
          const distA = Math.hypot(dxA, dyA) || 1;
          const maxStretch = REST_LENGTH * 1.65;
          const clampedDist =
            distA > REST_LENGTH
              ? REST_LENGTH +
                (maxStretch - REST_LENGTH) * Math.tanh((distA - REST_LENGTH) / 140)
              : distA;

          const finalX = p.anchorX + (dxA / distA) * clampedDist;
          const finalY = Math.max(20, (dyA / distA) * clampedDist);

          tip.x += (finalX - tip.x) * 0.44;
          tip.y += (finalY - tip.y) * 0.44;
        }

        nodes[0].x = p.anchorX;
        nodes[0].y = 0;

        const constraintIters = p.dragging ? 3 : 7;
        for (let k = 0; k < constraintIters; k++) {
          for (let i = 0; i < SEGMENTS; i++) {
            const a = nodes[i];
            const b = nodes[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const targetLen = p.dragging ? Math.max(SEG_LEN, Math.min(dist, SEG_LEN * 1.55)) : SEG_LEN;
            const diff = (targetLen - dist) / dist;

            if (a.pinned) {
              if (!(p.dragging && i + 1 === SEGMENTS)) {
                b.x += dx * diff;
                b.y += dy * diff;
              }
            } else if (p.dragging && i + 1 === SEGMENTS) {
              a.x -= dx * diff * 0.85;
              a.y -= dy * diff * 0.85;
            } else {
              a.x -= dx * diff * 0.5;
              a.y -= dy * diff * 0.5;
              b.x += dx * diff * 0.5;
              b.y += dy * diff * 0.5;
            }
          }
        }
      }

      const tip = nodes[SEGMENTS];
      const prevNode = nodes[SEGMENTS - 1];
      const ropeAngle = Math.atan2(tip.x - prevNode.x, Math.max(12, tip.y - prevNode.y));
      const tipVx = (tip.x - tip.oldX) / rawDt;

      if (p.dragging) {
        const cornerTorque = (p.grabOffsetX / 145) * 0.24;
        const targetAngle = Math.max(
          -0.6,
          Math.min(0.6, -ropeAngle * 0.55 + tipVx * 0.00055 + cornerTorque),
        );
        p.angVel += (targetAngle - p.angle) * 0.28;
        p.angVel *= 0.72;
        p.angle += p.angVel;
      } else {
        const targetAngle = -ropeAngle * 0.65 - tipVx * 0.00045;
        const springForce = (targetAngle - p.angle) * 26;
        p.angVel += springForce * rawDt;
        p.angVel *= Math.pow(0.14, rawDt);
        p.angle += p.angVel * rawDt * 14;
      }

      renderFrame();

      const motionEnergy =
        Math.abs(tip.x - p.anchorX) +
        Math.abs(tip.y - REST_LENGTH) +
        Math.abs(tip.x - tip.oldX) * 20 +
        Math.abs(p.angle) * 40 +
        Math.abs(p.angVel) * 40;

      if (!p.dragging && motionEnergy < 0.16) {
        tip.x = p.anchorX;
        tip.y = REST_LENGTH;
        p.angle = 0;
        p.angVel = 0;
        renderFrame();
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(stepPhysics);
    };

    const startLoop = () => {
      if (rafRef.current == null) {
        lastTime = performance.now();
        rafRef.current = window.requestAnimationFrame(stepPhysics);
      }
    };

    startLoopRef.current = startLoop;

    initPhysics(!prefersReducedMotion);
    renderFrame();
    if (!prefersReducedMotion) {
      startLoop();
    }

    const syncResize = () => {
      const newCx = getCenterX();
      const deltaX = newCx - physRef.current.anchorX;
      physRef.current.anchorX = newCx;
      physRef.current.nodes.forEach((n) => {
        n.x += deltaX;
        n.oldX += deltaX;
      });
      renderFrame();
    };

    const ro = new ResizeObserver(syncResize);
    ro.observe(stage);
    window.addEventListener('resize', syncResize);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncResize);
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    const borderLeft = stage.clientLeft;
    const borderTop = stage.clientTop;
    const p = physRef.current;
    const tip = p.nodes[SEGMENTS];
    if (!tip) return;

    const localX = e.clientX - stageRect.left - borderLeft;
    const localY = e.clientY - stageRect.top - borderTop;

    p.dragging = true;
    p.pointerId = e.pointerId;
    p.grabOffsetX = localX - tip.x;
    p.grabOffsetY = localY - tip.y;
    p.targetX = localX;
    p.targetY = localY;
    p.lastPointerX = localX;
    p.lastPointerY = localY;
    p.pointerVx = 0;
    p.pointerVy = 0;

    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    startLoopRef.current();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physRef.current;
    const stage = stageRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId || !stage) return;

    const stageRect = stage.getBoundingClientRect();
    const localX = e.clientX - stageRect.left - stage.clientLeft;
    const localY = e.clientY - stageRect.top - stage.clientTop;

    p.pointerVx = localX - p.lastPointerX;
    p.pointerVy = localY - p.lastPointerY;
    p.lastPointerX = localX;
    p.lastPointerY = localY;
    p.targetX = localX;
    p.targetY = localY;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;

    const tip = p.nodes[SEGMENTS];
    if (tip) {
      const flingX = Math.max(-28, Math.min(28, p.pointerVx * 0.88));
      const flingY = Math.max(-20, Math.min(20, p.pointerVy * 0.72));
      tip.oldX = tip.x - flingX;
      tip.oldY = tip.y - flingY;
      p.angVel += -flingX * 0.015;
    }

    p.dragging = false;
    p.pointerId = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    startLoopRef.current();
  };

  const triggerSwing = () => {
    const p = physRef.current;
    const tip = p.nodes[SEGMENTS];
    if (!tip) return;
    tip.oldX = tip.x - 22;
    p.angVel = 0.25;
    startLoopRef.current();
  };

  return (
    <div ref={stageRef} className="lanyard-stage">
      {/* Top Ceiling Anchor Bracket */}
      <div className="lanyard-ceiling-bar" aria-hidden="true">
        <span className="lanyard-pin lanyard-pin--left" />
        <span className="lanyard-pin lanyard-pin--right" />
      </div>

      {/* Dynamic Curved V-Lanyard Straps + Metal Swivel Clasp */}
      <svg className="lanyard-svg" aria-hidden="true">
        <path
          ref={leftStrapRef}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="13"
          strokeLinecap="butt"
        />
        <path
          ref={rightStrapRef}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="13"
          strokeLinecap="butt"
        />

        <g ref={claspGroupRef}>
          <rect
            x="-16"
            y="-14"
            width="32"
            height="15"
            fill="var(--color-accent)"
            stroke="var(--color-ink)"
            strokeWidth="2.5"
          />
          <text
            x="0"
            y="-3"
            textAnchor="middle"
            fill="var(--color-ink)"
            fontSize="8.5"
            fontWeight="900"
          >
            DAU
          </text>
          <rect
            x="-5"
            y="1"
            width="10"
            height="15"
            fill="var(--color-paper-3)"
            stroke="var(--color-ink)"
            strokeWidth="2.5"
          />
        </g>
      </svg>

      {/* Interactive Draggable Student / Software Engineer ID Card */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`lanyard-card ${isDragging ? 'lanyard-card--dragging' : ''}`}
      >
        <div className="lanyard-card__slot-row" aria-hidden="true">
          <span className="lanyard-card__punch" />
        </div>

        <div className="lanyard-card__header">
          <p className="lanyard-card__school">
            {lang === 'vi' ? 'ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG' : 'DANANG ARCHITECTURE UNIVERSITY'}
          </p>
          <div className="lanyard-card__subbar">
            <span>{lang === 'vi' ? 'Thẻ sinh viên CNTT' : 'IT Student Pass'}</span>
            <span className="lanyard-card__cohort num">2022 - 2027</span>
          </div>
        </div>

        <div className="lanyard-card__body">
          <div className="lanyard-card__photo-wrap">
            <img
              src="/images/portrait.jpg"
              width={600}
              height={868}
              alt={PERSONAL_INFO.name}
              draggable={false}
            />
          </div>

          <dl className="lanyard-card__meta">
            <div>
              <dt>{lang === 'vi' ? 'Họ và tên' : 'Full name'}</dt>
              <dd>{PERSONAL_INFO.name}</dd>
            </div>
            <div>
              <dt>{lang === 'vi' ? 'Chuyên ngành' : 'Major'}</dt>
              <dd>{lang === 'vi' ? 'Công nghệ Thông tin' : 'Information Tech'}</dd>
            </div>
            <div>
              <dt>{lang === 'vi' ? 'Định hướng' : 'Track'}</dt>
              <dd>Fullstack Developer</dd>
            </div>
          </dl>
        </div>

        <div className="lanyard-card__footer">
          <svg
            width="96"
            height="20"
            viewBox="0 0 96 20"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <rect x="0" y="2" width="3" height="16" fill="var(--color-ink)" />
            <rect x="6" y="2" width="1.5" height="16" fill="var(--color-ink)" />
            <rect x="10" y="2" width="4" height="16" fill="var(--color-ink)" />
            <rect x="17" y="2" width="2" height="16" fill="var(--color-ink)" />
            <rect x="22" y="2" width="1.5" height="16" fill="var(--color-ink)" />
            <rect x="26" y="2" width="5" height="16" fill="var(--color-ink)" />
            <rect x="34" y="2" width="2" height="16" fill="var(--color-ink)" />
            <rect x="39" y="2" width="3.5" height="16" fill="var(--color-ink)" />
            <rect x="46" y="2" width="1.5" height="16" fill="var(--color-ink)" />
            <rect x="50" y="2" width="4" height="16" fill="var(--color-ink)" />
            <rect x="57" y="2" width="2" height="16" fill="var(--color-ink)" />
            <rect x="62" y="2" width="4.5" height="16" fill="var(--color-ink)" />
            <rect x="70" y="2" width="1.5" height="16" fill="var(--color-ink)" />
            <rect x="75" y="2" width="3" height="16" fill="var(--color-ink)" />
            <text x="82" y="14" fontSize="7" fontWeight="700" fill="var(--color-ink)">
              22
            </text>
          </svg>

          <span className="lanyard-card__status">
            {lang === 'vi' ? 'Năm cuối, Đà Nẵng' : 'Final year, Da Nang'}
          </span>
        </div>
      </div>

      {/* Accessible 44px Interactive Nudge Control + Drag Hint */}
      <button
        type="button"
        onClick={triggerSwing}
        className="lanyard-hint"
      >
        <HandGrabbing size={16} weight="bold" aria-hidden="true" />
        <span>
          {lang === 'vi' ? 'Giữ chuột kéo hoặc bấm để lắc thẻ' : 'Drag card or click to swing'}
        </span>
      </button>
    </div>
  );
};

export default StudentLanyard;
