const loadQuestionsAnswers = async () => {
  let data = await fetch("https://opentdb.com/api.php?amount=20").then((res) =>
    res.json(),
  );

  const questions = data.results.map((item) => item.question);
  const answers = data.results.map((item) => item.correct_answer);

  return { questions, answers };
};

export default loadQuestionsAnswers;
