import { useEffect, useRef } from 'react';
import JokerCard from './JokerCard';
import HandBadge from './HandBadge';
import PlayingCard from './PlayingCard';
import ConsumableBadge from './ConsumableBadge';

export default function StrategyDisplay({ plans, deck, stake }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = containerRef.current.querySelectorAll('.plan-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [plans, deck, stake]);

  if (!plans || plans.length === 0) return null;

  return (
    <div className="strategy-grid" ref={containerRef}>
      {plans.map((plan, idx) => (
        <div 
          key={`${deck}-${stake}-${idx}`} 
          className="plan-card scroll-slide-up"
        >
          <div className="plan-card-left">
            <h3>{plan.title}</h3>
            <p className="plan-description" style={{ marginTop: '0.5rem', fontStyle: 'italic', color: '#999' }}>
              {plan.description}
            </p>
            <div className="plan-content">
              <ul>
                {plan.bulletPoints.map((bp, i) => (
                  <li key={i}>{bp}</li>
                ))}
              </ul>
            </div>
            
            <div className="assets-section">
              <div className="assets-row-forced">
                {plan.bestHands && plan.bestHands.length > 0 && (
                  <div className="assets-group">
                    <h4>Best Hands:</h4>
                    {plan.bestHands.map((hand, i) => (
                      <HandBadge key={i} name={hand.name} level={hand.level} chips={hand.chips} mult={hand.mult} />
                    ))}
                  </div>
                )}
                
                {plan.bestCards && plan.bestCards.length > 0 && (
                  <div className="assets-group">
                    <h4>Best Cards:</h4>
                    <div className="cards-group">
                      {plan.bestCards.map((card, i) => (
                        <PlayingCard key={i} rank={card.rank} suit={card.suit} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {((plan.planets && plan.planets.length > 0) || (plan.tarots && plan.tarots.length > 0)) && (
                <div className="assets-row-forced consumables-row">
                  {plan.planets && plan.planets.length > 0 && (
                    <div className="assets-group">
                      <h4>Key Planets:</h4>
                      <div className="consumables-group">
                        {plan.planets.map((p, i) => (
                          <ConsumableBadge key={i} name={p} type="Planet" />
                        ))}
                      </div>
                    </div>
                  )}

                  {plan.tarots && plan.tarots.length > 0 && (
                    <div className="assets-group">
                      <h4>Key Tarots:</h4>
                      <div className="consumables-group">
                        {plan.tarots.map((t, i) => (
                          <ConsumableBadge key={i} name={t} type="Tarot" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          <div className="plan-card-right">
            {plan.jokers && plan.jokers.length > 0 && (
              <>
                <h4>Key Jokers</h4>
                <div className="joker-grid-right">
                  {plan.jokers.map((joker, i) => (
                    <JokerCard key={i} joker={joker} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
