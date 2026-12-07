import { useState } from "react";
import { login, registrousuario } from "../services/api.js";

function Login({ onLogin }) {

    const [modoRegistro, setModoRegistro] = useState(false);

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [nombre, setNombre] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    const cambiarModo = (registro) => {
        setModoRegistro(registro);
        setError("");
        setMensaje("");
        setCorreo("");
        setPassword("");
        setNombre("");
        setConfirmarPassword("");
    };

    const manejarLogin = async (e) => {
        e.preventDefault();

        setError("");
        setMensaje("");

        if (!correo.trim() || !password) {
            setError("Por favor, complete todos los campos.");
            return;
        }

        setCargando(true);

        try {
            const respuesta = await login({
                correo: correo.trim().toLowerCase(),
                password: password
            });

            onLogin(respuesta.usuario);

        } catch (error) {
            setError(error.message || "Error al iniciar sesión.");
        } finally {
            setCargando(false);
        }
    };

    const manejarRegistro = async (e) => {
        e.preventDefault();

        setError("");
        setMensaje("");

        const nombreLimpio = nombre.trim();
        const correoLimpio = correo.trim().toLowerCase();

        if (!nombreLimpio || !correoLimpio || !password || !confirmarPassword) {
            setError("Por favor, complete todos los campos.");
            return;
        }

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        if (password.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres.");
            return;
        }

        setCargando(true);

        try {
            const respuesta = await registrousuario({
                nombre: nombreLimpio,
                correo: correoLimpio,
                password: password
            });

            setMensaje(
                respuesta.mensaje ||
                "Cuenta creada exitosamente. Ahora puedes iniciar sesión."
            );

            setNombre("");
            setCorreo("");
            setPassword("");
            setConfirmarPassword("");

            setModoRegistro(false);

        } catch (error) {
            setError(
                error.message ||
                "No fue posible crear la cuenta. Inténtalo nuevamente."
            );
        } finally {
            setCargando(false);
        }
    };

    return (
        <div>

            {modoRegistro ? (

                <div className="Formulario">

                    <h2>Crear cuenta</h2>
                    <p>Sistema de registro de hojas de vida</p>

                    <form onSubmit={manejarRegistro}>

                        <div className="grupo">
                            <label>Nombre</label>
                            <input
                                type="text"
                                placeholder="Ingrese su nombre"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grupo">
                            <label>Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="Ingrese su correo"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grupo">
                            <label>Contraseña</label>
                            <input
                                type="password"
                                placeholder="Ingrese su contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grupo">
                            <label>Confirmar contraseña</label>
                            <input
                                type="password"
                                placeholder="Confirme su contraseña"
                                value={confirmarPassword}
                                onChange={(e) => setConfirmarPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <div className="error">
                                {error}
                            </div>
                        )}

                        <div className="boton2">
                            <button type="submit" disabled={cargando}>
                                {cargando ? "Creando cuenta..." : "Crear cuenta"}
                            </button>
                        </div>

                    </form>

                    <div className="botonRegistro">
                        <button
                            type="button"
                            onClick={() => cambiarModo(false)}
                            disabled={cargando}
                        >
                            Volver a iniciar sesión
                        </button>
                    </div>

                </div>

            ) : (

                <div className="Formulario">

                    <div>
                        <h2>Inicio de sesión</h2>
                        <p>Sistema de registro de hojas de vida</p>

                        <form onSubmit={manejarLogin}>

                            <div className="grupo">
                                <label>Correo electrónico</label>
                                <input
                                    type="email"
                                    placeholder="Ingrese su correo"
                                    value={correo}
                                    onChange={(e) => setCorreo(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grupo">
                                <label>Contraseña</label>
                                <input
                                    type="password"
                                    placeholder="Ingrese su contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {error && (
                                <div className="error">
                                    {error}
                                </div>
                            )}

                            <div className="boton2">
                                <button type="submit" disabled={cargando}>
                                    {cargando ? "Validando..." : "Ingresar"}
                                </button>
                            </div>

                            <div className="botonRegistro">
                                <p>¿No tienes una cuenta?</p>

                                <button
                                    type="button"
                                    onClick={() => cambiarModo(true)}
                                >
                                    Regístrate
                                </button>
                            </div>

                        </form>

                    </div>

                </div>

            )}

            {mensaje && (
                <p className="mensaje">
                    {mensaje}
                </p>
            )}

        </div>
    );
}

export default Login;