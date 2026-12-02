# 🏍️ Federación Cordobesa de Motociclismo | Sitio web

Sitio web para la Federación Cordobesa de Motociclismo: centraliza novedades, próximas fechas, reglamentos y la documentación que necesitan los pilotos para competir.

🔗 **Demo:** [https://fcm-web-beige.vercel.app/](https://fcm-web-beige.vercel.app/)
👨‍💻 **Diseño y desarrollo:** [Maxi Scarpatti](https://github.com/MaxiScarpatti)

---

## 📌 El proyecto

Los pilotos necesitan encontrar rápido las fechas, los reglamentos de su categoría y los formularios de inscripción. El sitio reúne todo eso, organizado por disciplina: **Motocross, Enduro, Velocidad y Quadcross**.

## ✨ Funcionalidades

- **Inicio** con portada de temporada, próximas fechas y accesos directos.
- **Novedades** con una noticia destacada, tarjetas secundarias y detalle en ventana modal.
- **Reglamentos en PDF** para Motocross y las categorías de Velocidad.
- **Requisitos para pilotos** con formularios y documentos descargables.
- **Credencial Digital** mediante enlace a la aplicación de la Federación.
- **Formulario de contacto** con campos controlados y mensajes de estado.
- **Menú responsive**: desplegables al pasar el mouse en escritorio y menú hamburguesa en celulares.

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 | Interfaz basada en componentes |
| React Router 7 | Navegación sin recargar la página |
| CSS3 | Variables, media queries y diseño responsive |
| React Icons y SVG propios | Iconografía |
| Google Fonts | Tipografías Barlow y Barlow Condensed |
| Create React App | Entorno de desarrollo y compilación |
| Vercel | Despliegue |

## 🧩 Cómo está hecho

### Componentes reutilizables

La estructura común (`Header`, `Menu` y `Footer`) envuelve a todas las páginas, y React Router cambia solo el contenido central.

`ResultadosPage` y `ReglamentoPage` reciben la disciplina por *props*, así un mismo diseño sirve para varias secciones:

```jsx
function ResultadosMotocross() {
  return <ResultadosPage disciplina="Motocross" />;
}
```

### Contenido generado a partir de datos

Noticias, fechas, requisitos, reglamentos y opciones del menú se definen como arreglos de objetos y se muestran con `.map()`. Para agregar un reglamento alcanza con copiar el PDF y sumar una línea:

```js
{ nombre: 'Reg. Téc. 110 CAM', archivo: 'RegTec110CAM.pdf' }
```

### Manejo de estado

Se usan hooks de React:

- `useState` para el menú, la noticia seleccionada y el formulario.
- `useEffect` para detectar el tamaño de pantalla y el scroll, quitando los *listeners* al desmontar.

### Estilos

Los colores, tipografías y bordes están definidos como variables CSS en `src/index.css`, para mantener una identidad visual consistente.

### Documentos

Los reglamentos se sirven desde `public/docs/`. Los formularios de la página de requisitos se importan desde `src/`, de modo que el compilador los incluye en el *build*.

## 📂 Estructura

```text
├── public/
│   └── docs/            # Reglamentos en PDF
├── src/
│   ├── components/      # Header, Menu, Footer, noticias y vistas reutilizables
│   ├── pages/           # Inicio, requisitos, contacto
│   │   ├── motocross/
│   │   ├── enduro/
│   │   ├── velocidad/
│   │   └── quadcross/
│   ├── App.js           # Definición de rutas
│   └── index.css        # Estilos globales
└── package.json
```

## 🚀 Instalación local

Requiere Node.js y npm.

```bash
git clone https://github.com/MaxiScarpatti/FCM-Web.git
cd FCM-Web
npm install
npm start
```

La aplicación queda disponible en `http://localhost:3000`.

Para generar la versión de producción:

```bash
npm run build
```

## 🗺️ Próximas mejoras

- [ ] Completar las secciones de Calendario y Campeonato.
- [ ] Publicar resultados y los reglamentos de Enduro y Quadcross.
- [ ] Agregar los requisitos para otras entidades.
- [ ] Cargar noticias y fechas desde un panel o API.
- [ ] Actualizar las pruebas automatizadas.
- [ ] Migrar de Create React App a Vite.