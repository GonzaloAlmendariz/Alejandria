---
en: regulatory impact assessment
simbolos: []
alias: [análisis de impacto regulatorio, AIR, evaluar una norma antes de aprobarla, análisis de calidad regulatoria, ACR, opción cero, no hacer nada, regulatory impact assessment, RIA]
preguntas: ["¿Conviene aprobar esta norma?", "¿Cómo se compara una ley con no hacer nada?"]
respuesta: "Antes de aprobar una norma se comparan varias salidas, también la de no hacer nada. De cada una se cuenta solo lo que cambia frente a dejar todo como está."
formula: |
  $$\text{neto}=\n{1}{\Delta\text{beneficios}}-\n{2}{\Delta\text{costos}}$$
  1 arriba | lo que se gana frente a no hacer nada
  2 abajo | lo que se gasta de más
  lee | el beneficio neto es lo que se gana de más menos lo que cuesta de más, frente a no hacer nada.
figura: impacto-regulatorio
confunde:
  - [costo-beneficio, "Es la misma resta. Aquí se agrega de dónde salen las opciones, a quién le toca pagar y qué pasa si nadie cumple."]
  - [costo-tramite, "**\"La norma no le cuesta nada al Estado, así que no cuesta.\"** Es falso. La pagan quienes tienen que cumplirla. La otra ficha calcula cuánto."]
---
## La idea
Hay accidentes con motos y el Congreso discute obligar a usar un chaleco reflectante. Parece obvio aprobarlo. **El análisis de impacto regulatorio** (*regulatory impact assessment*) hace cuatro preguntas antes:

1. **¿Cuál es el problema y qué tan grande es?** Con datos, no con una noticia.
2. **¿Qué pasará si no se hace nada?** Los accidentes pueden estar bajando solos. Esa es la **opción cero**.
3. **¿Qué otras salidas hay?** Al menos una que no sea una prohibición: informar, señalizar, dar un incentivo.
4. **¿Qué gana y qué pierde cada quien con cada una?**

En el Perú el manual de análisis previo pide seis partes: problema, objetivos, alternativas, evaluación de impactos, implementación y seguimiento. Pide además **consultar a los afectados**, y advierte que la elección no puede apoyarse solo en esa consulta.

**El cumplimiento va en la cuenta.** Una norma que cumple el 30 % trae el 30 % del beneficio, o menos, porque suelen cumplirla quienes ya eran cuidadosos.

## Un ejemplo resuelto
Tres salidas para los accidentes, en millones de soles al año y frente a no hacer nada. Cifras inventadas.

| Opción | Beneficio si todos cumplen | Cumplen | Beneficio | Costo | Neto |
|:--|--:|--:|--:|--:|--:|
| No hacer nada | | | 0 | 0 | 0 |
| Chaleco obligatorio | 60 | 40 % | 24 | 30 | **−6** |
| Iluminar 50 cruces | 20 | 100 % | 20 | 8 | **12** |

:::anota
$$\n{1}{60\cdot0.4}-\n{2}{30}=-6$$
1 arriba | solo cuenta lo que se cumple
2 abajo | los chalecos y la fiscalización
:::
El chaleco promete el triple y termina perdiendo. Se ve también **desde dónde cambia la respuesta**: le gana a no hacer nada si cumple más del 50 %, porque $30/60=0.5$. Para ganarle a la iluminación tendría que cumplir más del 70 %.

**Quién paga.** Los chalecos los compran los motociclistas y la iluminación, el municipio. Se dice siempre, aunque el neto sea el mismo.

## Problemas
### Beneficio neto con cumplimiento
Una norma daría 80 millones de beneficio si todos la cumplen y cuesta 35 millones. Se espera que cumpla el 60 %. ¿Cuál es el neto, en millones?
:::respuesta 13
Correcto.
:::
:::si 45
Es el neto si todos cumplieran.
:::
:::si 27
Aplicaste el 60 % también al costo. En este caso el costo es fijo.
:::
:::pista
El beneficio que llega es $80\cdot0.6$.
:::
:::solución
$48-35=13$.
:::
### Cumplimiento mínimo
Otra norma daría 50 millones si todos la cumplen y cuesta 20. ¿Qué proporción tiene que cumplir para que no pierda?
:::respuesta 0.4
Correcto.
:::
:::si 0.6
Es la parte que podría no cumplir.
:::
:::si 2.5
Dividiste al revés. Sale el beneficio por cada sol gastado.
:::
:::pista
¿Con qué cumplimiento el beneficio es igual a 20?
:::
:::solución
$20/50=0.4$.
:::
### La opción que falta
Un informe compara tres versiones de una multa: de 100, 300 y 500 soles. ¿Qué le falta?
:::opciones
- No hacer nada, y una salida que no sea una multa :: Correcto. Las tres opciones son la misma idea con otro monto.
- Una multa de 1000 soles :: Sería una cuarta versión de lo mismo.
- La opinión de los multados :: Conviene consultarlos, y primero hay que tener opciones distintas.
:::
:::pista
¿En qué se parecen las tres?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lo que no se puede poner en soles** queda fuera de la resta, y puede ser lo más importante. Se nombra al lado, con su tamaño: ve [[criterios-multiples|varios criterios]].
- **La decisión ya está tomada.** Un análisis hecho para justificarla se nota: le falta la opción cero o le sobra cumplimiento.
- **Derechos.** Un beneficio neto positivo no autoriza a quitarle un derecho a un grupo.

## Para el informe
:::anota
"Comparamos el chaleco con iluminar cruces y {1:con no hacer nada}. {2:Con 40 % de cumplimiento, el chaleco pierde 6 millones al año}. {3:Convendría si lo usara más de la mitad}, y los motociclistas pagarían el costo."
1 arriba | el punto de comparación
2 abajo | el resultado con el supuesto a la vista
3 abajo | desde dónde cambia la conclusión
:::

## Dónde leerlo
- Perú, 2021, <a href="https://img.lpderecho.pe/wp-content/uploads/2021/07/Manual-para-la-aplicacion-del-Analisis-de-Impacto-Regulatorio-Ex-Ante-LP.pdf" target="_blank" rel="noreferrer">Manual para la aplicación del análisis de impacto regulatorio ex ante</a>. Se leyó hasta la comparación de alternativas.
