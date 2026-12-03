const crypto = require('crypto');
const path = require('path');
const sharp = require('sharp');
const { admin } = require('../config/supabase');
const safeName = (name, ext) => `${Date.now()}-${crypto.randomUUID()}${ext || path.extname(name).toLowerCase().replace(/[^a-z0-9.]/g, '')}`;
async function optimizeImage(buffer) {
  return sharp(buffer, { failOn: 'none' }).rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toBuffer();
}
async function saveMedia(file, listingId, sortOrder = 0) {
  const image = file.mimetype.startsWith('image/');
  const buffer = image ? await optimizeImage(file.buffer) : file.buffer;
  const contentType = image ? 'image/webp' : file.mimetype;
  const storagePath = `${listingId}/${safeName(file.originalname, image ? '.webp' : '')}`;
  let { error } = await admin.storage.from('listing-media').upload(storagePath, buffer, { contentType, cacheControl: '31536000', upsert: false });
  if (error) throw error;
  const { data: urlData } = admin.storage.from('listing-media').getPublicUrl(storagePath);
  const row = { listing_id: listingId, media_type: image ? 'image' : 'video', storage_path: storagePath, public_url: urlData.publicUrl, original_name: file.originalname, sort_order: sortOrder };
  ({ error } = await admin.from('listing_media').insert(row));
  if (error) { await admin.storage.from('listing-media').remove([storagePath]); throw error; }
  return row;
}
module.exports = { saveMedia };
