import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Loader from "../shared/Loader";
import Error from "../shared/Error";
import StartScreen from "../features/quiz/StartScreen";
import Question from "../features/quiz/Question";
import Timer from "../features/quiz/Timer";
import NextButton from "../features/quiz/NextButton";
import FinishScreen from "../features/quiz/FinishScreen";

const SECS_PER_QUESTION = 30;

const initState = {
  questions: [],
  // 'loading', 'error', 'ready', 'active', 'finished'
  status: "loading",
  index: 0,
  answer: null,
  secondsRemaining: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    case "start":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };
    case "newAnswer":
      return {
        ...state,
        answer: action.payload,
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "finish":
      return {
        ...state,
        status: "finished",
      };
    case "restart":
      return { ...initState, questions: state.questions, status: "ready" };
    default:
      throw new Error("Action unkonwn");
  }
};

function App() {
  const [{ questions, status, index, answer, secondsRemaining }, dispatch] =
    useReducer(reducer, initState);

  const numQuestions = questions.length;

  useEffect(function () {
    fetch("http://localhost:9000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed", payload: err }));
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="main">
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Question
              question={questions[index]}
              answer={answer}
              dispatch={dispatch}
            />
            <footer>
              <Timer secondsRemaining={secondsRemaining} />
              <NextButton
                answer={answer}
                numQuestions={numQuestions}
                index={index}
                dispatch={dispatch}
              />
            </footer>
          </>
        )}
        {status === "finished" && <FinishScreen dispatch={dispatch} />}
      </main>
    </div>
  );
}

export default App;
