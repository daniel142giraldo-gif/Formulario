import { useState } from "react";

function FormularioDatos({ siguiente, persona, setpersona }) {
    

    const continuar = (e) => {
        e.preventDefault();
        if (persona.nombre.trim() === "")
          {
            alert("Ingresar nombre completo")
      
            return; 
        }
      
        if (persona.edad.trim() === "")
          {
            alert("Ingresar la edad")
      
            return; 
        }

        if(persona.edad < 1 || persona.edad >= 100) {
            alert("La edad debe estar entre 1 y 100")
            return;
        }

        if (persona.ciudad.trim() === "")
          {
            alert("Ingresar la ciudad") 
      
            return; 
        }
      
        if (persona.correo.trim() === "")
          {
            alert("Ingresar correo electronico")
      
            return; 
        }

        const excorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!excorreo.test(persona.correo.trim())) {
            alert("Ingrese un correo electrónico válido");
            return;
        }

        if (persona.programa.trim() === "")
          {
            alert("Ingresar nombre del programa")
      
            return; 
        }
      
        if (persona.ficha.trim() === "")
          {
            alert("Ingresar la ficha")
      
            return; 
        }
      
        if (persona.jornada.trim() === "")
          {
            alert("Seleccione la jornada")
      
            return; 
        }
      
        if (siguiente) {
          siguiente();
        }
    };
    
    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de aprendices</h2>
                <form onSubmit={continuar}>
                    <div className="grupo">
                        <label>Fotografia</label>
                        <input type="file" accept="image/*" 
                        onChange={(e) =>
                            setpersona({
                                ...persona,
                                foto: e.target.files[0]
                            })
                        } />
                    </div>
                    <div className="grupo">
                        <label>Nombre completo</label>
                        <input type="text" placeholder="Ingrese su nombre completo" 
                        value={persona.nombre}
                        onChange={(e) => setpersona({...persona, nombre: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Edad</label>
                        <input type="number" placeholder="Ingrese su edad" 
                        value={persona.edad}
                        onChange={(e) => setpersona({...persona, edad: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Ciudad</label>
                        <input type="text" placeholder="Ingrese su ciudad" 
                        value={persona.ciudad}
                        onChange={(e) => setpersona({...persona, ciudad: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Programa de formacion</label>
                        <input type="text" placeholder="Ingrese su programa" 
                        value={persona.programa}
                        onChange={(e) => setpersona({...persona, programa: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Correo electrónico</label>
                        <input type="email" placeholder="Ingrese su correo electrónico" 
                        value={persona.correo}
                        onChange={(e) => setpersona({...persona, correo: e.target.value})} />
                    </div>
                    
                    <div className="grupo">
                        <label>Numero de Ficha</label>
                        <input type="number" placeholder="Ingrese su ficha" 
                        value={persona.ficha}
                        onChange={(e) => setpersona({...persona, ficha: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Jornada</label>
                        <select value={persona.jornada} onChange={(e) => setpersona({...persona, jornada: e.target.value})}>
                            <option value="Mañana">Mañana</option>
                            <option value="Tarde">Tarde</option>
                            <option value="Noche">Noche</option>
                            <option value="Mixta">Mixta</option>
                        </select>
                    </div>
                    <div className="grupo">
                        <button type="submit">
                            Continuar registro
                        </button>
                    </div>
                </form>
            </div>
        </section>
        </>
    )
};
export default FormularioDatos;