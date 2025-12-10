import { useState } from "react";
import type { Entrada } from "../types/entrada";
import BestiarioPost from "./BestiarioPost";
import GaleryLocation from "./GaleryLocation";
import "./TabsContent.css";

interface TabsContentProps {
    entradaMostrada: Entrada;
}

function TabsContent({ entradaMostrada }: TabsContentProps) {
    const [tabActiva, setTabActiva] = useState<'bestiario' | 'otro'>('bestiario');

    return (
        <div className="tabs-wrapper">
            <div className="tabs-container">
                <button 
                    className={`tab ${tabActiva === 'bestiario' ? 'tab-activa' : ''}`}
                    onClick={() => setTabActiva('bestiario')}
                >
                    Bestiario
                </button>
                <button 
                    className={`tab ${tabActiva === 'otro' ? 'tab-activa' : ''}`}
                    onClick={() => setTabActiva('otro')}
                >
                    Lugares
                </button>
            </div>

            <div className="tabs-content">
                {tabActiva === 'bestiario' ? (
                    <BestiarioPost entradaMostrada={entradaMostrada} />
                ) : (
                    <div className="otro-container">
                        <h2 className="otro-titulo">Galeria</h2>
                        <GaleryLocation entradaMostrada={entradaMostrada} />
                    </div>
                )}
            </div>
        </div>
    );
}

export default TabsContent;
