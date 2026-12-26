---
en: cost-loss model, early warning
simbolos: ["C", "L", "p"]
alias: [alerta temprana, sistema de alerta, falsa alarma, cuándo evacuar, cuándo avisar, umbral de alerta, pronóstico, early warning, cost loss ratio, false alarm]
preguntas: ["¿Con qué probabilidad conviene evacuar?", "¿Demasiadas falsas alarmas es un error?"]
respuesta: "Se actúa cuando la probabilidad del desastre pasa el costo de prevenir entre la pérdida que se evita. Si prevenir es barato, muchas falsas alarmas son lo correcto."
formula: |
  $$\n{1}{p}>\frac{\n{2}{C}}{\n{3}{L}}$$
  1 arriba | probabilidad que da el pronóstico
  2 arriba | lo que cuesta actuar
  3 abajo | lo que se evita perder
  lee | se actúa si la probabilidad es mayor que el costo de actuar entre la pérdida que se evita.
figura: alerta-cuando
confunde:
  - [clasificacion, "Allí se cuentan los aciertos y errores. Aquí se decide el corte según lo que cuesta cada error."]
  - [valor-esperado, "**\"Nueve de cada diez alarmas fueron falsas: el sistema es malo.\"** Es falso si avisar cuesta poco. Con costo 20 y pérdida 400, conviene avisar desde 5 %."]
---
## La idea
El pronóstico dice 10 % de probabilidad de huaico esta noche. ¿Se evacúa?

Evacuar cuesta: buses, un día sin trabajo, molestias. No evacuar puede costar mucho más. **Se actúa cuando la pérdida esperada supera al costo.**

Con esa regla, casi todas las alarmas serán falsas, y está bien. Quien pide "avisen solo cuando sea seguro" pide que el aviso llegue tarde.

Hay un límite: **la gente se cansa.** Si deja de hacer caso, cada alarma salva menos. Un estudio con ese modelo concluye que entonces conviene un corte algo más alto que el de la cuenta simple.

Avisar vale mucho. Una comisión internacional calculó que saberlo 24 horas antes de una tormenta o una ola de calor puede bajar el daño 30 %.

## Un ejemplo resuelto
Una quebrada inventada. Evacuar cuesta 20 mil soles. Si hay huaico y nadie salió, se pierden 400 mil que se habrían evitado.
:::anota
$$\frac{\n{1}{20}}{\n{2}{400}}=\n{3}{0.05}$$
1 arriba | costo de evacuar
2 abajo | pérdida que se evita
3 arriba | se actúa desde 5 %
:::
Con un pronóstico de 10 % se evacúa. **Nueve de cada diez veces no pasará nada.** Diez evacuaciones cuestan 200 mil y evitan 400 mil.

## Problemas
### Corte para actuar
Cubrir un cultivo contra la helada cuesta 600 soles y evita perder 4000. ¿Desde qué probabilidad conviene cubrirlo?
:::respuesta 0.15
Correcto.
:::
:::si 6.67
Está al revés: va el costo entre la pérdida.
:::
:::si 0.85
Es lo que falta para 1.
:::
:::pista
Costo entre pérdida evitada.
:::
:::solución
$600/4000=0.15$.
:::
### Balance de un sistema
Un sistema avisó 20 veces y acertó 4. Cada aviso cuesta 5 mil soles y cada acierto evita 60 mil. ¿Cuántos miles de soles ganó?
:::respuesta 140
Correcto.
:::
:::si 220
Contaste el costo de los 4 aciertos y olvidaste las 16 falsas alarmas.
:::
:::si 240
Falta restar el costo de avisar.
:::
:::pista
Lo evitado menos todos los avisos.
:::
:::solución
$4\cdot60-20\cdot5=140$, aun con 16 falsas alarmas.
:::
### Nadie hizo caso
Tras seis falsas alarmas, solo tres de cada diez familias salen. ¿Qué se hace primero?
:::opciones
- Explicar la probabilidad y simplificar la salida :: Correcto. Baja el costo de cada alarma y sostiene la confianza.
- Avisar solo con certeza :: La certeza llega con el huaico.
- Multar a quien no salga :: Castiga a quien ya no cree en el aviso, y no lo vuelve más creíble.
:::
:::pista
¿Por qué dejaron de creer?
:::
:::solución
La primera. Decir "una de cada diez veces ocurre" desde el inicio hace que las nueve no parezcan errores.
:::

## Cuándo no vale
- **Con vidas y una cuenta solo de dinero.** Si hay riesgo de muerte, la pérdida es enorme y el corte, muy bajo.
- **Con un pronóstico mal calibrado.** Si dice 10 % y ocurre 2 % de las veces, la regla falla. Se comprueba con años pasados.
- **Si no hay tiempo de salir.** Un aviso de cinco minutos evita mucho menos que la pérdida completa.

## Para el informe
:::anota
"Se recomienda evacuar {1:desde 5 % de probabilidad}. {2:Se esperan nueve salidas sin huaico por cada una con huaico cuando el aviso es de 10 %}."
1 arriba | el corte, acordado antes
2 abajo | para que nadie lo llame error
:::

## Dónde leerlo
- Roulston y Smith, <a href="https://www.lse.ac.uk/CATS/Assets/PDFs/Publications/Papers/2004/61-BoyCriedWolf-2004-Roulston-Smith.pdf" target="_blank" rel="noreferrer">el pastor mentiroso y las falsas alarmas</a>, 2004, en inglés. Leído en resumen.
- OMM, <a href="https://wmo.int/media/magazine-article/triple-dividends-of-early-warning-systems-and-climate-services" target="_blank" rel="noreferrer">beneficios de las alertas tempranas</a>, en inglés. Cita a la Comisión Global de Adaptación, 2019.
