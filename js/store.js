const cfg = window.MURAL_CONFIG || {};
const LS_KEY='mural_texugo_posts_v1';
let sb=null;
const hasSupabase=()=>Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
function getClient(){ if(!hasSupabase()) return null; if(!sb) sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY); return sb; }
function localPosts(){ try{return JSON.parse(localStorage.getItem(LS_KEY)||'[]')}catch{return []} }
function saveLocal(list){localStorage.setItem(LS_KEY,JSON.stringify(list));window.dispatchEvent(new Event('mural-update'))}
window.MuralStore={
 async listApproved(){ const c=getClient(); if(c){const {data,error}=await c.from('posts').select('*').eq('status','approved').order('created_at',{ascending:false}).limit(60); if(!error)return data||[];} return localPosts().filter(p=>p.status==='approved').sort((a,b)=>b.created_at.localeCompare(a.created_at)); },
 async listAll(){ const c=getClient(); if(c){const {data,error}=await c.from('posts').select('*').order('created_at',{ascending:false}).limit(200); if(!error)return data||[];} return localPosts().sort((a,b)=>b.created_at.localeCompare(a.created_at)); },
 async create(post){ const c=getClient(); const row={name:post.name||'Anônimo',message:post.message||'',image_url:post.image_url||'',status:'pending',source:'qr',created_at:new Date().toISOString()}; if(c){const {data,error}=await c.from('posts').insert(row).select().single(); if(error)throw error; return data;} row.id=crypto.randomUUID();const l=localPosts();l.unshift(row);saveLocal(l);return row; },
 async setStatus(id,status){ const c=getClient(); if(c){const {error}=await c.from('posts').update({status}).eq('id',id);if(error)throw error;return} const l=localPosts();const p=l.find(x=>x.id===id);if(p)p.status=status;saveLocal(l); },
 async remove(id){ const c=getClient();if(c){const {error}=await c.from('posts').delete().eq('id',id);if(error)throw error;return} saveLocal(localPosts().filter(x=>x.id!==id));},
 async uploadImage(file){const c=getClient(); if(!file)return''; if(c){const ext=(file.name.split('.').pop()||'jpg').toLowerCase();const path=`${Date.now()}-${crypto.randomUUID()}.${ext}`;const {error}=await c.storage.from('mural').upload(path,file,{cacheControl:'3600',upsert:false});if(error)throw error;const {data}=c.storage.from('mural').getPublicUrl(path);return data.publicUrl;} return await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});},
 subscribe(cb){const c=getClient(); if(c){const ch=c.channel('mural-posts').on('postgres_changes',{event:'*',schema:'public',table:'posts'},cb).subscribe();return()=>c.removeChannel(ch);} const f=()=>cb();window.addEventListener('storage',f);window.addEventListener('mural-update',f);return()=>{window.removeEventListener('storage',f);window.removeEventListener('mural-update',f)}} ,
 isCloud(){return !!getClient()}
};
