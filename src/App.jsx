import { useState, useEffect } from 'react';
import Selector from './components/Selector';
import StrategyDisplay from './components/StrategyDisplay';
import FluidBackground from './components/FluidBackground';
import { decks, stakes, getStrategies } from './data/strategies';

function App() {
  const [loading, setLoading] = useState(true);
  const [showPlans, setShowPlans] = useState(false);
  const [selectedDeck, setSelectedDeck] = useState("");
  const [selectedStake, setSelectedStake] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedDeck && selectedStake) {
      setShowPlans(true);
    }
  }, [selectedDeck, selectedStake]);

  const plans = selectedDeck && selectedStake ? getStrategies(selectedDeck, selectedStake) : [];

  return (
    <>
      <FluidBackground />
      {loading ? (
        <div className="loading-screen">
          <div className="loading-content">
            <h1 className="loading-text">LOADING...</h1>
            <div className="loading-bar-container">
              <div className="loading-bar-fill"></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="app-container fade-in">
          <div className={`header-section ${showPlans ? 'shifted' : 'centered'}`}>
            <h1>Balatro Insight</h1>
            <p className="subtitle">Created by Pranav</p>
            
            <div className="selector-panel">
              <Selector 
                label="Select Deck" 
                options={decks} 
                value={selectedDeck} 
                onChange={setSelectedDeck} 
              />
              <Selector 
                label="Select Stake" 
                options={stakes} 
                value={selectedStake} 
                onChange={setSelectedStake} 
              />
            </div>
          </div>

          {showPlans && (
            <div className="plans-container">
              <StrategyDisplay plans={plans} deck={selectedDeck} stake={selectedStake} />
              
              <footer className="footer-credits">
                All copyrights belong to the creator LocalThunk
              </footer>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default App;
