import { useLayoutEffect, useRef } from "react";
import { Link2, Wallet, Sparkles, ShieldCheck, FileCode2, BrainCircuit } from "lucide-react";
import RevealText from "../../ui/RevealText";
import { gsap, prefersReducedMotion } from "../../../lib/gsap";
import { useHorizontalScroll } from "../../ui/HorizontalScroll";

const BLOCKS = 5;
const NEURAL_LAYERS = [3, 4, 4, 2];

export default function Web3Panel() {
  const rootRef = useRef(null);
  const { containerAnimation, isHorizontal } = useHorizontalScroll();

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const scrollTriggerConfig = isHorizontal
        ? { trigger: rootRef.current, containerAnimation, start: "left 75%", end: "left 15%", scrub: 0.6 }
        : { trigger: rootRef.current, start: "top 70%" };

      gsap.fromTo(
        ".web3-block",
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, stagger: 0.12, duration: 0.5, ease: "back.out(2)", scrollTrigger: scrollTriggerConfig }
      );
      gsap.utils.toArray(".web3-chain-link").forEach((el) => {
        gsap.set(el, { scaleX: 0 });
        gsap.to(el, { scaleX: 1, duration: 0.5, transformOrigin: "left center", scrollTrigger: scrollTriggerConfig });
      });

      gsap.fromTo(
        ".web3-neural circle",
        { opacity: 0 },
        { opacity: 1, stagger: 0.03, duration: 0.6, scrollTrigger: scrollTriggerConfig }
      );
      gsap.to(".web3-neural circle", {
        opacity: 0.4,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, repeat: -1 },
        ease: "sine.inOut",
      });
      gsap.utils.toArray(".web3-neural line").forEach((el) => {
        gsap.set(el, { strokeDasharray: 100, strokeDashoffset: 100 });
        gsap.to(el, { strokeDashoffset: 0, duration: 1, scrollTrigger: scrollTriggerConfig });
      });

      gsap.to(".web3-float", {
        y: "-=14",
        rotate: 1.5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      gsap.to(".web3-orbit", {
        rotate: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [containerAnimation, isHorizontal]);

  return (
    <div ref={rootRef} className="chapter chapter--web3">
      <div className="chapter__scrim chapter__scrim--future" />
      <div className="section-inner chapter__grid">
        <div className="chapter__copy">
          <span className="eyebrow">Chapter Five — An Emerging Vision</span>
          <RevealText as="h2" by="lines" className="headline chapter__title">
            THE SEMANTIC &amp; DECENTRALIZED WEB.
          </RevealText>
          <p className="subtitle">
            Web 3.0 isn&rsquo;t one finished thing &mdash; it&rsquo;s two overlapping ideas about where the Web could go next, both still very much in progress.
          </p>

          <div className="web3-split">
            <div className="web3-split__col">
              <h4><Sparkles size={16} /> The Semantic Web</h4>
              <p className="body-text">
                A W3C vision, proposed by Tim Berners-Lee himself: give data meaning that machines can understand, not just humans — so software can reason across websites, not merely display them.
              </p>
            </div>
            <div className="web3-split__col">
              <h4><Link2 size={16} /> The Blockchain &ldquo;Web3&rdquo;</h4>
              <p className="body-text">
                A separate, more recent movement: using blockchains to decentralize ownership and control, moving away from a handful of large platforms toward open, user-owned infrastructure.
              </p>
            </div>
          </div>

          <div className="chapter__mini-grid">
            <div className="mini-stat"><BrainCircuit size={16} /> Artificial intelligence &amp; machine reasoning</div>
            <div className="mini-stat"><ShieldCheck size={16} /> Decentralization &amp; digital ownership</div>
            <div className="mini-stat"><FileCode2 size={16} /> Smart contracts &amp; decentralized apps (dApps)</div>
          </div>

          <div className="chapter__examples">
            <span className="chapter__examples-label">Early, still-evolving examples</span>
            <p className="body-text">Ethereum · MetaMask · Uniswap</p>
          </div>
        </div>

        <div className="web3-stage">
          <div className="web3-orbit" aria-hidden="true" />

          <svg className="web3-neural" viewBox="0 0 220 180" aria-hidden="true">
            {NEURAL_LAYERS.map((count, li) =>
              Array.from({ length: count }).map((_, ni) => {
                const x = 20 + li * 60;
                const y = 20 + ni * (160 / (count - 1 || 1));
                if (li === NEURAL_LAYERS.length - 1) return <circle key={`${li}-${ni}`} cx={x} cy={y} r="4" className="web3-node" />;
                const nextCount = NEURAL_LAYERS[li + 1];
                return (
                  <g key={`${li}-${ni}`}>
                    <circle cx={x} cy={y} r="4" className="web3-node" />
                    {Array.from({ length: nextCount }).map((_, nj) => {
                      const nx = 20 + (li + 1) * 60;
                      const ny = 20 + nj * (160 / (nextCount - 1 || 1));
                      return <line key={`l-${li}-${ni}-${nj}`} x1={x} y1={y} x2={nx} y2={ny} />;
                    })}
                  </g>
                );
              })
            )}
          </svg>

          <div className="web3-chain">
            {Array.from({ length: BLOCKS }).map((_, i) => (
              <div className="web3-chain__item" key={i}>
                <div className="web3-block glass-card">
                  <span className="web3-block__hash">#{(1000 + i).toString(16)}</span>
                </div>
                {i < BLOCKS - 1 && <span className="web3-chain-link" />}
              </div>
            ))}
          </div>

          <div className="web3-float web3-float--wallet glass-card">
            <Wallet size={16} /> 0x4f...9ab2 connected
          </div>
          <div className="web3-float web3-float--contract glass-card">
            <FileCode2 size={16} />
            <code>function execute() {"{"} &hellip; {"}"}</code>
          </div>
        </div>
      </div>
    </div>
  );
}
