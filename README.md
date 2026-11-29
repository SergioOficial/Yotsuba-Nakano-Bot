<div align="center">

<img src="assets/yotsuba-banner.svg" alt="Yotsuba Nakano Bot" width="100%">

# 🌸 Yotsuba Nakano Bot

**Tu asistente de WhatsApp, modular, rápido y personalizable.**

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Baileys](https://img.shields.io/badge/WhatsApp-Baileys-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://github.com/WhiskeySockets/Baileys)
[![Version](https://img.shields.io/badge/Version-1.1.0-ec4899?style=for-the-badge)](https://github.com/SergioOficial/Yotsuba-Nakano-Bot/releases)
[![License](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)

<br>

**[📥 Código fuente](https://github.com/SergioOficial/Yotsuba-Nakano-Bot) · [🐛 Reportar un error](https://github.com/SergioOficial/Yotsuba-Nakano-Bot/issues) · [🚀 Desplegar gratis](#-dónde-alojarlo-gratis)**

</div>

---

## ✨ Vista general

<table>
<tr>
<td width="50%">
<img src="https://img.shields.io/badge/PLUGIN_SYSTEM-AUTOLOAD-ec4899?style=for-the-badge" alt="Plugin system">
<h3>🧩 Sistema modular</h3>
Plugins organizados por categorías, carga automática y recarga al editar archivos.
</td>
<td width="50%">
<img src="https://img.shields.io/badge/WHATSAPP-BAILEYS-25D366?style=for-the-badge" alt="WhatsApp Baileys">
<h3>📱 WhatsApp</h3>
Conexión multidispositivo y vinculación mediante código.
</td>
</tr>
<tr>
<td>
<img src="https://img.shields.io/badge/MEDIA-DOWNLOADS-8b5cf6?style=for-the-badge" alt="Media">
<h3>🎵 Multimedia</h3>
Búsqueda y descarga de audio/vídeo y contenido de Pinterest mediante servicios externos.
</td>
<td>
<img src="https://img.shields.io/badge/TOOLS-UTILITIES-f59e0b?style=for-the-badge" alt="Tools">
<h3>🛠️ Herramientas</h3>
Menú automático, ping, consulta GET, enlaces de imágenes y controles de propietario.
</td>
</tr>
</table>

## 🚀 Instalación rápida

Necesitas **Node.js 20 o superior**, npm y una cuenta de WhatsApp.

```bash
git clone https://github.com/SergioOficial/Yotsuba-Nakano-Bot.git
cd Yotsuba-Nakano-Bot
npm install
cp .env.example .env
```

Edita `.env` y configura tu número internacional sin el signo `+`:

```env
PAIRING_NUMBER=TU_NUMERO_CON_CODIGO_DE_PAIS
AETHER_API_KEY=TU_CLAVE_DE_AETHER
```

Inicia el bot:

```bash
npm run check
npm start
```

Cuando aparezca el código, abre WhatsApp → **Dispositivos vinculados** → **Vincular dispositivo** → **Vincular con número de teléfono**.

> La carpeta `session/` contiene las credenciales de WhatsApp. No la borres ni la publiques. En un hosting, usa almacenamiento persistente montado en `/app/session`.

## 💬 Comandos disponibles

El prefijo predeterminado es `#`.

| Comando | Descripción |
|---|---|
| `#menu`, `#help` | Menú de comandos |
| `#play <texto>` | Busca música o vídeo |
| `#playaudio <URL o búsqueda>` | Descarga audio |
| `#mp3 <URL o búsqueda>` | Alias de audio |
| `#ytmp3 <URL o búsqueda>` | Descarga audio de YouTube |
| `#mp4 <URL o búsqueda>` | Descarga vídeo |
| `#ytmp4 <URL o búsqueda>` | Descarga vídeo de YouTube |
| `#pin <texto> [cantidad]` | Busca imágenes en Pinterest |
| `#pinterest <texto> [cantidad]` | Alias de Pinterest |
| `#tourl` | Convierte una imagen respondida en enlace |
| `#imgurl`, `#upload` | Alias para subir imágenes |
| `#get <URL>` | Consulta una URL GET |
| `#miid`, `#id` | Muestra tu ID |
| `#ping` | Latencia, memoria y uptime |\n| `#reload` | Recarga todos los plugins (solo propietario) |\n| `#fix` | Revisa plugins y carpeta temporal (solo propietario) |
| `#join <invitación>` | Une el bot a un grupo (propietario) |
| `#leave` | Saca el bot del grupo (propietario) |

Los servicios externos pueden aplicar límites, cambiar respuestas o dejar de estar disponibles.

## 🧩 Añadir plugins

Crea un archivo JavaScript dentro de una categoría de `plugins/`:

```js
const hola = async (m) => {
  await m.reply('¡Hola! 🌸');
};

hola.command = ['hola'];
hola.description = 'Saluda al usuario';

export default hola;
```

El cargador detecta el archivo y lo registra automáticamente. Si el proceso está activo, intenta recargarlo al detectar cambios.

## ⚙️ Variables de entorno

| Variable | Obligatoria | Uso |
|---|---:|---|
| `PAIRING_NUMBER` | Para vincular por código | Número WhatsApp con código de país, sin `+` |
| `AETHER_API_KEY` | Para descargas YouTube | Clave del servicio Aether |
| `OWNER_NUMBER` | Recomendable | Número autorizado para `#fix` y `#reload` (sin `+`) |

Las claves deben configurarse en el panel del hosting, nunca dentro del código ni en GitHub.

## ☁️ Dónde alojarlo gratis

### ⭐ Northflank — primera opción para probarlo 24/7

Northflank publica un plan Sandbox gratuito con dos servicios, dos jobs, una base de datos y hasta **20 USD/mes de recursos incluidos**; anuncia que sus servicios no duermen. El consumo está limitado: revisa el uso en Billing para no superar la cuota. 

1. Crea una cuenta en [Northflank](https://northflank.com/).
2. Crea un proyecto y elige **Add service → Combined / Build from Git repository** (el nombre puede variar).
3. Conecta `SergioOficial/Yotsuba-Nakano-Bot` y selecciona la rama `main`.
4. Usa Node.js y el comando de inicio `npm start` (o construye con el Dockerfile incluido).
5. Añade `PAIRING_NUMBER` y `AETHER_API_KEY` en Secrets / Environment.
6. Configura almacenamiento persistente y móntalo en `/app/session`.
7. Despliega y consulta los logs para obtener el código de vinculación.

**Importante:** confirma en el panel que el servicio y el almacenamiento están dentro de la cuota gratuita antes de dejarlo funcionando.

### Render — alternativa sencilla, pero con limitaciones

[Render](https://render.com/) permite crear servicios web gratuitos, pero se duermen tras 15 minutos sin tráfico entrante y su sistema de archivos gratuito es efímero. Además, los workers y discos persistentes requieren un plan de pago. Para un bot de WhatsApp que necesita conservar `session/`, no es la opción ideal para mantenerlo estable.

## 🐳 Docker

El repositorio incluye un Dockerfile. Para probarlo localmente:

```bash
docker build -t yotsuba-bot .
docker run --env-file .env -v yotsuba-session:/app/session yotsuba-bot
```

El volumen conserva la sesión entre reinicios del contenedor.

## 🧯 Solución de problemas

- **No aparece el código:** revisa `PAIRING_NUMBER`, el formato internacional y los logs.
- **Se desconecta al reiniciar:** comprueba que `session/` esté en almacenamiento persistente.
- **No funcionan las descargas:** verifica `AETHER_API_KEY`, la cuota del proveedor y su disponibilidad.
- **Un comando no aparece:** revisa que el plugin exporte una función por defecto y declare `command`.
- **Error de sintaxis:** ejecuta `npm run check`.

## 🔐 Seguridad

- Nunca subas `.env`, `session/`, tokens ni credenciales.
- No compartas el código de vinculación ni los archivos de sesión.
- Mantén una copia privada y segura de la sesión.
- Usa comandos de propietario solo desde cuentas autorizadas.

## 📄 Licencia

MIT. Consulta [LICENSE](LICENSE) si está incluido en el repositorio.

---

<div align="center">

**🌸 Yotsuba Nakano Bot · Hecho con cariño y JavaScript**

[Volver arriba](#-yotsuba-nakano-bot)

</div>
