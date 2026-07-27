import "../style/main-content.css"
import { useState, useEffect, use } from "react"

function MainContent(){
    const [meme, setMeme] = useState({
        topText: "Ali Agha",
        bottomText: "Rart to cocheeehhh",
        imageUrl: "http://i.imgflip.com/1bij.jpg"
    })
    const [allMemes, setAllMemes] = useState([])

    function handleChange(event){
        const {value, name} = event.currentTarget
        setMeme(prevMeme => ({
            ...prevMeme,
            [name] : value
        }))
    }

    function randomMeme(e){
        e.preventDefault()
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const randomMeme = allMemes[randomNumber].url
        setMeme(prevMeme => ({
            ...prevMeme,
            imageUrl : randomMeme
    }))
    }

    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(response => response.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])

    return(
        <>
            <main>
                <form action="" className="meme-form">

                    <div className="div-fields">

                        <div className="field">
                            <label htmlFor="topText" id="lable-top-text">Top text:</label>
                            <input
                            type="text"
                            name="topText"
                            id="input-top-text"
                            placeholder="The text on the top of image"
                            onChange={handleChange}
                            value={meme.topText} />
                        </div>
                        <div className="field">
                            <label htmlFor="bottomText">Buttom text:</label>
                            <input
                            type="text"
                            name="bottomText"
                            placeholder="The text on the buttom of image"
                            onChange={handleChange}
                            value={meme.bottomText}
                            />
                        </div>

                    </div>

                    <button onClick={randomMeme} >Get a meme image</button>
                </form>

                <div className="father-img-div">
                    <div className="img-div">
                        <img src= {meme.imageUrl} alt="meme image" />
                        <span className="top-text">{meme.topText}</span>
                        <span className="bottom-text">{meme.bottomText}</span>
                    </div>
                </div>
            </main>
        </>
    )
}

export {MainContent}