import './word-scramblle.css';
import { useState, useMemo } from 'react';
import title from '../../public/word-scramblle-logo.svg';
import InputLetters from './input-leters';


const words = ["example", "javascript", "coding", "challenge"];

export default function WordScramblle() {

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentWord = words[currentIndex];
  const [tries, setTries] = useState(0); 
  const [mistakes, setMistakes] = useState([]);
  const [resetKey, setResetKey] = useState(0);

  
  const shuffleWord = (word) => {
    const letters = word.split("");
    for (let i = letters.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [letters[i], letters[j]] = [letters[j], letters[i]]; 
  }
  return letters;
  };
  
  const shuffledLetters = useMemo(() => shuffleWord(currentWord), [currentWord]);
  
  const handleSuccess = () => {
    setTries(0);
    setResetKey(k => k + 1);
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * words.length);
    } while (randomIndex === currentIndex);
    setCurrentIndex(randomIndex);
  };

  
  const handleFailure = (wrongLetters) => {
    setTries(t => t + 1);
    setMistakes(prev => { const all = [...prev, ...wrongLetters];
    return [...new Set(all)]; });
    setResetKey(k => k + 1);
  };

  const handleRandom = () => {let randomIndex; do {
    randomIndex = Math.floor(Math.random() * words.length);
   } while (randomIndex === currentIndex);
    setCurrentIndex(randomIndex);
    setResetKey(k => k + 1);
    setMistakes([]);
  };

  const handleReset = () => {
  setTries(0);
  setMistakes([]); 
  setResetKey(k => k + 1);
  };

  return (
    <>
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
    </style>
    <div className="game-container">
      <div className="title-container">  
        <img className="title" src={title} alt="App Title" />
      </div>
      <div className="content-container">
          <div className="leters">
            <canva className="leters-canvas" id="leters-canvas">{shuffledLetters.join("")}</canva>
          </div>
      </div>
      <div className="t-m-container">
          <div className="tries">
            <span className="tries-count">Tries ({tries}/5):</span>
            {Array(5).fill(null).map((_, i) => (
              <span key={i} className={`do-it ${i < tries ? "do-it--used" : ""}`} />
            ))}
          </div>
          <div className="mistakes">Mistakes: {mistakes.length > 0 ? mistakes.join(", ") : "—"}</div>
      </div>
        <InputLetters key={resetKey} word={currentWord} onSuccess={handleSuccess} onFailure={handleFailure}/>
      <div className="button-container">
          <button className="random-btn" onClick={handleRandom}>Random</button>
          <button className="reset-btn" onClick ={handleReset}>Reset</button>
      </div>   
      
    </div>
    </>
  )
}