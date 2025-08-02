import logoImg from '../assets/quiz-logo.png';
import '../../src/index.css';


export default function Header() {
    return <header>
        <img src={logoImg} alt='Quiz logo' />
        <h1>Quiz</h1>
    </header>
}