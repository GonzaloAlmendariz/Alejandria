---
en: cut-off choice, decision threshold, Youden index
simbolos: []
alias: [punto de corte, umbral, corte de un puntaje, índice de youden, youden, costo de los errores, falso positivo o falso negativo, cut-off, threshold]
preguntas: ["¿Desde qué puntaje se entra al programa?", "¿Qué error es peor, incluir de más o dejar fuera?"]
respuesta: "El corte se elige según cuánto cuesta cada error. Si dejar fuera a quien necesita es tres veces peor que incluir de más, conviene incluir desde 25 % de probabilidad."
formula: |
  $$\frac{\n{1}{100}}{\n{1}{100}+\n{2}{300}}=\n{3}{25\,\%}$$
  1 arriba | costo de incluir a quien no correspondía
  2 abajo | costo de dejar fuera a quien sí
  3 arriba | probabilidad desde la que conviene incluir
  lee | cien dividido entre cien más trescientos da veinticinco por ciento.
figura: punto-corte
confunde:
  - [clasificacion, "Ahí se mide cuánto acierta un puntaje en todos los cortes. Aquí se elige uno."]
---
## La idea
Un puntaje ordena a los hogares por su probabilidad de ser pobres. Falta decidir desde dónde entran. Mover el corte cambia un error por otro, así que la pregunta es **cuánto cuesta cada uno**.

- **Incluir a quien no correspondía** gasta un bono.
- **Dejar fuera a quien sí** cuesta lo que esa familia pierde. Es más difícil de poner en soles, y hay que hacerlo igual: quien fija un corte ya lo hizo, aunque no lo diga.

**La regla.** Conviene incluir a un hogar si su probabilidad de ser pobre es mayor que
:::anota
$$\frac{\n{1}{c_1}}{c_1+\n{2}{c_2}}$$
1 arriba | costo de incluir de más
2 abajo | costo de dejar fuera
:::
Si los dos errores cuestan lo mismo, el corte es 50 %. Si dejar fuera es tres veces peor, 25 %.

**El índice de Youden,** muy usado, elige el corte con mayor sensibilidad más especificidad. No pregunta por los costos ni por cuántos pobres hay. Escogerlo también es una decisión sobre los costos, tomada sin mirar.

## Un ejemplo resuelto
Mil hogares, 300 de ellos pobres. Un puntaje con tres cortes posibles, datos inventados. Incluir de más cuesta 100 soles, y dejar fuera, 300.

| Corte | Pobres fuera | No pobres dentro | Costo | Sensibilidad más especificidad |
|:--|--:|--:|--:|--:|
| Bajo | 30 | 280 | 37\,000 | 1.50 |
| Medio | 75 | 140 | **36\,500** | **1.55** |
| Alto | 150 | 42 | 49\,200 | 1.44 |

:::anota
$$\n{1}{75\cdot300}+\n{2}{140\cdot100}=36\,500$$
1 abajo | pobres que quedaron fuera
2 arriba | no pobres que entraron
:::

Gana el corte medio, por poco. **Si dejar fuera costara 1000 y no 300,** el corte bajo costaría 58\,000 y el medio, 89\,000. Youden seguiría eligiendo el medio.

## Problemas
### Probabilidad para incluir
Incluir de más cuesta 50 soles y dejar fuera, 200. ¿Desde qué probabilidad de ser pobre conviene incluir a un hogar, en porcentaje?
:::respuesta 20 %
Correcto.
:::
:::si 25
Dividiste un costo entre el otro. Abajo van los dos sumados.
:::
:::si 80
Está al revés. Mientras más cuesta dejar fuera, más bajo es el corte.
:::
:::pista
$50/(50+200)$.
:::
:::solución
$50/250=20\,\%$. Con 20 % de probabilidad, el daño esperado por dejar fuera, $0.2\cdot200=40$, iguala al de incluir, $0.8\cdot50=40$.
:::
### Costo de un corte
Con un corte quedan fuera 40 pobres y entran 120 que no lo son. Dejar fuera cuesta 300 y incluir de más, 100. ¿Cuánto cuestan los errores en total, en soles?
:::respuesta 24000 soles
Correcto.
:::
:::si 16000
Contaste los 160 errores al mismo costo. Dejar fuera cuesta el triple.
:::
:::si 40000
Cambiaste los costos de lugar.
:::
:::pista
$40\cdot300+120\cdot100$.
:::
:::solución
$12\,000+12\,000=24\,000$.
:::
### El mismo corte en otra región
Un corte se eligió con Youden en una región con 40 % de pobres. Se va a usar en otra con 5 %. ¿Qué conviene revisar?
:::opciones
- Cuántos de los incluidos serán pobres, y su costo :: Correcto. Con tan pocos pobres, la mayoría de los incluidos no lo será, aunque el puntaje acierte igual.
- Nada, la sensibilidad y la especificidad no cambian :: Puede que no cambien. Lo que cambia es cuántas personas hay de cada lado.
- El área bajo la curva :: Dice qué tan bueno es el puntaje, no dónde cortar.
:::
:::pista
¿Cuántos no pobres hay por cada pobre en cada región?
:::
:::solución
En la primera hay 1.5 no pobres por pobre. En la segunda, 19. El mismo porcentaje de errores entre ellos son muchísimas más personas.
:::

## Cuándo no vale
- **Con presupuesto para una cantidad fija de cupos,** el corte lo pone el presupuesto: entran los de mayor puntaje hasta que se acaba.
- **La regla necesita probabilidades bien calibradas.** Si el puntaje dice 25 % y en realidad es 40 %, el corte queda mal: [[acierto-pronosticos]].
- **Un corte elegido con los mismos datos** se ve mejor de lo que es. Se comprueba en otros: [[validacion-cruzada]].
- **En un corte exacto,** dos hogares casi iguales reciben un trato distinto. Conviene prever reclamos.
- **Un corte elegido por costos,** con un modelo de clientes que se van, está en [[caso-abandono]].
- **Si no hay un caso conocido con que comparar,** como en la nota mínima de un examen, el corte lo fijan especialistas: [[corte-jueces]].

## En R
```r
fuera <- c(bajo = 30, medio = 75, alto = 150); dentro <- c(280, 140, 42)
fuera * 300 + dentro * 100                           # 37000, 36500 y 49200
fuera * 1000 + dentro * 100                          # 58000, 89000 y 154200
(1 - fuera / 300) + (1 - dentro / 700)               # 1.50, 1.55 y 1.44
```

## Para el informe
"El corte se eligió suponiendo que dejar fuera a un hogar pobre es tres veces peor que incluir a uno que no lo es. Si fuera diez veces peor, convendría un corte más bajo, que incluye a 140 hogares no pobres más."

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8831439/" target="_blank" rel="noreferrer">Un artículo abierto</a> describe más de treinta formas de elegir el corte, con sus fórmulas. En inglés.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6135476" target="_blank" rel="noreferrer">Otro, más corto,</a> explica por qué conviene decidir antes del estudio qué error importa más.
