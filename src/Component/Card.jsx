import React, { useEffect, useState } from 'react'
import "./index.css"
import img1 from "../assets/Photo by Peter Idowu.png"
import img2 from "../assets/Photo by Matteo Minoglio.png"
import img3 from "../assets/Photo by Joe Gardner.png"
import img4 from "../assets/Photo by Hayes Potter.png"
import img5 from "../assets/Photo by Franco Figueroa.png"
import img6 from "../assets/Photo by Daniil Lobachev.png"
import img7 from "../assets/Photo by Chris Zhang.png"
import img8 from "../assets/Photo by Brooke Cagle.png"
import img9 from "../assets/Photo by Amin RK.png"
import img10 from "../assets/Photo by Joe Gardner.png"



const Card = () => {
    const [AllData, setAllData] = useState([]);
    const images=[img1,img2,img3,img4,img5,img6,img7,img8,img9,img10]

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(data => data.json())
            .then(data => setAllData(data))
            .catch(err => console.log(err))
    }, [])
    console.log(AllData)
    return (
        <div>
            <div className="main-container">
                {AllData.map((value,index) => {
                    return (
                        <div className="card-item" key={value.id}>
                            <img src={images[index]} alt="card-item-img" />
                            <h2>{value.name}</h2>
                            <p>{value.email}</p>
                            <p>user works at company name. where does the user live address and phone of
                                the person with complete text</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Card;