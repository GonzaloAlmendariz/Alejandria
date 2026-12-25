---
en: messaging app surveys, WhatsApp surveys
simbolos: [t, s, k]
alias: [encuesta por whatsapp, whatsapp, sms, mensajes de texto, chatbot, IVR, encuesta automática, llamada grabada, messaging survey]
preguntas: ["¿Puedo hacer una encuesta por WhatsApp?", "¿Qué responde más gente, WhatsApp, mensajes de texto o una llamada grabada?"]
respuesta: "Es una encuesta que llega al celular como una conversación automática. Es barata y rápida, y solo alcanza a quienes ya figuran en una lista de números."
formula: |
  $$\n{1}{t}=\n{2}{s}\cdot\n{3}{k}$$
  1 abajo | parte de los invitados que termina
  2 arriba | parte que empieza
  3 abajo | de esos, parte que llega al final
  lee | de los invitados terminan los que empiezan, por los que no abandonan.
figura: encuesta-mensajes
confunde:
  - [encuesta-telefonica, "**\"Mandé el enlace a mis grupos y contestaron 2000 personas.\"** Es falso que eso sea una muestra. Nadie sabe quién lo recibió. Una encuesta por mensajes parte de una lista con números sorteados. En la telefónica, los números se pueden generar al azar."]
---
## La idea
La persona recibe un saludo, acepta y contesta tocando opciones o escribiendo. No hace falta que alguien llame.

**Qué se sabe.** En Colombia se sorteó el medio entre 2410 personas refugiadas de Venezuela que ya estaban en una lista:

| Medio | Empezó | Terminó, de los que empezaron | Respuesta |
|:--|--:|--:|--:|
| WhatsApp | 60 % | 92 % | 55 % |
| Llamada grabada | 55 % | 77 % | 43 % |
| Mensaje de texto | 33 % | 82 % | 27 % |

**Casi todos los que empiezan por WhatsApp terminan.** Pueden parar y seguir más tarde. En la llamada grabada, si cortan, se perdió.

En ese estudio el mensaje de texto recibió más respuestas de mujeres. En los otros dos medios, los que contestaron se parecían a los invitados.

**Funcionó porque había una lista buena.** Eran personas que ya habían dado su número a una organización conocida. En la población general no existe esa lista, y WhatsApp no permite escribirle a cualquiera.

**Para qué sirve:** rondas de seguimiento, alumnos de un curso, beneficiarios de un programa, clientes.

## Un ejemplo resuelto
Son datos inventados. Una ONG quiere 600 respuestas de sus beneficiarios. El 85 % tiene un número que funciona, y espera que empiece el 60 % y termine el 92 %.
:::anota
$$\frac{\n{1}{600}}{\n{2}{0.85}\cdot0.60\cdot0.92}=1278.8$$
1 arriba | las que necesita
2 abajo | los que se pueden contactar
:::
**Hay que sortear 1279 personas del padrón.** El otro 15 %, sin número, no se borra del informe: se busca por otro medio o se dice que falta.

## Problemas
### Respuestas esperadas
Invitas a 4000 personas. Empieza el 45 % y de ellas termina el 80 %. ¿Cuántas respuestas completas tendrás?
:::respuesta 1440
Correcto.
:::
:::si 1800
Esas empiezan. Falta descontar a quienes abandonan.
:::
:::si 3200
Aplicaste el 80 % a todas las invitadas. Es solo sobre las que empiezan.
:::
:::pista
Son dos pasos, uno después del otro.
:::
:::solución
$$4000\cdot0.45\cdot0.80=1440$$
:::
### Encuesta a un distrito
Una municipalidad quiere saber qué piensan sus vecinos y propone publicar el enlace en 30 grupos de WhatsApp. ¿Qué le dices?
:::opciones
- Que sirve para recoger ideas y no para decir qué porcentaje piensa algo :: Correcto. Contesta quien está en esos grupos y quiere contestar.
- Que está bien si contestan más de 2000 :: El número no arregla quiénes son. Se equivocaría igual, con más seguridad.
- Que use 100 grupos para que sea representativa :: Siguen siendo personas que están en grupos.
:::
:::pista
¿Quién no tenía ninguna posibilidad de contestar?
:::
:::solución
La primera. Es una muestra de [[mal-elegidos|voluntarios]]. Para un porcentaje hace falta un sorteo.
:::

## Cuándo no vale
- **Cuestionarios largos.** Pocas preguntas, cortas y con opciones. Una tabla de escalas no cabe en un celular.
- **El celular se comparte.** No sabes si contestó la persona sorteada. Conviene preguntar edad o iniciales y compararlas con la lista.
- **Temas de riesgo.** La conversación queda guardada en el aparato y otro la puede leer.
- **Los datos pasan por otra empresa.** Se dice en el consentimiento. Ve [[datos-personales|consentimiento y datos personales]].
- **Un mensaje de un número desconocido parece estafa.** Se avisa antes por un canal que la persona reconozca.

## En R
```r
medios <- data.frame(empieza = c(.60, .55, .33), termina = c(.92, .77, .82), row.names = c("whatsapp", "llamada", "sms"))
round(100 * with(medios, empieza * termina))     # 55 42 27: el redondeo mueve un punto
ceiling(600 / (.85 * .60 * .92))                 # 1279
4000 * .45 * .80                                 # 1440
```

## Para el informe
:::anota
"Se invitó por WhatsApp a {1:1279 beneficiarios sorteados del padrón}. Contestó el 47 %. {2:El 15 % no tenía un número que funcionara, y no está representado}."
1 arriba | de dónde salieron los números
2 abajo | quiénes quedaron fuera
:::

## Dónde leerlo
- <a href="https://epflicht.ulb.uni-bonn.de/download/pdf/710873" target="_blank" rel="noreferrer">Encuestas automáticas por WhatsApp, IZA (2022)</a>, abierto y en inglés. El experimento de Colombia, con costos y tiempos.
