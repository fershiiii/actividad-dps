import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [tema, setTema] = useState(""); 
  const [chat, setChat] = useState([
    { rol: "bot", texto: "¡Hola! Soy tu Asistente Académico. Por favor, Selecciona Un Tema Para Comenzar." }
  ]);

  const mensajesEndRef = useRef(null);

  const menuConfig = {
    academica: {
      titulo: "Información Académica y Administrativa",
      opciones: {
        inscripcion: { p: "¿Cuál es el calendario académico para este semestre? ", r: "Hola Buenas, Caballero/Señorita nuestro Calendario Académico para este Semestre es, Periodo de Matriculación del 9 de Enero a 15 de Enero, Inicio de Clases 19 enero, Semana 6 de Evaluaciones  23 feb/28 Febrero, Receso Semana 10 de Semana Santa, 30 de marzo/05 Abril, Semana 18 Cierre de Notas Finales 01 junio/06 de Junio." },
        solvencia: { p: "¿Dónde puedo encontrar mi horario de clases?", r: "Su Horario de clase lo puede encontrar en el Aula Digital de nuestra pagina web de la Universidad en el Apartado de Horario mostrándote el Día Fecha Hora y Materia que te toca Asistir ese Día. " },
        academica: { p: "¿Hay algún evento importante en el campus esta semana?", r: "En nuestra Página web lo puedes encontrar los Periodos son Los Siguientes Ciclo 01-2026 (Primer Semestre) Inscripción de materias: 9 de febrero de 2026, Retiro de asignaturas: 4 de mayo de 2026, El Ciclo 02-2026 (Segundo Semestre) A partir de Julio 24 Hasta el 23 de noviembre." }
      }
    },
    recursos: {
      titulo: "Recursos y Servicios del Campus",
      opciones: {
        biblioteca: { p: "¿Dónde está la biblioteca y cuáles son sus horarios? ", r: "La Biblioteca se encuentra en el Edificio Rafael Meza Ayau. El edificio cuenta con cuatro niveles, de los cuales tres están dedicados a la biblioteca" },
        wifi: { p: "¿Cómo puedo contactar al departamento de servicios estudiantiles?", r: "En la página de Servicios Estudiantiles de la UDB podrás encontrar una amplia variedad de actividades, programas y espacios diseñados para tu desarrollo académico, cultural y personal. " },
        recursos: { p: "¿Hay algún evento importante en el campus esta semana? ", r: "Eventos académicos próximos: 07 de marzo de 2026 primer encuentro virtual de las carreras de la Dirección de Educación a Distancia (Ciclo 012026). " }
      }
    },
    bienestar: {                   
      titulo: "Apoyo y Bienestar Estudiantil",
      opciones: {
        psicologia: { p: "¿Dónde puedo obtener ayuda si estoy experimentando estrés o problemas emocionales? ", r: "Servicios de Apoyo Emocional en la UDB Consulta Psicológica Programada: Puedes solicitar atención directamente o ser referido por tu tutor para recibir orientación profesional ante situaciones de estrés o dificultades emocionales. Acompañamiento en el Cuidado de la Salud Mental: Se promueve una comunidad de apoyo mutuo mediante programas de atención continua y talleres sobre el manejo del estrés" },
        becas: { p: "¿Cuáles son los recursos disponibles para estudiantes con discapacidades? ", r: " Proyecto Sin Barreras UDB: Es una iniciativa emblemática que busca la inclusión de personas con discapacidad auditiva. El programa ofrece formación en Lengua de Señas (diplomados de 3 niveles) para estudiantes y personal, con el fin de romper las barreras de comunicación dentro del campus. " },
        bienestar: { p: "¿Qué servicios de asesoramiento o tutoría están disponibles para mejorar mi rendimiento académico?", r: " Tutoría Estudiantil: Es un proceso de acompañamiento personalizado donde un educador te orienta según tus necesidades académicas e inquietudes profesionales. Puedes consultar quién es tu tutor asignado ingresando al Portal Web UDB. " }
      }
    },
    orientacion: {
      titulo: "Orientación sobre Carrera",
      opciones: {
        cv: { p: "¿Cómo puedo encontrar pasantías o prácticas profesionales relevantes para mi carrera?", r: "Cada facultad (Ingeniería, Ciencias y Humanidades, etc.) suele tener un encargado de proyección social o prácticas. Acércate a la oficina de tu decanato para preguntar por el listado de empresas con convenio." },
        pasantias: { p: "¿Qué recursos ofrece la universidad para ayudarme a escribir mi currículum vitae? ", r: "Puedes solicitar orientación sobre cómo estructurar tu CV enfocado en prácticas profesionales. " },
        orientacion: { p: "¿Hay talleres disponibles para prepararme para entrevistas de trabajo? ", r: "Suelen realizar sesiones de capacitación sobre cómo responder preguntas difíciles, lenguaje corporal y cómo destacar el Sello UDB. " }
      }
    },
    vida: {
      titulo: "Vida Estudiantil y Eventos",
      opciones: {
        clubes: { p: "¿Qué clubes o actividades extracurriculares están disponibles en el campus", r: "Ciencias y Humanidades: ACUS (Comunicadores), ASED (Diseño), ASEID (Idiomas) " },
        eventos: { p: "¿Hay alguna actividad interesante planeada para el fin de semana? ", r: "las Asociaciones Estudiantiles (como ASEII, ASECC, etc.) terminan de definir su calendario de visitas técnicas y talleres para el resto del ciclo. Si te das una vuelta por los cubículos de asociaciones este fin de semana, es muy probable que encuentres a los directivos. " },
        vida: { p: "¿Cuáles son las opciones de alimentación disponibles en el campus? ", r: "Cafeterías Variadas: Encontrarás locales como Los Pimientos, Divina Providencia. " }
      }
    }
  };

  const scrollToBottom = () => {
    mensajesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const enviarConsulta = (temaId, preguntaId = null) => {
    if (temaId && !preguntaId) {
      const nombreTema = menuConfig[temaId].titulo;
      setTema(temaId); 
      setChat(prev => [...prev, 
        { rol: "user", texto: nombreTema },
        { rol: "bot", texto: "Selecciona una de las Siguientes, Dudas Mas Frecuentes:" }
      ]);
    } 
    else if (temaId && preguntaId) {
      const datosOpcion = menuConfig[temaId].opciones[preguntaId];
      const nuevoChat = [...chat, { rol: "user", texto: datosOpcion.p }];
      setChat(nuevoChat);

      setTimeout(() => {
        setChat([...nuevoChat, { rol: "bot", texto: datosOpcion.r }]);
        setTema(""); 
      }, 600);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="chatbot-container">
        <header className="chat-header">
          <div className="header-content">
            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" alt="robot" className="logo-header" />
            <h1>Buenas Soy Tu Asistente Estudiantil:</h1>
          </div>
        </header>
        
        <div className="chat-window">
          {chat.map((msg, index) => (
            <div key={index} className={`mensaje-wrapper ${msg.rol}`}>
              <div className="mensaje">{msg.texto}</div>
            </div>
          ))}
          <div ref={mensajesEndRef} />
        </div>

        <div className="input-area-botones">
          {!tema ? (
            <div className="contenedor-opciones">
              {Object.keys(menuConfig).map((clave) => (
                <button 
                  key={clave} 
                  className="btn-opcion-directa"
                  onClick={() => enviarConsulta(clave)}
                >
                  {menuConfig[clave].titulo}
                </button>
              ))}
            </div>
          ) : (
            <div className="contenedor-opciones">
              {Object.keys(menuConfig[tema].opciones).map((clave) => (
                <button 
                  key={clave} 
                  className="btn-opcion-directa"
                  onClick={() => enviarConsulta(tema, clave)}
                >
                  {menuConfig[tema].opciones[clave].p}
                </button>
              ))}
              <button className="btn-volver" onClick={() => setTema("")}>Volver a Observar Temas:</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App