import fs from 'fs';

const normalizeNumber = (value = '') => String(value).replace(/\D/g, '');
const getOwner = () => normalizeNumber(process.env.OWNER_NUMBER || process.env.PAIRING_NUMBER || '');

function isOwner(m) {
  const owner = getOwner();
  return Boolean(owner && normalizeNumber(m.sender) === owner);
}

const reload = async (m) => {
  if (!isOwner(m)) return m.reply('⛔ Este comando solo puede usarlo el propietario.');
  const total = await global.reloadPlugins();
  return m.reply(`♻️ Plugins recargados correctamente.\n📦 Plugins activos: ${total}`);
};
reload.command = ['reload', 'recargar'];
reload.description = 'Recarga todos los plugins sin desconectar WhatsApp';

const fix = async (m) => {
  if (!isOwner(m)) return m.reply('⛔ Este comando solo puede usarlo el propietario.');
  try {
    const total = await global.reloadPlugins();
    fs.mkdirSync('./tmp', { recursive: true });
    return m.reply(`🛠️ Revisión completada.\n✅ Plugins revisados: ${total}\n📁 Carpeta temporal comprobada.\n📡 WhatsApp sigue conectado.`);
  } catch (error) {
    console.error('[FIX]', error);
    return m.reply('❌ No se pudo completar fix: ' + (error.message || 'error desconocido'));
  }
};
fix.command = ['fix', 'reparar'];
fix.description = 'Revisa y recarga plugins sin cerrar WhatsApp';

export { reload, fix };
export default reload;
