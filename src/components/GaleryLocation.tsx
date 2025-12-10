import type { Entrada } from "../types/entrada";
import type { Lugar } from "../types/lugare";
import "./GaleryLocation.css";

interface GaleryLocationProps {
    entradaMostrada: Entrada;
}

function GaleryLocation({ entradaMostrada }: GaleryLocationProps) {

    return (
        <div className="galeria-lugares">
            {entradaMostrada.lugares && entradaMostrada.lugares.map((lugar: Lugar) => (
                <div key={lugar.id} className="lugar-item">
                    <img src={lugar.imagen} alt={lugar.nombre} className="lugar-imagen" />
                    <h3 className="lugar-nombre">{lugar.nombre}</h3>
                </div>
            ))}
        </div>
    );
}

export default GaleryLocation;