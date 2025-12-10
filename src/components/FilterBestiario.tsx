import React, { useState } from 'react';
import type { Monstruo } from '../types/monstruo';
import './FilterBestiario.css';

interface FilterBestiarioProps {
    monstruos: Monstruo[];
    onFilter: (filteredMonstruos: Monstruo[]) => void;
}

const FilterBestiario: React.FC<FilterBestiarioProps> = ({ monstruos, onFilter }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClase, setSelectedClase] = useState('all');
    const [selectedHostilidad, setSelectedHostilidad] = useState('all');

    const types = Array.from(new Set(monstruos.map(m => m.clase)));
    const hostilities = Array.from(new Set(monstruos.map(m => m.hostilidad)));

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const handleSearch = () => {
        let filtered = monstruos;

        if (searchTerm) {
      filtered = filtered.filter(monstruo =>
        monstruo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        monstruo.titulo.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

        if (selectedClase !== 'all') {
            filtered = filtered.filter(monstruo => monstruo.clase === selectedClase);
        }

        if (selectedHostilidad !== 'all') {
            filtered = filtered.filter(monstruo => monstruo.hostilidad === selectedHostilidad);
        }
        onFilter(filtered);
    };

    const handleReset = () => {
        setSearchTerm('');
        setSelectedClase('all');
        setSelectedHostilidad('all');
        onFilter(monstruos);
    };

    React.useEffect(() => {
        handleSearch();
    }, [handleSearch, searchTerm, selectedClase, selectedHostilidad]);

    return (
        <div className="filter-bestiario">
            <div className='filter-container'>
                <div className="filter-group"></div>
                    <input
                    type="text"
                    placeholder="Buscar por nombre o título"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="filter-input"
                />
            </div>
            <br />
            <div className="filter-group">
                <select
                    value={selectedClase}
                    onChange={(e) => setSelectedClase(e.target.value)}
                    className="filter-select"
                >
                    <option value="all">Todas las Clases</option>
                    {types.map((type) => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>
            <br />
            <div className='filter-group'>
                <select
                    value={selectedHostilidad}
                    onChange={(e) => setSelectedHostilidad(e.target.value)}
                    className="filter-select"
                >
                    <option value="all">Todas las Hostilidades</option>
                    {hostilities.map((hostilidad) => (
                        <option key={hostilidad} value={hostilidad}>{hostilidad}</option>
                    ))}
                </select>
            </div>
            <br />
            <button onClick={handleReset} className="filter-reset-button">Restablecer Filtros</button>
        </div>
    );
};

export default FilterBestiario;
        