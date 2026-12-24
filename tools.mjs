export const strip = s => s.normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/Đ/g,'D');
export const clean = s => s.split(/\r?\n/).map(x=>x.trim().replace(/[^\S\r\n]+/g,' ')).join('\n').trim();
export const unique = s => [...new Set(s.split(/\r?\n/))].join('\n');
export const slug = s => strip(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
export const stats = s => ({characters:[...s].length,words:s.trim()?s.trim().split(/\s+/u).length:0,lines:s?s.split(/\r?\n/).length:0});
