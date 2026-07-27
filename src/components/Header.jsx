import trollFace from "../assets/trollFace.png"
import "../style/header.css"

function Header(){
    return(
        <>
            <header>
                <img src={trollFace} alt="TOLLL FACEEEE LOGOOOO" />
                <h1>Meme Generator</h1>
            </header>
        </>
    )
}

export default Header