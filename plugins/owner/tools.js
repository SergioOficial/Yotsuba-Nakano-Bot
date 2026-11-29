import fs from 'fs';
import path from 'path';

const normalizeNumber = (value = '') => String(value).replace(/\D/g, '');
const getOwner = () => normalizeNumber(process.env.OWNER_NUMBER || process.env.PAIRING_NUMBER || '');

function isOwner(m) {
  const owner = getOwner();
  return Boolean(owner && normalizeNumber(m.sender) === owner);
}

const reload = async (m) => {
  if (!isOwner(m)) return m.reply('⛔ Este comando solo puede usarlo el propietario.');
  const total = await global.reloadPlugins();
  return m.reply(`♻️ Plugins recargados correctamente.\\n📦 Plugins activos: ${total}`);
};
reload.command = ['reload', 'recargar'];
reload.description = 'Recarga todos los plugins sin desconectar WhatsApp';

const fix = async (m) => {
  if (!isOwner(m)) return m.reply('⛔ Este comando solo puede usarlo el propietario.');
  try {
    const total = await global.reloadPlugins();
    const tempDir = path.resolve('./tmp');
    fs.mkdirSync(tempDir, { recursive: true });
    const files = fs.readdirSync(tempDir);
    for (const file of files) {
      const full = path.join(tempDir, file);
      const stat = fs.lstatSync(full);
      if (stat.isFile() || stat.isSymbolicLink()) fs.rmSync(full, { force: true });
      else if (stat.isDirectory()) fs.rmSync(full, { recursive: true, force: true });
    }
    return m.reply(`🛠️ Revisión completada.\\n✅ Plugins: ${total}\\n🧹 Temporales limpiados.\\n📡 La conexión de WhatsApp se mantiene activa.`);
  } catch (error) {
    console.error('[FIX]', error);
    return m.reply('❌ No se pudo completar fix: ' + (error.message || 'error desconocido'));
  }
};
fix.command = ['fix', 'reparar'];
fix.description = 'Revisa plugins y limpia archivos temporales';

export { reload, fix };
export default reload;
