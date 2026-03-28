import {languages} from './languages.js'
import Language from './Language.jsx'
import { useState } from 'react';
import { clsx } from 'clsx';
import {getFarewellText} from './utils.js';
import { getRandomWord } from './utils.js';
import React from 'react'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'


export default function App(){


//state values
const [currentWord, setCurrentWord] = useState(()=>getRandomWord());
const[guessedLetters ,setGuessedLettters]=useState([]);



//derived state value
const wrongGuessCount=guessedLetters.filter(
  letter=> !currentWord.includes(letter)
).length;

const isGameWon=currentWord.split('').every(
  letter=> guessedLetters.includes(letter)
)

const isGameLost=wrongGuessCount>=languages.length-1;

const isGameOver=isGameWon || isGameLost;

const lastGuessedLetter=guessedLetters[guessedLetters.length-1];
const isLastGuessIncorrect=lastGuessedLetter && !currentWord.includes(lastGuessedLetter);


//static values
const alphabet = 'qwertyuiopasdfghjklzxcvbnm';
 const { width, height } = useWindowSize()

const languageComponents=languages.map(
  
  (language,idx)=>{

    const isLanguageLost=idx<wrongGuessCount;

    return <Language  key={language.name}  
     langProps={language}
     strike={isLanguageLost}
    />

    }
)


let letterElements=currentWord.split('').map(
  (letter,idx)=>{


const revealLetter= isGameOver || guessedLetters.includes(letter);

const className=clsx(
  'letter',
  {
    missingLetter: isGameLost&& !guessedLetters.includes(letter)
  }
)

  
    return <span 
      className={className}
       key={idx}>
      { revealLetter? letter.toUpperCase() : ''}
      </span>
      }
      
)






function addGuessedLetter(letter){
  // Function to handle saving the guessed letter
  setGuessedLettters(prevLetters=>prevLetters.includes(letter)?prevLetters:[...prevLetters, letter]);
}




const keyboardElements=alphabet.split('').map(
  (letter)=>{
    
    const isGuessed= guessedLetters.includes(letter);
    const isCorrect=isGuessed && currentWord.includes(letter);
    const isWrong=isGuessed && !currentWord.includes(letter);
    
    const className=clsx(
      {
        correct: isCorrect,
        wrong: isWrong,
      }
    )
    
    return(
      <button key={letter}
      className={className}
      disabled={isGameOver}
       onClick={()=>addGuessedLetter(letter)}>
       {letter.toUpperCase()}
      </button>
    )
  }
)





const gameStatusClass=clsx(
  'game-status',
  {
    won: isGameWon,
    lost: isGameLost,
    farewell: isLastGuessIncorrect && !isGameOver,
  }
)



function resetGame(){
  setGuessedLettters([]);
  setCurrentWord(getRandomWord());
}





  return(
   <main>
    <header>
       <h1>Assembly: Endgame</h1>
            <p>Guess the word within 8 attempts to keep the 
             programming world safe from Assembly!</p>
    </header>




    <section className={gameStatusClass}>
      {
       (!isGameOver && isLastGuessIncorrect)?(
         <p className='farewell-message'>{getFarewellText(languages[wrongGuessCount-1].name)}</p>
       )
       :
     (
      isGameWon?(
          <>
           <Confetti
           width={width}
          height={height}
          recycle={false}
            numberOfPieces={2000}
           /> 
            <h2>You Win !!</h2>
           <p>Well Done 🎉🎊</p>
            </>
        )
        :
        (
          isGameLost&&(
          <>
            <h2>You Lose !!</h2>
            <p>Better Luck Next Time 😢</p>
            <p className='ans'>The word was: <strong>{currentWord.toUpperCase()}</strong></p>
          </>
          )
        )
     )
  }
    </section>



<section className='allLang'>
    <section className='languages'>
    {languageComponents}
    </section>
 </section>

<section className='word'>
{letterElements}
</section>

<section className='keyboard'>
    {keyboardElements}
</section>

{isGameOver && (
  <button className='newGame'
  onClick={resetGame}>
    New Game
  </button>
)}


   </main>
  )
}