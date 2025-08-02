import completeLogo from '../assets/quiz-complete.png'
import quizQuestions from '../questions'


export default function Summary({ userAnswers }) {

    const skippedAnswers = userAnswers.filter(answer => answer === null);
    const correctAnswer = userAnswers.filter((answer, index) => answer === quizQuestions[index].answers[0]);

    const skippedAnswersShare = Math.round((skippedAnswers.length / userAnswers.length) * 100);
    const correctAnswersShare = Math.round((correctAnswer.length / userAnswers.length) * 100);
    const wrongAnswerShare = 100 - skippedAnswersShare - correctAnswersShare

    return (
        <div id="summary">
            <img src={completeLogo} alt="Quiz Completed" />

            <div id="summary-stats">
                <p>
                    <span className='number'>{skippedAnswersShare}%</span>
                    <span className='text'>skipped</span>

                </p>
                <p>
                    <span className='number'>{correctAnswersShare}%</span>
                    <span className='text'>answered correctly</span>

                </p>
                <p>
                    <span className='number'>{wrongAnswerShare}%</span>
                    <span className='text'>answered incorrectly</span>

                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                    let varyCss = 'user-answer';
                    if (answer === null) {
                        varyCss += 'skipped';
                    }
                    else if (answer === quizQuestions[index].answers[0]) {
                        varyCss += 'correct';
                    } else {
                        varyCss += 'wrong'
                    }

                    return (
                        <li key={index}>
                            <h3>{index + 1}</h3>
                            <p className='question'> {quizQuestions[index].text}</p>
                            <p className={varyCss}>{answer ?? "skipped"}</p>
                        </li>
                    )
                })}

            </ol>

        </div>

    )
}