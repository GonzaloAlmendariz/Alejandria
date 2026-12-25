---
en: catch per unit effort, landing survey
simbolos: []
alias: [pesca artesanal, captura por embarcación, desembarque, esfuerzo de pesca, caleta, CPUE pesca, catch per unit effort, landing survey]
preguntas: ["¿Cómo se estima cuánto se pesca en una caleta?", "¿Qué hago con los botes que vuelven vacíos?"]
respuesta: "La captura total es lo que trae un bote en un día, por los días de bote que hubo. Una encuesta pesa en el muelle y otra cuenta quién salió."
formula: |
  $$T=\n{1}{k}\cdot\n{2}{b\cdot a\cdot d}$$
  1 abajo | kilos por bote y por día
  2 arriba | botes, parte que sale y días
  lee | la captura es lo que trae un bote al día, por los botes, por la parte que sale, por los días.
figura: desembarque-pesca
confunde:
  - [captura-esfuerzo, "**\"Bajó la captura: hay menos peces.\"** Es falso si salieron menos botes. En la otra ficha se usa cuánto trae cada salida para saber si hay más o menos animales. Aquí, para calcular el total."]
---
## La idea
En una caleta hay 120 botes. Nadie pesa todo lo que traen. **Se parte en dos preguntas más fáciles:**

1. **¿Cuánto trae un bote en un día?** Se sortean días y desembarques, y se pesa en el muelle.
1. **¿Cuántos días de bote hubo?** Se cuenta cuántos botes hay, y en días sorteados, qué parte salió.

El total es el producto. Se hace **por mes y por tipo de bote o de red,** porque uno grande trae diez veces más.

**Los que vuelven vacíos cuentan.** Quien pesa en el muelle se acerca al bote que está descargando. Los que no traen nada se van sin que nadie los mire, y el promedio sale alto.

**Cuántos desembarques.** La FAO da un ejemplo: si en el mes pueden ocurrir hasta 3000, hacen falta 123 para una exactitud de 95 %, unos 13 en cada uno de diez días.

## Un ejemplo resuelto
Son datos inventados, de un mes en una caleta con 120 botes. En los días sorteados salió el 60 %. Se podía pescar 26 días. En 123 desembarques, el promedio fue de 45 kilos:

:::anota
$$\n{1}{45}\cdot\n{2}{120\cdot0.60\cdot26}=45\cdot1872=84\,240$$
1 abajo | kilos por salida
2 arriba | salidas del mes
:::
**Son 84 toneladas.**

**¿Y si no se anotaron los vacíos?** Si de cada 100 salidas 15 volvieron sin nada, y los 45 kilos son solo de las otras 85, el promedio de verdad es 38.25. El total baja a 71 600 kilos. **Se había exagerado 18 %.**

## Problemas
### Captura del mes
Hay 80 botes, cada día sale la mitad, y se pesca 20 días. Cada salida trae 30 kilos. ¿Cuántos kilos se pescaron?
:::respuesta 24000
Correcto.
:::
:::si 48000
Falta que solo sale la mitad.
:::
:::si 800
Esas son las salidas.
:::
:::pista
$30\cdot80\cdot0.5\cdot20$.
:::
:::solución
$$30\cdot800=24\,000$$
:::
### Promedio con los vacíos
En 40 desembarques pesados el promedio fue 50 kilos. Otros 10 botes volvieron sin nada. ¿Cuál es el promedio por salida?
:::respuesta 40
Correcto.
:::
:::si 50
Ese es solo de los que trajeron algo.
:::
:::si 25
Promediaste 50 y 0 como si fueran igual de frecuentes.
:::
:::pista
$40\cdot50/50$.
:::
:::solución
$$\frac{2000}{50}=40$$
:::
### Días para pesar
El equipo solo puede ir los lunes, que es cuando hay más botes. ¿Qué se cambia?
:::opciones
- Se sortean los días, y se visita también cuando hay poco :: Correcto. El lunes después de un descanso trae más, y no representa a la semana.
- Se va todos los lunes, para que sean comparables :: Comparables entre sí, y todos distintos del resto.
- Se va dos lunes y se pesa el doble :: Más peso del mismo día.
:::
:::pista
¿Qué tienen de especial los lunes?
:::
:::solución
La primera. Si el lunes de verdad es distinto, se hace un grupo aparte con los lunes.
:::

## Cuándo no vale
- **Venta en el mar.** Lo que se pasa a otro barco no llega al muelle.
- **Pescadores a pie.** No tienen bote. Van en otro grupo, contados por persona.
- **Usarlo para multar.** Si el pescador teme una cuota, no deja pesar, o descarga en otra playa.
- **Mezclar redes.** El promedio de una bolichera y de un pinta no describe a ninguno.

## En R
```r
salidas <- 120 * 0.60 * 26
c(salidas = salidas, kilos = 45 * salidas, con_vacios = 45 * 0.85 * salidas)    # 1872 84240 71604
round(100 * (1 / 0.85 - 1))                                                     # 18
```

## Para el informe
:::anota
"En marzo se desembarcaron {1:unas 72 toneladas}, {2:con 1872 salidas y 38 kilos por salida}. {3:El promedio incluye los botes que volvieron vacíos}."
1 arriba | el total
2 abajo | las dos partes
3 abajo | lo que más se olvida
:::

## Dónde leerlo
- <a href="https://www.fao.org/4/Y2790E/y2790e03.htm" target="_blank" rel="noreferrer">FAO, encuestas de pesca por muestreo</a>, abierto, en inglés. La captura como producto del rendimiento y el esfuerzo.
- <a href="https://www.fao.org/4/y2790e/y2790e0b.htm" target="_blank" rel="noreferrer">FAO, encuestas de desembarque</a>, abierto, en inglés. Cuántos desembarques pesar y en qué sitios.
