<div align="center">

# ⭐ Yotsuba Nakano Bot

**Bot de WhatsApp con Baileys, sistema de plugins y herramientas multimedia.**

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Baileys](https://img.shields.io/badge/WhatsApp-Baileys-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://github.com/WhiskeySockets/Baileys)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

</div>

---

## ✨ Características

- Conexión a WhatsApp mediante **Baileys** y vinculación por código.
- Carga automática de plugins JavaScript organizados por categorías.
- Recarga de plugins cuando se modifican sus archivos.
- Menú interactivo que genera las categorías y comandos disponibles.
- Búsqueda en YouTube y descarga de audio/vídeo mediante API externa.
- Búsqueda y descarga de imágenes y vídeos de Pinterest.
- Conversión de imágenes recibidas a enlaces públicos.
- Consulta GET de APIs y envío de respuestas multimedia.
- Herramientas de propietario, identificador, latencia y estado del proceso.

## 📦 Requisitos

- Node.js 20 o superior.
- npm.
- Una cuenta de WhatsApp para vincular el bot.
- Acceso a Internet.
- Una clave válida para el servicio Aether API si vas a usar las descargas de YouTube.

## 🚀 Instalación

```bash
git clone https://github.com/SergioOficial/Yotsuba-Nakano-Bot.git
cd Yotsuba-Nakano-Bot
npm install
```

Configura las variables de entorno antes de iniciar:

```bash
export AETHER_API_KEY="TU_API_KEY"
npm run check
npm start
```

En un panel de hosting, agrega `AETHER_API_KEY` en la sección de variables/Environment. No publiques claves API en el repositorio ni en capturas de pantalla.

Al iniciar, el bot mostrará el código de vinculación si la sesión aún no está registrada. Completa el proceso desde WhatsApp > Dispositivos vinculados.

## 💬 Comandos

El prefijo configurado es `#`.

| Comando | Función |
|---|---|
| `#menu`, `#help` | Muestra el menú de comandos |
| `#play <texto>` | Busca una canción o vídeo y ofrece opciones |
| `#playaudio <URL o búsqueda>` | Descarga audio |
| `#mp3 <URL o búsqueda>` | Descarga audio |
| `#ytmp3 <URL o búsqueda>` | Descarga audio |
| `#mp4 <URL o búsqueda>` | Descarga vídeo |
| `#ytmp4 <URL o búsqueda>` | Descarga vídeo |
| `#pin <texto> [cantidad]` | Busca contenido en Pinterest (1–10 resultados) |
| `#pinterest <texto> [cantidad]` | Alias de Pinterest |
| `#tourl` | Responde a una imagen para obtener un enlace |
| `#imgurl`, `#upload` | Alias para subir imágenes |
| `#get <URL>` | Consulta una URL GET |
| `#miid`, `#id` | Muestra tu identificador de WhatsApp |
| `#ping` | Muestra latencia, memoria y tiempo activo |
| `#join <invitación>` | Une el bot a un grupo (propietario autorizado) |
| `#leave` | Hace que el bot salga del grupo (propietario autorizado) |

Los comandos de descarga dependen de que los servicios externos estén disponibles y de que la clave API tenga acceso. Los límites y formatos pueden cambiar según el proveedor.

## 🧩 Sistema de plugins

Los plugins se encuentran en `plugins/` y se organizan por carpetas:

- `plugins/dowloads/`: descargas y multimedia.
- `plugins/owner/`: comandos de propietario.
- `plugins/utils/`: utilidades y menú.

Cada plugin debe exportar una función por defecto y declarar sus comandos:

```js
const example = async (m, { conn, args, command }) => {
    await m.reply('¡Hola!');
};

example.command = ['hola'];
example.description = 'Ejemplo de comando';

export default example;
```

El cargador detecta los archivos JavaScript y los registra en el menú automáticamente.

## ⚙️ Configuración

Edita `config.js` para personalizar el nombre del bot y el nombre mostrado del propietario. El número usado para solicitar el código de vinculación se configura actualmente en `index.js`.

### Servicios externos utilizados

- YouTube: búsqueda con `yt-search`; descarga con Aether API (`/api/ytmp3` y `/api/ytmp4`).
- Pinterest: endpoint de búsqueda/descarga configurado en el plugin.
- Subida de imágenes: servicio Yoru Box.
- Baileys: conexión y envío de mensajes de WhatsApp.

Estos servicios son independientes del bot y pueden cambiar, limitar solicitudes o dejar de estar disponibles.

## 🛠️ Solución de problemas

**Comprobar sintaxis antes de iniciar**
- Ejecuta `npm run check` para validar la sintaxis de los archivos JavaScript.

**No aparece el código de vinculación**
- Comprueba que Node.js sea 20 o superior.
- Revisa que el proceso tenga conexión a Internet.
- Confirma que la carpeta de sesión tenga permisos de escritura.

**No funcionan las descargas de YouTube**
- Comprueba que `AETHER_API_KEY` esté configurada en el entorno del proceso.
- Revisa que la clave siga activa y tenga créditos/cuota.
- Comprueba la disponibilidad del proveedor externo.

**Un comando no aparece en el menú**
- Verifica que el plugin esté dentro de `plugins/`.
- Comprueba que exporte una función por defecto y defina `command`.
- Revisa los errores de sintaxis en la consola.

## 🔐 Seguridad

- No subas sesiones de WhatsApp, archivos `.env`, claves API ni credenciales.
- Usa claves API mediante variables de entorno.
- Limita el acceso a los comandos de propietario.
- Revisa los términos y permisos de los servicios de terceros antes de utilizarlos.

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo `LICENSE` si está presente.

---

<div align="center">

**Hecho con ⭐ para WhatsApp**

Repositorio: [SergioOficial/Yotsuba-Nakano-Bot](https://github.com/SergioOficial/Yotsuba-Nakano-Bot)

</div>
