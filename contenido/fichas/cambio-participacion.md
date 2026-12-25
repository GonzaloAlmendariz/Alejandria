---
en: shift-share analysis
simbolos: ["E", "g", "s", "r"]
alias: [análisis shift-share, cambio y participación, crecimiento del empleo regional, efecto regional, efecto sectorial, desempeño de una región]
preguntas: ["¿La región creció por mérito propio o porque creció el país?", "¿Cómo separo el efecto del país del efecto de la región?"]
respuesta: "El cambio del empleo se parte en tres: lo que creció el país, lo que creció ese sector más que el país, y lo que la región hizo distinto."
formula: |
  $$\text{cambio}=\n{1}{E\,g}+\n{2}{E\,(s-g)}+\n{3}{E\,(r-s)}$$
  1 abajo | como creció todo el país
  2 arriba | como le fue al sector
  3 abajo | lo propio de la región
  lee | el cambio es el empleo inicial por el crecimiento del país, más lo que el sector se apartó del país, más lo que la región se apartó del sector.
figura: cambio-participacion
confunde:
  - [productividad-sectores, "**\"El empleo subió 8 % durante la gestión, así que la gestión funcionó.\"** Es falso sin mirar al resto. Si el país subió 9 %, la región se quedó atrás."]
---
## La idea
Un gobernador dice que su región ganó 800 empleos en un sector. ¿Cuánto es suyo? El método separa **tres capas:**

1. **El país.** Si todo creció 5 %, esa parte habría llegado igual.
1. **El sector.** La minería o el turismo pueden ir mejor o peor que el resto, en todas partes.
1. **La región.** Lo que queda: creció más o menos que ese mismo sector en el país.

En Nuevo México, entre 2010 y 2015, el empleo subió en 35 mil. Parecía bueno. Al ritmo del país debió subir en 96 mil. Sus sectores restaron 11 mil y **lo propio del estado, otros 50 mil.** La región iba para atrás con una cifra en azul.

**La tercera parte es un residuo.** Dice cuánto, no por qué. Ahí caben una carretera, una buena cosecha, un alcalde o el azar.

## Un ejemplo resuelto
Un sector con 10 000 empleos en la región. El país creció 5 %, el sector 2 % en todo el país, y en la región 8 %. Cifras inventadas.
:::anota
$$\n{1}{500}+\n{2}{(-300)}+\n{3}{600}=800$$
1 abajo | 5 % de 10 000
2 arriba | 2 % menos 5 %
3 abajo | 8 % menos 2 %
:::
El sector es débil en todo el país y a la región le fue bien. **600 de los 800 merecen una explicación.** Averiguarla es el trabajo que sigue.

## Problemas
### Lo propio de la región
Un sector tenía 4000 empleos. En el país ese sector creció 3 % y en la región, 10 %. ¿Cuántos empleos son lo propio de la región?
:::respuesta 280
Correcto.
:::
:::si 400
Es todo lo que creció. Falta quitar lo que creció el sector en el país.
:::
:::pista
¿Cuánto más rápido creció aquí?
:::
:::solución
$4000\cdot(0.10-0.03)=280$.
:::
### Un sector que se achica
Un sector tenía 5000 empleos. El país creció 6 % y ese sector, en todo el país, 1 %. ¿Cuántos empleos suma o resta la parte del sector?
:::respuesta -250
Correcto.
:::
:::si 250
Es resta: el sector fue peor que el país.
:::
:::si 50
Es lo que creció el sector. Falta quitar lo del país.
:::
:::pista
El sector menos el país.
:::
:::solución
$5000\cdot(0.01-0.06)=-250$.
:::
### Mérito de un programa
Lo propio de la región fue de 600 empleos en los años de un programa. ¿El programa los creó?
:::opciones
- No se sabe: ahí cae todo lo que distingue a la región :: Correcto. Hace falta comparar lugares con programa y sin él.
- Sí, ya se quitó el efecto del país :: Se quitaron dos causas. Quedan muchas.
- No, siempre es azar :: Tampoco se sabe eso.
:::
:::pista
¿Qué más pasó en la región esos años?
:::
:::solución
La primera. Sirve para describir y para hacer mejores preguntas. No es una evaluación de impacto.
:::

## Cuándo no vale
- **Años de inicio y fin raros.** Si se empieza en una crisis, todo parece crecer.
- **Regiones que mandan en el sector.** Si la región tiene casi todo el cobre del país, se compara consigo misma.
- **Datos de encuesta.** Con pocos casos por sector, las tres partes son casi puro error.

## Para el informe
:::anota
"El sector ganó 800 empleos. {1:Al ritmo del país habrían sido 500}. {2:Le fue mejor que al mismo sector en otras regiones, por 600}. La causa está por estudiarse."
1 arriba | primero, lo que habría pasado igual
2 abajo | lo propio, sin decir por qué
:::

## Dónde leerlo
- Universidad Estatal de Nuevo México, <a href="https://pubs.nmsu.edu/_circulars/CR643/index.html" target="_blank" rel="noreferrer">Shift-share analysis, circular 643</a>, en inglés. De ahí salen las cifras del estado.
