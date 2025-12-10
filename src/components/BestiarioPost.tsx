import { useState } from "react";
import type { Entrada } from "../types/entrada";
import type { Monstruo } from "../types/monstruo";
import LikesButton from "./BotonLike";
import StarButton from "./BotonStar";
import FilterBestiario from "./FilterBestiario";
import './BestiarioPost.css';

interface BestiarioPostProps {
    entradaMostrada : Entrada
};

function BestiarioPost( {entradaMostrada} : BestiarioPostProps) {
    const [monstruosFiltrados, setMonstruosFiltrados] = useState<Monstruo[]>(entradaMostrada.monstruos);

    return (
        <div className="bestiario-container">
            <h2 className="bestiario-titulo">Lista de Monstruos</h2>
            <FilterBestiario 
                monstruos={entradaMostrada.monstruos} 
                onFilter={(filteredMonstruos: Monstruo[]) => {
                    setMonstruosFiltrados(filteredMonstruos);
                }
            } />
            <div className="monstruos-grid">
                {monstruosFiltrados.map((monstruo: Monstruo) => (
                    <div key={monstruo.id} className="monstruo-card">
                        <div className="monstruo-header">
                            <h3 className="monstruo-nombre">{monstruo.nombre}</h3>
                            <p className="monstruo-titulo">{monstruo.titulo}</p>
                            <br />
                            <StarButton /> <LikesButton />
                        </div>
                        <div className="monstruo-imagen-container">
                            <img 
                                src={monstruo.imagen} 
                                className="monstruo-imagen"
                            />
                        </div>
                        <div className="monstruo-info">
                            
                            <div className="monstruo-detalle">
                                <span className="detalle-label">Clase:</span>
                                <span className="detalle-valor">{monstruo.clase}</span>
                            </div>
                            
                            <div className="monstruo-detalle">
                                <span className="detalle-label">Hostilidad:</span>
                                <div className={`hostilidad-estrellas hostilidad-${monstruo.hostilidad.toLowerCase()}`}>
                                    {'★'.repeat(
                                        monstruo.hostilidad === 'Bajo' ? 3 :monstruo.hostilidad === 'Medio' ? 4 :monstruo.hostilidad === 'Alto' ? 5 : 6
                                    )}
                                </div>
                            </div>
                            
                            <div className="monstruo-detalle">
                                <span className="detalle-label">Debilidades:</span>
                                <div className="detalle-tags">
                                    {monstruo.debilidades.map((debilidad, index) => (
                                        <span key={index} className="tag tag-debilidad">{debilidad}</span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="monstruo-detalle">
                                <span className="detalle-label">Elementos:</span>
                                <div className="detalle-tags">
                                    {monstruo.Elementos.map((elemento, index) => (
                                        <span key={index} className="tag tag-elemento">{elemento}</span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="monstruo-detalle">
                                <span className="detalle-label">Estados:</span>
                                <div className="detalle-tags">
                                    {monstruo.Estados.map((estado, index) => (
                                        <span key={index} className="tag tag-estado">{estado}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {monstruosFiltrados.length === 0 && (
                <p className="sin-monstruos">No se encontraron monstruos con esos criterios.</p>
            )}
        </div>
        
    );
}

export default BestiarioPost;