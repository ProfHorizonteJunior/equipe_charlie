import React, { useState, useEffect } from 'react';
function Usuario() {

    const [usuarios, setUsuarios] = useState([]);
    const [filtro, setFiltro] = useState(localStorage.getItem('filtro') || '');

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsuarios(data));
    }, []);


    const handleFiltroChange = (e) => {
        const valor = e.target.value;
        setFiltro(valor);
        localStorage.setItem('filtro', valor);
    };

    const usuariosFiltrados = usuarios.filter(usuario =>
        usuario.name.toLowerCase().includes(filtro.toLowerCase())
    );
    return (
        <div>
            <h1>Lista de Usuários</h1> 
            <input
                type="text"
                placeholder="Filtrar por nome"     
                value={filtro}
                onChange={handleFiltroChange}
            />
            <div>
                {usuariosFiltrados.map(usuario => (
                    <div key={usuario.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                        <h2>{usuario.name}</h2>
                        <p>Email: {usuario.email}</p>
                        <p>Telefone: {usuario.phone}</p>
                    </div>
                ))}
            </div>
        </div>
    );  
}
export default Usuario;
