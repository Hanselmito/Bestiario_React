import { useState } from "react";
import './BotonLike.css';

function BotonLike() {
    const [likes, setLikes] = useState(0);
    const handleLike = () => {
        setLikes(likes + 1);
    }
    return (
        <button onClick={handleLike}>
            👍 {likes}
        </button>
    );
}

export default BotonLike;