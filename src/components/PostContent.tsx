import type { Entrada } from "../types/entrada";
import "./PostContent.css";

interface PostContentProps {
  entrada: Entrada;
}

function PostContent({ entrada }: PostContentProps) {
  return (
    <div className="post-content">
      <h2 className="post-content__title">{entrada.titular}</h2>
      <img
        className="post-content__image"
        alt={entrada.titular}
        src={entrada.imagen}
      />
      <p className="post-content__text">{entrada.cuerpo}</p>
      <div className="post-content__social">
      </div>
    </div>
  );
}

export default PostContent;