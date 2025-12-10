import { useState } from "react";
import './BotonStar.css';

function BotonStar() {
    const [favorito, setFavorito] = useState(false);

    function handleClick() {
        setFavorito(!favorito);
    }

    return (<button className="star-button" onClick={handleClick}>{favorito? "★" : "☆"}</button>);
}

export default BotonStar;