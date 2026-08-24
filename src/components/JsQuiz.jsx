import React, { useContext, useEffect, useState } from "react";
import cardDataContext from "../contexts/cardDataContext";
import loadQuestionsAnswers from "./loadQ&A.js";

function JsQuiz() {
  const { cardNumber, setCardNumber, setBarPercentage } =
    useContext(cardDataContext);

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { questions: q, answers: a } = await loadQuestionsAnswers();
      setQuestions(q);
      setAnswers(a);
    };
    fetchData();
  }, []);

  function decodeHTMLEntities(text) {
    const txt = document.createElement("textarea");
    txt.innerHTML = text;
    return txt.value;
  }

  const loadNextQuestion = () => {
    console.log("The card number before pressing 'Next' button : ", cardNumber);
    console.log(cardNumber);
    if (cardNumber > 20) return;
    const newCardNumber = cardNumber + 1;
    let barPercentage = Math.round((newCardNumber / questions.length) * 100);
    setCardNumber(newCardNumber);
    setShowAnswer(false);
    setBarPercentage(barPercentage);
  };

  const loadPrevQuestion = () => {
    console.log(
      "The card number before pressing 'Previous' button : ",
      cardNumber,
    );
    if (cardNumber < 1) return;
    const newCardNumber = cardNumber - 1;
    let barPercentage = Math.round((newCardNumber / questions.length) * 100);
    setCardNumber(newCardNumber);
    setShowAnswer(false);
    setBarPercentage(barPercentage);
  };

  const handleShowAnswer = (e) => {
    e.preventDefault();
    setShowAnswer(!showAnswer);
  };

  return (
    <>
      <div className="bg-white border border-gray-300 rounded-t-xl px-10 py-16 min-h-[280px] flex items-center justify-center">
        <div className="text-center text-2xl font-semibold leading-snug text-black">
          {
            //This is the area where either question or answer is displayed
            showAnswer
              ? decodeHTMLEntities(answers[cardNumber - 1])
              : decodeHTMLEntities(questions[cardNumber - 1])
          }
        </div>
      </div>

      <div className="bg-white border border-gray-300 border-t-0 rounded-b-xl px-5 py-5 flex justify-between items-center">
        <button
          className="text-sm font-medium text-gray-700 hover:text-black px-3 py-2"
          onClick={loadPrevQuestion}
          disabled={cardNumber === 1 || showAnswer}
        >
          ‹ Previous
        </button>
        <button
          className="text-sm font-medium text-gray-700 hover:text-black px-3 py-2"
          onClick={handleShowAnswer}
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
        <button
          className="text-sm font-medium text-gray-700 hover:text-black px-3 py-2"
          onClick={loadNextQuestion}
          disabled={cardNumber === 20 || showAnswer}
        >
          Next ›
        </button>
      </div>
    </>
  );
}

export default JsQuiz;
