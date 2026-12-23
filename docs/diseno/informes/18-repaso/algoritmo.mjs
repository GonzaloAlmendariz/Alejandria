// Repaso de Alejandría. Sin dependencias. Las fechas son números de día (hora local), no milisegundos.
export const ESCALERA=[2,7,21,60,120]; // días hasta la próxima vez

// El estado de una ficha sale siempre de su historial. Si la regla cambia, se recalcula y no se pierde nada.
// intento: {dia, correcta, ayuda, seguridad:'adivino'|'creo'|'seguro', tipo:'calcular'|'predecir'|'elegir'|'explicar', entrada}
export function estadoDe(intentos){
  if(!intentos.length) return {estado:'sin ver'};
  let escalon=0, recaida=false, ultimo=null, lejos=false;
  const dias=new Set(), tipos=new Set();
  for(const i of intentos){
    const salio=i.correcta&&!i.ayuda, firme=salio&&i.seguridad!=='adivino';
    const paso=ultimo===null?null:i.dia-ultimo;
    if(paso===null){ escalon=firme&&i.entrada&&i.seguridad==='seguro'?1:0; recaida=!firme; }
    else if(!salio){ if(!recaida&&paso>=1) escalon=Math.max(0,escalon-1); recaida=true; }
    else if(firme&&paso>=1){                       // el mismo día no sube
      if(recaida) recaida=false;                   // confirma y sigue desde donde bajó
      else{ escalon=Math.min(escalon+1,4);
            while(escalon<4&&paso>=ESCALERA[escalon]) escalon++; } // llegó tarde y salió: ese tiempo cuenta
    }                                              // acertó adivinando: no sube ni baja
    if(firme){ dias.add(i.dia); tipos.add(i.tipo); if(paso>=21) lejos=true; }
    ultimo=i.dia;
  }
  const dominada=!recaida&&dias.size>=3&&tipos.size>=2&&lejos;
  return {escalon,ultimo,debe:ultimo+(recaida?2:ESCALERA[escalon]),
          estado:recaida?'por afirmar':dominada?'dominada':'en marcha'};
}

// Qué se pregunta hoy: solo lo que ya toca. Primero lo que pide la próxima ficha, luego lo más atrasado,
// y de capítulos distintos mientras se pueda.
export function hoy(fichas,dia,antes=[],cupo=3){
  const v=fichas.filter(f=>f.e.debe<=dia).sort((a,b)=>antes.includes(b.id)-antes.includes(a.id)||a.e.debe-b.e.debe||a.id.localeCompare(b.id));
  const r=[]; for(const f of v) if(r.length<cupo&&!r.some(x=>x.cap===f.cap)) r.push(f);
  for(const f of v) if(r.length<cupo&&!r.includes(f)) r.push(f);
  return r;
}
