import { useState } from "react";

function FormularioAcademico({ persona, setpersona, siguiente, anterior }) {
    
    const [Nuevocurso, setNuevocurso] = useState("");

    const agregarCurso = () => {
        if (Nuevocurso.trim() === "") {
            alert("Ingrese el nombre del curso.");
            return;

        };

        setpersona({
            ...persona,
            cursos: [
                ...persona.cursos, Nuevocurso
            ]
        });

        setNuevocurso("");

    };

    const eliminarCurso = (indice) => {
        const cursosActualizados = persona.cursos.filter(
            (_, i) => i !== indice);
        setpersona({

            ...persona, 
            cursos: cursosActualizados 

        });
    };

    const continuar = (e) => {
        e.preventDefault();
        if (persona.nivel.trim() === "")
          {
            alert("Ingresar su nivel academico")
      
            return; 
        }
      
        if (persona.institucion.trim() === "")
          {
            alert("Ingresar la institución")
      
            return; 
        }

        if (persona.titulo.trim() === "")
          {
            alert("Ingresar el título")
      
            return; 
        }
      
        if (persona.anio_graduacion.trim() === "")
          {
            alert("Ingresar el año de graduación")
      
            return; 
        }

        if (persona.cursos.length === 0) {
            alert("Ingresar al menos un curso");
            return;
        }
      
        if (siguiente) {
          siguiente();
        }
    };

    const regresar = () => {
        if (anterior) {
            anterior();
        }
    };

    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de aprendices</h2>
                <form onSubmit={continuar}>
                    <select
                        value={persona.nivel}
                        onChange={(e) =>
                            setpersona({...persona,nivel: e.target.value
                            })
                        }
                    >  
                        <option value="">Seleccione</option>
                        <option>Técnico</option>
                        <option>Tecnólogo</option>
                        <option>Profesional</option>
                    </select>
                    <div className="grupo">
                        <label>Institución</label>
                        <input type="text" placeholder="Ingrese su institución" 
                        value={persona.institucion}
                        onChange={(e) => setpersona({...persona, institucion: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Título</label>
                        <input type="text" placeholder="Ingrese su título" 
                        value={persona.titulo}
                        onChange={(e) => setpersona({...persona, titulo: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Año de graduación</label>
                        <input type="number" placeholder="Ingrese el año de graduación" 
                        value={persona.anio_graduacion}
                        onChange={(e) => setpersona({...persona, anio_graduacion: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Cursos realizados</label>

                        <div className="cursos-agregar">
                            <input type="text" placeholder="Ejemplo React" 
                                value={Nuevocurso}
                                onChange={(e) => setNuevocurso(e.target.value)} />
                            <button type="button" onClick={agregarCurso}>
                                + Agregar curso
                            </button>
                        </div>

                        <div className="lista-cursos">
                            {
                                persona.cursos.map(
                                    (curso, indice) => (
                                        <div className="curso"
                                             key={indice}>
                                            <span>
                                                {curso}
                                            </span>
                                            <button type="button" onClick={() => 
                                                eliminarCurso(indice)}>
                                                Eliminar
                                            </button>
                                        </div>
                                    )
                                )
                            }
                        </div>
                    </div>
                    <div className="grupo">
                        <button type="submit">
                            Continuar registro
                        </button>
                    </div>
                    <div className="boton2">
                        <button type="button" onClick={regresar}>
                            Anterior
                        </button>
                    </div>
                </form>
            </div>
        </section>
        </>
    )
}
export default FormularioAcademico;