import {useRef, useState} from "react";
import './word-scramblle.css';

export default function OtpInput({ word, onSuccess, onFailure }) {
  const length = word.length;
  const [values, setValues] = useState(Array(length).fill(""));
  const refs = useRef([]);

  const handleChange = (e, i) => {
    const char = e.target.value.slice(-1);
    const next = [...values];
    next[i] = char;
    setValues(next);
    if (char && i + 1 < length) refs.current[i + 1].focus();
    
    const isComplete = next.every(v => v !== "");
    const isCorrect = next.join("").toLowerCase() === word.toLowerCase();

    if (isComplete && isCorrect) setTimeout(() => onSuccess(), 100);
    if (isComplete && !isCorrect){
        const wrongLetters = next
        .filter((letter, i) => letter.toLowerCase() !== word[i].toLowerCase()); 
        setTimeout(() => onFailure(wrongLetters), 100);
    }
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace" && !values[i] && i > 0)
      refs.current[i - 1].focus();
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").slice(0, length);
    setValues([...text.split(""), ...Array(length - text.length).fill("")]);
    refs.current[Math.min(text.length, length - 1)].focus();
    e.preventDefault();
  };

  return (
    <div className="container-input">
      {values.map((v, i) => (
        <input
          key={i}
          className={`validar ${v ? "validar-filled" : ""}`}
          maxLength={1}
          value={v}
          ref={el => refs.current[i] = el}
          onChange={e => handleChange(e, i)}
          onKeyDown={e => handleKeyDown(e, i)}
          onPaste={handlePaste}
        />
      ))}
    </div>
  );
}