import { useState } from "react";

const Contacto = () => {
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        mensaje: "",
    });

    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("nombre", formData.nombre);
        data.append("email", formData.email);
        data.append("mensaje", formData.mensaje);

        try {
            const response = await fetch("https://fedcordmot.com.ar/api/sendMail", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.text();
            if (result === "success") {
                setStatus("Mensaje enviado con éxito!");
                setFormData({ nombre: "", email: "", mensaje: "" });
            } else {
                setStatus("Error al enviar el mensaje.");
            }
        } catch (error) {
            setStatus("Error al conectar con el servidor.");
        }
    };

    return (
        <div className="contact-container">
            <h1 className="contact-title">Contacto</h1>
            <p className="contact-text">
                Para cualquier consulta, escribinos a: 
                <a href="mailto:fedcormot@yahoo.com.ar" className="contact-link"> fedcormot@yahoo.com.ar</a>
            </p>
            {status && <p className="status-message">{status}</p>}
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre:</label>
                    <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Mensaje:</label>
                    <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="contact-button">Enviar</button>
            </form>
        </div>
    );
};

export default Contacto;
