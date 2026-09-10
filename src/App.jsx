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

  const [idHojaVida, setidHojaVida] = useState(null);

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
    anio: "",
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

        /*nivel: persona.nivel,
        institucion: persona.institucion,
        titulo: persona.titulo,
        anio: persona.anio,
        cursos: persona.cursos,

        experiencias: persona.experiencias,*/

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

      setidHojaVida(resultado.id)

      console.log("respuesta realizada", resultado);
      console.log("Id de la hoja de vida guardado", resultado.id);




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
