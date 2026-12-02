const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("🚀 Servidor corriendo correctamente!");
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "ic000402.ferozo.com",
    port: 465,
    secure: true,
    auth: {
        user: "info@fedcordmot.com.ar",  // ⚠️ Usa tu email real
        pass: "TU_CONTRASEÑA_AQUÍ",      // ⚠️ Usa tu contraseña real
    },
});

app.post("/send-email", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: "fedcormot@yahoo.com.ar",
            subject: "Nuevo mensaje de contacto",
            text: message,
        });

        res.json({ success: true, message: "Correo enviado con éxito" });
    } catch (error) {
        console.error("🚨 Error al enviar el correo:", error);
        res.status(500).json({ success: false, message: "Error al enviar el mensaje" });
    }
});
