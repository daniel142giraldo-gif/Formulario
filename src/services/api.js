const API_URL = "http://127.0.0.1:5000";

export const obtenerToken = () => {
    return localStorage.getItem("token");
};

export const apiRequest = async (endpoint, options = {}) => {
    const token = obtenerToken();

    const headers = {
        ...options.headers
    };
    if(options.body){
        headers["Content-Type"] = "application/json";
    }
    if(token){
        headers["Authorization"] = `Bearer ${token}`;
    }

    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error en la solicitud");
    }
    return datos;

};



export const registrousuario = (datos) => {
    return apiRequest("/api/registrousuario", {
        method: "POST",
        body: JSON.stringify(datos)
    });
};

export const login = async (datos) => {
    const respuesta = await apiRequest("/api/login", {
        method: "POST",
        body: JSON.stringify(datos)
    });
    
    localStorage.setItem("token", respuesta.token);
    localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));

    return respuesta;
};

export const cerrarsesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
};
