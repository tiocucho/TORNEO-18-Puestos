const cors = {
 "Access-Control-Allow-Origin":"https://tiocucho.github.io",
 "Access-Control-Allow-Methods":"POST, OPTIONS",
 "Access-Control-Allow-Headers":"Content-Type"
};
const json=(data,status=200)=>Response.json(data,{status,headers:cors});
function b64(s){const a=new TextEncoder().encode(s);let b="";for(const x of a)b+=String.fromCharCode(x);return btoa(b).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");}
async function sign(payload,secret){
 const h=b64(JSON.stringify({alg:"HS256",typ:"JWT"})),p=b64(JSON.stringify(payload)),input=h+"."+p;
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const sig=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(input)));
 let bin="";for(const x of sig)bin+=String.fromCharCode(x);
 return input+"."+btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
}
async function serviceToken(env,room){
 const now=Math.floor(Date.now()/1000);
 return sign({iss:env.LIVEKIT_API_KEY,sub:"tio-cucho-admin",nbf:now-5,exp:now+300,video:{roomAdmin:true,room}},env.LIVEKIT_API_SECRET);
}
async function lk(env,room,path,body){
 const base=env.LIVEKIT_URL.replace(/^wss:/,"https:").replace(/^ws:/,"http:").replace(/\/$/,"");
 const token=await serviceToken(env,room);
 const res=await fetch(base+"/twirp/livekit.RoomService/"+path,{method:"POST",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});
 const txt=await res.text();if(!res.ok)throw new Error("LiveKit "+path+": "+txt.slice(0,300));
 return txt?JSON.parse(txt):{};
}
async function roomState(env,room){
 const data=await lk(env,room,"ListRooms",{names:[room]});
 const found=(data.rooms||[]).find(x=>x.name===room);
 if(!found)return {banned:[]};
 try{const meta=JSON.parse(found.metadata||"{}");return {banned:Array.isArray(meta.tioCuchoBanned)?meta.tioCuchoBanned:[],metadata:meta};}catch{return {banned:[]};}
}
async function verifyHost(env,room,hostIdentity,hostCode){
 if(hostCode!==env.HOST_ACCESS_CODE)return false;
 const list=await lk(env,room,"ListParticipants",{room});
 return (list.participants||[]).some(p=>p.identity===hostIdentity&&String(hostIdentity).startsWith("host-"));
}
export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 const url=new URL(request.url);
 if(request.method!=="POST")return new Response("Not found",{status:404,headers:cors});
 try{
  const d=await request.json(),room=String(d.room||"").trim();
  if(!/^[a-zA-Z0-9_-]{3,48}$/.test(room))return json({error:"Sala inválida."},400);
  if(!env.LIVEKIT_URL||!env.LIVEKIT_API_KEY||!env.LIVEKIT_API_SECRET||!env.HOST_ACCESS_CODE)return json({error:"Faltan secretos del servidor."},503);
  if(url.pathname==="/token"){
   const name=String(d.name||"").trim().slice(0,40),identity=String(d.identity||"").trim(),host=d.role==="host";
   if(!name||!identity||identity.length>128)return json({error:"Nombre o identidad inválidos."},400);
   if(host&&d.hostCode!==env.HOST_ACCESS_CODE)return json({error:"Código de anfitrión incorrecto."},403);
   const state=await roomState(env,room);
   if(state.banned.includes(identity))return json({error:"Fuiste expulsado de esta sala y no podés volver a entrar."},403);
   const now=Math.floor(Date.now()/1000);
   const token=await sign({iss:env.LIVEKIT_API_KEY,sub:identity,nbf:now-5,exp:now+10800,name,video:{room,roomJoin:true,canSubscribe:true,canPublish:true,canPublishData:true,canPublishSources:["camera","microphone"]}},env.LIVEKIT_API_SECRET);
   return json({token,serverUrl:env.LIVEKIT_URL,identity,role:host?"host":"participant",room});
  }
  if(url.pathname==="/kick"){
   const hostIdentity=String(d.hostIdentity||""),targetIdentity=String(d.targetIdentity||"");
   if(!targetIdentity||targetIdentity===hostIdentity)return json({error:"Participante inválido."},400);
   if(!await verifyHost(env,room,hostIdentity,d.hostCode))return json({error:"No autorizado: solo el anfitrión puede expulsar."},403);
   const state=await roomState(env,room);
   if(!state.banned.includes(targetIdentity))state.banned.push(targetIdentity);
   const metadata={...(state.metadata||{}),tioCuchoBanned:state.banned};
   await lk(env,room,"UpdateRoomMetadata",{room,metadata:JSON.stringify(metadata)});
   await lk(env,room,"RemoveParticipant",{room,identity:targetIdentity});
   return json({ok:true,identity:targetIdentity});
  }
  return new Response("Not found",{status:404,headers:cors});
 }catch(e){return json({error:"No se pudo completar la operación: "+String(e.message||e).slice(0,240)},500);}
}};
