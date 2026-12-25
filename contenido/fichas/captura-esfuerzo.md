---
en: catch per unit effort, CPUE
simbolos: []
alias: [CPUE, captura por unidad de esfuerzo, esfuerzo de pesca, rendimiento por faena, hiperestabilidad, hallazgos por inspección, incautaciones, catch per unit effort]
preguntas: ["¿Hay menos peces o se pescó menos?", "¿Más hallazgos significa más problema o más búsqueda?"]
respuesta: "Es lo que se obtuvo dividido entre lo que se buscó: kilos por hora de red. Sirve para seguir si algo abunda, mientras la manera de buscar no cambie."
formula: |
  $$U=\frac{\n{1}{C}}{\n{2}{E}}$$
  1 arriba | kilos capturados entre todos
  2 abajo | horas de pesca entre todos
  lee | el rendimiento es la captura total entre el esfuerzo total.
figura: captura-esfuerzo
confunde:
  - [incidencia, "**\"La captura por hora no bajó, así que hay los mismos peces.\"** Es falso si los pescadores siguen a los cardúmenes o mejoraron el equipo. En la otra ficha también se divide entre el tiempo, y ahí el tiempo de una persona vale siempre igual."]
---
## La idea
El año pasado un puerto desembarcó 300 toneladas y este año, 200. ¿Hay menos peces? Quizás salieron menos lanchas. **Por eso se divide entre el esfuerzo:** horas de red, anzuelos puestos, viajes.

La captura por esfuerzo sigue a la abundancia solo si cada hora pesca siempre la misma parte de los peces que hay. **Eso falla de tres maneras:**

1. **El equipo mejora.** Una lancha con sonar pesca más en una hora. La cifra sube sin que haya más peces.
1. **Se pesca donde quedan.** Si el cardumen se junta en una zona y todos van ahí, la cifra se mantiene mientras el total cae. A esto se le llama **hiperestabilidad**.
1. **La medida del esfuerzo se queda corta.** Si se cuentan días y cada día se busca más horas, la baja no se nota.

**Lo mismo ocurre en tierra.** Los hallazgos de una fiscalización, las incautaciones o los casos detectados suben cuando se busca más, y también cuando se aprende a buscar. Una cifra de hallazgos sin su esfuerzo no dice casi nada.

## Un ejemplo resuelto
Son datos inventados. Tres lanchas salen el mismo día:

| Lancha | Kilos | Horas | Kilos por hora |
|---|--:|--:|--:|
| 1 | 120 | 6 | 20 |
| 2 | 80 | 2 | 40 |
| 3 | 100 | 10 | 10 |

Se suma todo y después se divide:
:::anota
$$\frac{\n{1}{120+80+100}}{\n{2}{6+2+10}}=16.7\text{ kg por hora}$$
1 arriba | todos los kilos
2 abajo | todas las horas
:::
**El promedio de la última columna da 23.3,** y es otra cosa. Le da a la lancha que salió dos horas el mismo peso que a la que salió diez.

**Cuánto puede engañar.** Supón que la captura por hora se mueve como la raíz de la abundancia. Si los peces caen a la mitad, la cifra baja solo a 71 %. Cuando la cifra llegue a la mitad, quedará la cuarta parte.

## Problemas
### Rendimiento de dos lanchas
Una lancha captura 90 kilos en 10 horas y otra, 150 kilos en 20 horas. ¿Cuántos kilos por hora se obtuvieron en conjunto?
:::respuesta 8
Correcto.
:::
:::si 8.25
Promediaste 9 y 7.5. Una pescó el doble de horas que la otra.
:::
:::si 240
Esa es la captura total. Falta dividir entre las horas.
:::
:::pista
Suma los kilos, suma las horas y divide.
:::
:::solución
$$\frac{90+150}{10+20}=8$$
:::
### Cifra que se resiste a bajar
En una zona, la captura por hora sigue a la raíz de la abundancia. Los peces cayeron a la cuarta parte. ¿Qué porcentaje de la captura por hora de antes se obtiene ahora?
:::respuesta 50
Correcto. La cifra muestra la mitad de lo que había, y queda la cuarta parte.
:::
:::si 25
Ese es el porcentaje de peces. La captura por hora baja menos.
:::
:::si 6.25
Elevaste al cuadrado. Aquí va la raíz.
:::
:::pista
$\sqrt{0.25}$.
:::
:::solución
$$\sqrt{0.25}=0.5=50\,\%$$
:::
### Más hallazgos en la fiscalización
Una entidad halló 80 casos de trabajo infantil el año pasado y 120 este año. Hizo 400 visitas y luego 800. ¿Qué se informa?
:::opciones
- Los hallazgos por cada 100 visitas bajaron de 20 a 15, y hay que ver si se visitó el mismo tipo de lugar :: Correcto. Si las visitas nuevas fueron a empresas menos sospechosas, tampoco se puede decir que el problema bajó.
- El trabajo infantil subió 50 % :: Subieron los casos hallados, con el doble de visitas.
- El trabajo infantil bajó 25 % :: Bajó el hallazgo por visita. Puede deberse a quién se visitó.
:::
:::pista
Divide los casos entre las visitas de cada año.
:::
:::solución
La primera. Para saber cuánto hay de verdad, una parte de las visitas se sortea.
:::

## Cuándo no vale
- **Cambió la manera de buscar.** Se anota desde cuándo se usa cada equipo. Con esos datos un modelo puede corregir una parte.
- **Zonas cerradas.** Donde no se pescó no hay cifra, y no significa que no haya peces.
- **Como número de peces.** Es una señal de si suben o bajan. Para saber cuántos hay, están la [[captura|captura y recaptura]] y la [[remocion|remoción]].
- **Capturas de cero.** Se incluyen. Si se guardan solo los viajes con pesca, la cifra sale alta.

## En R
```r
kilos <- c(120, 80, 100); horas <- c(6, 2, 10)
round(c(junta = sum(kilos) / sum(horas), promedio = mean(kilos / horas)), 1)   # 16.7 23.3
round(100 * sqrt(c(1, 0.5, 0.25)))                                             # 100 71 50
```

## Para el informe
:::anota
"La captura bajó de {1:20 a 16 kilos por hora de red}. {2:Se cuentan todas las salidas, también las que no pescaron}. {3:En 2025 seis lanchas instalaron sonar, así que la baja puede ser mayor}."
1 arriba | con su unidad de esfuerzo
2 abajo | los ceros entran
3 abajo | qué cambió en la búsqueda
:::

## Dónde leerlo
- <a href="https://www.bmis-bycatch.org/system/files/zotero_attachments/library_1/IENWEB85%20-%20Hoyle%20et%20al.%20-%202024%20-%20Catch%20per%20unit%20effort%20modelling%20for%20stock%20assessme.pdf" target="_blank" rel="noreferrer">Hoyle y otros, 2024, buenas prácticas con la captura por esfuerzo</a>, abierto, en inglés. Por qué la cifra se separa de la abundancia y qué revisar.
- @lohr(4.1), sobre dividir un total entre otro.
