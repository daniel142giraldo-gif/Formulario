import { useState } from "react";

function FormularioExperiencia({ siguiente, anterior, persona, setpersona }) {

    const [Nuevaexperiencia, setNuevaexperiencia] = useState({
        empresa: "",
        cargo: "",
        tiempo: "",
        funciones: [],
        habilidades: [],
    });

    const [NuevaFuncion, setNuevaFuncion] = useState("");
    const [NuevaHabilidad, setNuevaHabilidad] = useState("");

    const agregarFuncion = () => {

        if (NuevaFuncion.trim() === "") {
            alert("Ingrese una función.");
            return;
        }
    
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            funciones: [
                ...Nuevaexperiencia.funciones,
                NuevaFuncion
            ]
        });
    
        setNuevaFuncion("");
    };

    const eliminarFuncion = (indice) => {

        const funcionesActualizadas =
            Nuevaexperiencia.funciones.filter(
                (_, i) => i !== indice
            );
    
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            funciones: funcionesActualizadas
        });
    };

    const agregarHabilidad = () => {

        if (NuevaHabilidad.trim() === "") {
            alert("Ingrese una habilidad.");
            return;
        }
    
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            habilidades: [
                ...Nuevaexperiencia.habilidades,
                NuevaHabilidad
            ]
        });
    
        setNuevaHabilidad("");
    };

    const eliminarHabilidad = (indice) => {

        const habilidadesActualizadas =
            Nuevaexperiencia.habilidades.filter(
                (_, i) => i !== indice
            );
    
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            habilidades: habilidadesActualizadas
        });
    };

    const actualizar = (campo, valor) => {
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            [campo]: valor
        });
    };

    const agregarExperiencia = () => {
        if (Nuevaexperiencia.empresa.trim() === "") {
            alert("Ingrese la empresa.");
            return;
        }
        if (Nuevaexperiencia.cargo.trim() === "") {
            alert("Ingrese el cargo.");
            return;
        }
        if (Nuevaexperiencia.tiempo.trim() === "") {
            alert("Ingrese el tiempo de experiencia.");
            return;
        }
        if (Nuevaexperiencia.funciones.length === 0) {
            alert("Agregue al menos una función desempeñada.");
            return;
        }
        if (Nuevaexperiencia.habilidades.length === 0) {
            alert("Agregue al menos una habilidad técnica.");
            return;
        }

        setpersona({
            ...persona,
            experiencias: [
                ...(persona.experiencias || []),
                Nuevaexperiencia
            ]
        });

        setNuevaexperiencia({
            empresa: "",
            cargo: "",
            tiempo: "",
            funciones: [],
            habilidades: [],
        });
        setNuevaFuncion("");
        setNuevaHabilidad("");
    };

    const eliminarExperiencia = (indice) => {

        const experienciasActualizadas =
        (persona.experiencias || []).filter(
            (_, i) => i !== indice
        );
        setpersona({
            ...persona,
            experiencias: experienciasActualizadas
        });
    };

    const continuar = (e) => {
        e.preventDefault();
        if (persona.experiencias.length === 0) {
            alert("Ingresar una experiencia");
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
                <h2>Registro de experiencia</h2>
                <form onSubmit={continuar}>
                    <div className="grupo">
                        <label>Empresa</label>
                        <input type="text" placeholder="Ingrese su empresa" 
                        value={Nuevaexperiencia.empresa}
                        onChange={(e) => actualizar("empresa", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Cargo</label>
                        <input type="text" placeholder="Ingrese su cargo" 
                        value={Nuevaexperiencia.cargo}
                        onChange={(e) => actualizar("cargo", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Tiempo de experiencia</label>
                        <input type="text" placeholder="Ingrese su tiempo de experiencia" 
                        value={Nuevaexperiencia.tiempo}
                        onChange={(e) => actualizar("tiempo", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Funciones desempeñadas</label>
                    
                        <div className="cursos-agregar">
                            <input
                                type="text"
                                placeholder="Ejemplo: Atención al cliente"
                                value={NuevaFuncion}
                                onChange={(e) => setNuevaFuncion(e.target.value)}
                            />
                    
                            <button
                                type="button"
                                onClick={agregarFuncion}
                            >
                                + Agregar función
                            </button>
                        </div>
                    
                        <div className="lista-cursos">
                            {
                                Nuevaexperiencia.funciones.map(
                                    (funcion, indice) => (
                                        <div
                                            className="curso"
                                            key={indice}
                                        >
                                            <span>
                                                {funcion}
                                            </span>
                    
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    eliminarFuncion(indice)
                                                }
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    )
                                )
                            }
                        </div>
                    </div>
                    <div className="grupo">
                        <label>Habilidades Técnicas</label>
                    
                        <div className="cursos-agregar">
                            <input
                                type="text"
                                placeholder="Ejemplo: React"
                                value={NuevaHabilidad}
                                onChange={(e) => setNuevaHabilidad(e.target.value)}
                            />
                    
                            <button
                                type="button"
                                onClick={agregarHabilidad}
                            >
                                + Agregar habilidad
                            </button>
                        </div>
                    
                        <div className="lista-cursos">
                            {
                                Nuevaexperiencia.habilidades.map(
                                    (habilidad, indice) => (
                                        <div
                                            className="curso"
                                            key={indice}
                                        >
                                            <span>
                                                {habilidad}
                                            </span>
                    
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    eliminarHabilidad(indice)
                                                }
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    )
                                )
                            }
                        </div>
                    </div>
                    <div className="grupo">

                        <button
                            type="button"
                            onClick={agregarExperiencia}
                        >
                            + Agregar experiencia
                        </button>

                    </div>
                    <div className="lista-experiencia">
                        <h3>Experiencias Registradas</h3>
                        {persona.experiencias?.length > 0 ? (
                            persona.experiencias.map(
                                (experiencia, indice) => (
                            

                                <div 
                                    key={indice} className="experiencia">
    
                                    <p>
                                            Empresa: {experiencia.empresa}
                                        </p>

                                        <p>
                                            Cargo: {experiencia.cargo}
                                        </p>

                                        <p>
                                            Tiempo: {experiencia.tiempo}
                                        </p>

                                        <p>Funciones:</p>

                                        <ul>
                                            {experiencia.funciones.map((funcion, i) => (
                                                <li key={i}>
                                                    {funcion}
                                                </li>
                                            ))}
                                        </ul>

                                        <p>Habilidades:</p>


                                        <ul>
                                            {experiencia.habilidades.map((habilidad, i) => (
                                                <li key={i}>
                                                    {habilidad}
                                                </li>
                                            ))}
                                        </ul>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                eliminarExperiencia(indice)
                                            }
                                        >
                                            Eliminar
                                        </button>

                                    </div>
                                )
                            )

                        ) : (

                            <p>
                                No se han registrado experiencias.
                            </p>

                        )}

                    </div>


                    <div className="botones">

                        <button type="submit">
                            Vista previa
                        </button>


                        <button
                            type="button"
                            onClick={anterior}
                        >
                            Anterior
                        </button>

                    </div>

                </form>

            </div>
        </section>
        </>
    );
}

export default FormularioExperiencia;