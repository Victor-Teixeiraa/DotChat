import React, { useState, useEffect, useRef } from 'react';

/**
 * Hook personalizado para animar contadores
 */
function useCountUp(end, duration = 2000, startCounting) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, startCounting]);

  return count;
}

/**
 * Componente MetricsSection - Exibe métricas e números impressionantes
 * Demonstra escala e impacto da plataforma com animação de contadores
 */
function MetricsSection() {
  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startCounting) {
            setStartCounting(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [startCounting]);

  const metrics = [
    {
      value: 2500000,
      suffix: '+',
      label: 'Mensagens processadas por dia',
      format: (val) => {
        if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
        if (val >= 1000) return `${(val / 1000).toFixed(1)}K`;
        return val.toString();
      },
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    },
    {
      value: 3200,
      suffix: '+',
      label: 'Empresas atendidas',
      format: (val) => val.toLocaleString('pt-BR'),
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
        </svg>
      )
    },
    {
      value: 15000,
      suffix: '+',
      label: 'Automações ativas',
      format: (val) => `${(val / 1000).toFixed(0)}K`,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M12 18h.01M8 6h8M8 10h8M8 14h4" />
        </svg>
      )
    },
    {
      value: 98,
      suffix: '%',
      label: 'Satisfação dos clientes',
      format: (val) => val.toString(),
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )
    }
  ];

  return (
    <section className="metrics-section" ref={sectionRef}>
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((metric, index) => {
            const count = useCountUp(metric.value, 2000, startCounting);
            return (
              <div key={index} className="metric-card">
                <div className="metric-icon">{metric.icon}</div>
                <div className="metric-number">
                  {metric.format(count)}{metric.suffix}
                </div>
                <div className="metric-label">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MetricsSection;
