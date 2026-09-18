function VistaPrevia({ persona, anterior, guardarhojavida }) {

    return (
        <div className="Formulario">

            <h2>Vista Previa - Hoja de Vida</h2>



            <h3>Datos Personales</h3>

            <table className="tabla">

                <tbody>

                    <tr>
                        <th>Nombre completo</th>
                        <td>{persona.nombre}</td>
                    </tr>

                    <tr>
                        <th>Edad</th>
                        <td>{persona.edad}</td>
                    </tr>

                    <tr>
                        <th>Ciudad</th>
                        <td>{persona.ciudad}</td>
                    </tr>

                    <tr>
                        <th>Correo electrónico</th>
                        <td>{persona.correo}</td>
                    </tr>

                    <tr>
                        <th>Programa de formación</th>
                        <td>{persona.programa}</td>
                    </tr>

                    <tr>
                        <th>Número de ficha</th>
                        <td>{persona.ficha}</td>
                    </tr>

                    <tr>
                        <th>Jornada</th>
                        <td>{persona.jornada}</td>
                    </tr>

                </tbody>

            </table>



            <h3>Información Académica</h3>

            <table className="tabla">

                <tbody>

                    <tr>
                        <th>Nivel de formación</th>
                        <td>{persona.nivel}</td>
                    </tr>

                    <tr>
                        <th>Institución</th>
                        <td>{persona.institucion}</td>
                    </tr>

                    <tr>
                        <th>Título obtenido</th>
                        <td>{persona.titulo}</td>
                    </tr>

                    <tr>
                        <th>Año de graduación</th>
                        <td>{persona.anio_graduacion}</td>
                    </tr>

                    <tr>
                        <th>Cursos realizados</th>

                        <td>

                            {persona.cursos && persona.cursos.length > 0 ? (

                                <ul className="lista-cursos">

                                    {persona.cursos.map(
                                        (curso, indice) => (
                                            <li key={indice}>
                                                {curso}
                                            </li>
                                        )
                                    )}

                                </ul>

                            ) : (

                                <span>No se han registrado cursos</span>

                            )}

                        </td>

                    </tr>

                </tbody>

            </table>



            <h3>Experiencia Laboral</h3>

                {persona.experiencias?.length > 0 ? (
                
                    persona.experiencias.map((experiencia, indice) => (
                
                        <table className="tabla" key={indice}>
                            <tbody>
                
                                <tr>
                                    <th>Empresa</th>
                                    <td>{experiencia.empresa}</td>
                                </tr>
                
                                <tr>
                                    <th>Cargo</th>
                                    <td>{experiencia.cargo}</td>
                                </tr>
                
                                <tr>
                                    <th>Tiempo de experiencia</th>
                                    <td>{experiencia.tiempo}</td>
                                </tr>
                
                                <tr>
                                    <th>Funciones desempeñadas</th>
                                    <td>{experiencia.funciones}</td>
                                </tr>
                
                                <tr>
                                    <th>Habilidades técnicas</th>
                                    <td>{experiencia.habilidades}</td>
                                </tr>
                
                            </tbody>
                        </table>
                
                    ))
                
                ) : (

                    <p>No se han registrado experiencias laborales.</p>
                
                )}


            <div className="boton2">

                <button
                    type="button"
                    onClick={anterior}
                >
                    Anterior
                </button>

                <button
                    type="button"
                    onClick={guardarhojavida}
                >
                    Registrar
                </button>

            </div>

        </div>
    );
}

export default VistaPrevia;