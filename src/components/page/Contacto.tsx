import { useState } from "react";


const Contacto = () => {

    //HOOKS DE ESTADO
    const [nombre, setNombre] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [enviado, setEnviado] = useState(false);



    const handleSubmit = (e:any) => {
        e.preventDefault();
        console.log('Formulario enviado', { nombre, mensaje });
        setEnviado(true);
        setMensaje('');
        setNombre('');
        setTimeout(() => {
            setEnviado(false);
        }, 2000); 
    }

    const handleNombreChange = (e:any) => {
        setNombre(e.target.value);
        console.log('Nombre cambiado:', e.target.value);
    }

    const handleMensajeChange = (e:any) => {
        setMensaje(e.target.value);
        console.log('Nombre cambiado:', e.target.value);

    }

    return (
    <main>
        <h1>Contacto</h1>

        <form className="form-contacto" onSubmit={handleSubmit}>
            <label htmlFor="nombre">Nombre:</label>
            <input 
                type="text" 
                id="nombre" 
                name="nombre" 
                required 
                value={nombre} 
                onChange={handleNombreChange}/>

            <label htmlFor="mensaje">Mensaje:</label>
            <textarea 
                id="mensaje" 
                name="mensaje"
                required
                value={mensaje}
                onChange={handleMensajeChange}></textarea>

            <button type="submit">Enviar</button>
        </form>

        

        {enviado && (
            <div id="mensaje-enviado" style={{color:'green', marginTop:'1em'}}>
                ¡Mensaje enviado!
            </div>
        )}

    </main>
    );
};

export default Contacto;