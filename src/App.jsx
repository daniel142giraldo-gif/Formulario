import { useState } from 'react'

import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import FormularioDatos from './components/FormulariosDatos.jsx'
import FormularioAcademico from './components/FormularioAcademico.jsx'
import FormularioExperiencia from './components/FormularioExperiencia.jsx'
import VistaPrevia from './components/VistaPrevia.jsx'
import './App.css'

function App() {

  const [paso, setPaso] = useState(1);

  const [idHojaVida, setidHojavida] = useState(null);

  const [persona, setpersona] = useState({
    foto: null,
    nombre: "",
    edad: "",
    ciudad: "",
    correo: "",
    programa: "",
    ficha: "",
    jornada: "Mañana",



    nivel: "",
    institucion: "",
    titulo: "",
    anio_graduacion: "",
    cursos: [],



    experiencias: [],

  });

  const guardarhojavida = async () => {
    try{
      const datosapi = {

        nombre: persona.nombre,
        edad: persona.edad,
        ciudad: persona.ciudad,
        correo: persona.correo,
        programa: persona.programa,
        ficha: persona.ficha,
        jornada: persona.jornada,

      };

      const respuesta = await fetch("http://127.0.0.1:5000/api/registrohv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datosapi),
      });

      if (!respuesta.ok) {
        const error = await respuesta.text();
        console.error("Error del servidor:", error);
        return;
      }

      const resultado = await respuesta.json();

      const idHojaVidaCreada = resultado.id;

      setidHojavida(idHojaVidaCreada);

      console.log("respuesta realizada", resultado);
      console.log("Id de la hoja de vida guardado", idHojaVidaCreada);

      const registrarEstudio = async () => {
        const datosEstudio = {

          nivel: persona.nivel,
          institucion: persona.institucion,
          titulo: persona.titulo,
          anio_graduacion: persona.anio_graduacion

        };
      
        const RegistroEstudio = await fetch(`http://127.0.0.1:5000/api/registroestudio/${idHojaVidaCreada}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datosEstudio),
        });
    
        if (!RegistroEstudio.ok) {
          const error = await RegistroEstudio.text();
          console.error("Error del servidor:", error);
          return;
        }

        const resultadoEstudio = await RegistroEstudio.json()
  
        console.log("respuesta realizada", resultadoEstudio);
      };

      const registrarCursos = async () => {

        for (const curso of persona.cursos) {
            const datosCursos = {
    
              nombre: curso
              
            };
    
            const RegistroCurso = await fetch(`http://127.0.0.1:5000/api/registrocursos/${idHojaVidaCreada}`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(datosCursos),
              });
        
              if (!RegistroCurso.ok) {
                const error = await RegistroCurso.text();
                console.error("Error del servidor:", error);
                return;
              }
    
            const resultadoCursos = await RegistroCurso.json()
    
            console.log("respuesta realizada", resultadoCursos);
        }

      };

      const registrarExperiencia = async () => {

        for (const experiencia of persona.experiencias) {
    
            const datosExperiencia = {
    
              empresa: experiencia.empresa,
              cargo: experiencia.cargo,
              tiempo: experiencia.tiempo,
              funciones: experiencia.funciones.join(", ")
              
            };
    
            const RegistroExperiencias = await fetch(`http://127.0.0.1:5000/api/registroexperiencia/${idHojaVidaCreada}`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(datosExperiencia),
            });
      
            if (!RegistroExperiencias.ok) {
              const error = await RegistroExperiencias.text();
              console.error("Error del servidor:", error);
              return;
            }
    
            const resultadoExperiencias = await RegistroExperiencias.json()
    
            console.log("respuesta realizada", resultadoExperiencias);

            const idExperienciaCreada = resultadoExperiencias.id;

            for (const habilidad of experiencia.habilidades) {

              const datosHabilidad = {
                nombre: habilidad
      
              };
      
              const RegistroHabilidad = await fetch(`http://127.0.0.1:5000/api/registrohabilidades/${idExperienciaCreada}`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(datosHabilidad),
              });
          
              if (!RegistroHabilidad.ok) {
                const error = await RegistroHabilidad.text();
                console.error("Error del servidor:", error);
                return;
              }
      
              const resultadoHabilidad = await RegistroHabilidad.json()
      
              console.log("respuesta realizada", resultadoHabilidad);
  
            }
        }
        
      };

      await registrarEstudio();
      await registrarCursos();
      await registrarExperiencia();




    }catch (error){
      console.error(
        "error al conectar con flask",error
      );
    }
  };

  return (
    <>
    <div className="contenedor">
      <header>
      {
        paso === 1 && (
        <FormularioDatos 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(2)}
        />
      ) 
      }

      {
        paso === 2 && (<FormularioAcademico 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(3)}
          anterior={() => setPaso(1)}
        /> 
      )
      }

      {
        paso === 3 && (<FormularioExperiencia 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(4)}
          anterior={() => setPaso(2)}
        />
      )
      }
      {
        paso === 4 && (<VistaPrevia 
          persona={persona}
          anterior={() => setPaso(3)}
          guardarhojavida={guardarhojavida}
        />
      )
      }

      
      </header>
    </div>
      <Footer />
    </>
  )
}

export default App
