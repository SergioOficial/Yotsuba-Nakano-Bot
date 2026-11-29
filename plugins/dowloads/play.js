import axios from 'axios';
import yts from 'yt-search';
import config from '../../config.js';

const API_BASE_URL = 'https://aetherapi-i7fc.onrender.com';
const API_TIMEOUT = 45_000;

const safeFileName = (value, fallback) =>
    String(value || fallback)
        .replace(/[\\/:*?"<>|\u0000-\u001F]/g, '_')
        .trim()
        .slice(0, 100) || fallback;

const getDownloadUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
        const url = new URL(value);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
};

const play = async (m, { conn, from, args, usedPrefix, command }) => {
    if (!args?.length) {
        return m.reply(`*⚠️ Uso correcto:*\n${usedPrefix + command} <búsqueda o enlace>`);
    }

    const query = args.join(' ').trim();
    const apiKey = process.env.AETHER_API_KEY;

    try {
        // Primera fase: buscar el vídeo y mostrar las opciones.
        if (command === 'play') {
            await m.reply('⏳ _Buscando en YouTube..._');

            const search = await yts(query);
            const video = search.videos?.[0];

            if (!video?.url) {
                return m.reply('❌ No se encontraron resultados.');
            }

            const texto =
                `*🎵 REPRODUCTOR DE YOUTUBE 🎵*\n\n` +
                `> 📌 *Título:* ${video.title}\n` +
                `> ⏱️ *Duración:* ${video.timestamp || 'Desconocida'}\n` +
                `> 👤 *Canal:* ${video.author?.name || 'Desconocido'}\n` +
                `> 👀 *Vistas:* ${video.views ?? 'N/D'}`;

            const buttons = [
                {
                    name: 'quick_reply',
                    buttonParamsJson: JSON.stringify({
                        display_text: '🎵 Descargar audio',
                        id: `${usedPrefix}playaudio ${video.url}`
                    })
                },
                {
                    name: 'quick_reply',
                    buttonParamsJson: JSON.stringify({
                        display_text: '🎥 Descargar vídeo',
                        id: `${usedPrefix}ytmp4 ${video.url}`
                    })
                }
            ];

            await m.sendButton(texto, config.botName, buttons, video.thumbnail);
            return;
        }

        if (!apiKey) {
            return m.reply(
                '⚙️ Falta configurar AETHER_API_KEY en las variables de entorno del bot.'
            );
        }

        const audioCommands = ['playaudio', 'mp3', 'ytmp3'];
        const isAudio = audioCommands.includes(command);
        const endpoint = isAudio ? '/api/ytmp3' : '/api/ytmp4';

        await m.reply(isAudio ? '⏳ _Descargando tu audio..._' : '⏳ _Descargando tu vídeo..._');

        const response = await axios.get(`${API_BASE_URL}${endpoint}`, {
            params: { query, apikey: apiKey },
            timeout: API_TIMEOUT,
            maxContentLength: 10 * 1024 * 1024
        });

        const data = response.data;
        const downloadUrl = getDownloadUrl(data?.download_url);

        if (data?.status !== true || !downloadUrl) {
            const reason = typeof data?.message === 'string' ? data.message : 'La API no devolvió un enlace de descarga válido.';
            return m.reply(`❌ No se pudo obtener el archivo.\n${reason}`);
        }

        const chatId = from || m.chat;
        const title = safeFileName(data.title, isAudio ? 'audio' : 'video');

        if (isAudio) {
            await conn.sendMessage(chatId, {
                audio: { url: downloadUrl },
                mimetype: 'audio/mpeg',
                fileName: `${title}.mp3`
            }, { quoted: m });
        } else {
            await conn.sendMessage(chatId, {
                video: { url: downloadUrl },
                mimetype: 'video/mp4',
                fileName: `${title}.mp4`
            }, { quoted: m });
        }
    } catch (error) {
        const detail = error.response?.data?.message || error.message || 'Error desconocido';
        console.error(`[PLAY:${command}]`, detail);
        await m.reply('❌ Ocurrió un error al procesar la descarga. Inténtalo de nuevo más tarde.');
    }
};

play.command = ['play', 'playaudio', 'mp3', 'ytmp3', 'mp4', 'ytmp4'];
play.description = 'Busca en YouTube y descarga audio o vídeo mediante la API configurada.';

export default play;
