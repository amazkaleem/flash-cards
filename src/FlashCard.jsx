import "./App.css";
import ProgressBar from "./components/ProgressBar";
import JsQuiz from "./components/JsQuiz";
import CardContextProvider from "./contexts/CardContextProvider";

function FlashCard() {
  return (
    <CardContextProvider>
      <div class="max-w-lg mx-auto">
        <h1 class="text-2xl font-semibold mb-5 text-black">Flash Cards</h1>
        <ProgressBar />
        <JsQuiz />
      </div>
    </CardContextProvider>
  );
}

export default FlashCard;
