---
en: gross flows, misclassification of transitions
simbolos: ["c", "q"]
alias: [cambios de situación, flujos brutos, transiciones entre rondas, gross flows, quién salió de la pobreza, entradas y salidas, transiciones falsas, movilidad]
preguntas: ["¿Cuántos salieron de la pobreza y cuántos entraron?", "¿Tanta gente cambia de verdad de una ronda a otra?"]
respuesta: "Un panel cuenta quién cambió de situación. Un error pequeño en cada ronda inventa muchos cambios, porque casi todos los que siguen igual pueden parecer distintos."
formula: |
  $$v=\n{1}{c(1-q)}+\n{2}{(1-c)\,q}$$
  1 arriba | cambiaron y se nota
  2 abajo | siguen igual y parecen cambiar
  lee | los cambios que se ven son los verdaderos que se notan, más los falsos de quienes siguen igual.
figura: cambios-situacion
confunde:
  - [rondas, "**\"El porcentaje quedó igual, así que nadie cambió.\"** Es falso. Pudieron salir 50 y entrar 50. En la otra ficha está el cambio del porcentaje. Aquí, cuántas personas se movieron."]
  - [clasificacion, "Ahí el error está en una sola medición. Aquí se juntan los de dos rondas."]
---
## La idea
La pobreza fue 30 % el año pasado y 30 % este año. Parece que no pasó nada. El panel cuenta otra historia: unos salieron y otros entraron. A eso se le llama **flujos**.

Es información muy útil. Si siempre son los mismos, hace falta una política. Si se turnan, otra.

**El problema es el error de medición.** Supón que cada ronda clasifica mal a 5 de cada 100. Para un porcentaje, los errores hacia un lado y hacia el otro se compensan bastante. Para los cambios, no: **cada error, en cualquiera de las dos rondas, crea un cambio falso.**

A quien sigue igual se le ve un cambio si se falló en una ronda y en la otra no. Si la parte mal clasificada es $e$, eso pasa con probabilidad
:::anota
$$q=\n{1}{2}\,e\,(1-e)$$
1 abajo | falla la primera o falla la segunda
:::
Con $e=0.05$, $q$ es 0.095. Casi 10 de cada 100 personas que siguen igual parecen haber cambiado.

**Con datos reales.** En Estados Unidos se volvió a entrevistar a una parte de la gente para saber cuánto se fallaba. Entre los desempleados, la encuesta mostraba que 12.4 % dejaba de buscar trabajo al mes siguiente. Corregido, era **4.8 %**.

## Un ejemplo resuelto
De un año a otro cambia de situación el 8 % de los hogares. Cada ronda clasifica mal al 5 %:
:::anota
$$v=\n{1}{0.08\cdot0.905}+\n{2}{0.92\cdot0.095}=0.072+0.087=0.16$$
1 arriba | cambios verdaderos que se ven
2 abajo | cambios que no existieron
:::
**Se ve el doble de cambios de los que hubo.** De cada 100 cambios que muestra la base, 55 son falsos.

**La corrección** despeja $c$:
$$c=\frac{v-q}{1-2q}=\frac{0.1598-0.095}{0.81}=0.08$$

Se necesita saber $e$. Sale de repetir la pregunta a una parte de la gente pocos días después.

## Problemas
### Cambios que se verán
Cambió de empleo el 4 % de las personas. En dos rondas, quien sigue igual parece cambiar con probabilidad 0.10. ¿Qué porcentaje de cambios mostrará el panel?
:::respuesta 13.2 %
Correcto. Más del triple.
:::
:::si 14
Sumaste 4 y 10. Los cambios falsos salen solo del 96 % que sigue igual, y algunos verdaderos no se notan.
:::
:::si 9.6
Esos son los falsos. Faltan los verdaderos que se notan.
:::
:::pista
$0.04\cdot0.90$, más los falsos.
:::
:::solución
$$0.04\cdot0.90+0.96\cdot0.10=0.036+0.096=0.132$$
:::
### Cambios corregidos
Un panel muestra 26 % de hogares que cambiaron. Se sabe que $q$ es 0.20. ¿Qué porcentaje cambió de verdad?
:::respuesta 10 %
Correcto.
:::
:::si 6
Falta dividir entre $1-2q$.
:::
:::si 7.5
Dividiste entre $1-q$. En el denominador va dos veces $q$.
:::
:::pista
$0.26-0.20=0.06$.
:::
:::solución
$$\frac{0.26-0.20}{1-0.40}=0.10$$
:::
### Lectura de un cuadro de pobreza
Entre dos rondas, el 15 % de los hogares salió de la pobreza y el 14 % entró. Muchos quedaron a pocos soles de la línea. ¿Qué se informa?
:::opciones
- El cuadro, con cuántos cambios fueron de pocos soles :: Correcto. Quien pasa de 5 soles por debajo a 5 por encima pudo no cambiar. Separarlos muestra cuántos cambios son claros.
- Que casi un tercio de los hogares cambió de vida :: Buena parte puede ser error al medir el gasto.
- Solo que la pobreza bajó un punto :: Es cierto y seguro, pero deja fuera lo que el panel permite ver.
:::
:::pista
¿Qué hogares cambian con un error pequeño en el gasto?
:::
:::solución
La primera. Se puede pedir que el cambio supere, por ejemplo, el 10 % de la línea para llamarlo salida.
:::

## Cuándo no vale
- **Los errores se repiten.** Si la misma persona contesta mal las dos veces, no aparece un cambio falso. La fórmula exagera la corrección.
- **Los dos lados no fallan igual.** Se confunde más a un desempleado que a un ocupado. Entonces se usa una tabla de errores completa.
- **$q$ se acerca a 0.5.** El denominador se vuelve cero: los datos ya no dicen nada.
- **Se fue gente del panel.** Quien se muda suele cambiar más. Ve [[perdidas-panel|pérdidas en un panel]].

## En R
```r
q <- function(e) 2 * e * (1 - e); v <- function(c, q) c * (1 - q) + (1 - c) * q
round(c(q(.05), v(.08, q(.05)), v(.04, .10)), 3)                 # 0.095 0.160 0.132
corr <- function(v, q) (v - q) / (1 - 2 * q)
c(corr(v(.08, q(.05)), q(.05)), corr(.26, .20))                  # 0.08 0.10
```

## Para el informe
:::anota
"Entre las dos rondas, el {1:16 % de los hogares cambió de situación}. {2:Con el error de clasificación medido en una reentrevista}, el cambio real se estima en {3:8 %}."
1 arriba | lo que muestra la base
2 abajo | de dónde sale la corrección
3 abajo | la mitad
:::

## Dónde leerlo
- <a href="https://www.nber.org/papers/w4434.pdf" target="_blank" rel="noreferrer">Poterba y Summers (1993)</a>, abierto y en inglés. De ahí sale el caso de Estados Unidos.
- <a href="https://nber.org/system/files/working_papers/w1109/w1109.pdf" target="_blank" rel="noreferrer">Poterba y Summers (1983)</a>, abierto y en inglés. Cuánta gente se clasifica mal, según la reentrevista.
