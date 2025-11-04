import Navbar from './Navbar'
import FirstPage from './FirstPage'
import SecondPage from './SecondPage'
import ThirdPage from './ThirdPage'
import Footer from './Footer'
import LoginPage from './LoginPage'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Home = () => {
    return (
        <div>
            <FirstPage />
            <SecondPage />
            <ThirdPage />
        </div>
    )
}

export default Home
