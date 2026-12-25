---
en: choosing a statistical test
simbolos: []
alias: [elegir una prueba estadística, choosing a statistical test, árbol de decisión de pruebas, paramétrica o no paramétrica, tabla de pruebas estadísticas]
preguntas: ["¿Qué prueba estadística uso?", "¿Qué prueba corresponde a mis datos?"]
respuesta: "Se elige con tres preguntas: de qué tipo es el resultado, cuántos grupos hay y si son las mismas personas. La forma de los datos viene después."
formula: |
  $$\n{1}{\text{resultado}}+\n{2}{\text{grupos}}+\n{3}{\text{¿las mismas?}}$$
  1 arriba | número, orden o categoría
  2 abajo | dos, varios o una escala
  3 arriba | si cada persona aparece una vez
  lee | el tipo de resultado, los grupos y si son las mismas personas.
figura: que-prueba
confunde:
  - [metodos, "Esa ficha elige cómo atribuir un cambio a un programa. Aquí se elige cómo saber si una diferencia puede ser azar."]
  - [probar-normalidad, "**\"Primero se prueba si los datos son normales.\"** Esa prueba casi siempre dice lo que ya se sabía por el tamaño de la muestra."]
---
## La idea
Hay decenas de pruebas con nombre propio. Casi todas responden lo mismo: **¿esta diferencia podría salir solo por azar?** Lo que cambia es la clase de datos.

**1. El resultado.** Un número con unidades, como soles o puntos. Un orden, como nada, poco y mucho. O una categoría, como sí y no.

**2. Los grupos.** Dos, tres o más, o una variable con orden, como la edad.

**3. Las personas.** Si cada una aparece una sola vez, los grupos son independientes. Si se midió dos veces a las mismas, están pareados.

| Resultado | Dos grupos | Tres o más | Las mismas, dos veces | Las mismas, tres o más |
|:--|:--|:--|:--|:--|
| Número | [[dos-medias]] | [[varianzas-distintas]] | [[pareadas]] | [[medidas-repetidas]] |
| Orden | [[mann-whitney]] | [[kruskal]] | [[prueba-signos]] | [[friedman]] |
| Sí o no | [[dos-proporciones]] | [[ji]] | [[mcnemar]] | un modelo [[multinivel]] |

**La prueba es la mitad del trabajo.** Al lado siempre van el tamaño de la diferencia y su margen. Una prueba sola dice si algo hay, y nunca cuánto.

## Un ejemplo resuelto
Una encuesta pregunta a 600 personas su satisfacción con la municipalidad: nada, poco, bastante o mucho. Se comparan cuatro distritos. Son datos inventados.

1. **Resultado:** un orden de cuatro opciones.
2. **Grupos:** cuatro distritos, sin orden entre ellos.
3. **Personas:** cada una contestó una vez.

La tabla lleva a [[kruskal]]. **Hay otra manera igual de válida:** comparar el porcentaje que dice bastante o mucho, con [[ji]]. Es más fácil de contar en un informe y pierde un poco de detalle. Se decide antes de mirar los resultados.

Si la encuesta tuvo manzanas o pesos, ninguna de las versiones comunes vale tal cual. Se usan las del paquete `survey`: [[rao-scott]].

## Problemas
### Antes y después de una charla
A 90 personas se les pregunta si usarían un servicio, antes y después de una charla. ¿Qué prueba corresponde?
:::opciones
- McNemar :: Correcto. La respuesta es sí o no y son las mismas personas.
- Chi cuadrado de una tabla de 2 por 2 :: Supone 180 personas distintas. Aquí hay 90, dos veces cada una.
- Prueba t pareada :: Sirve para un número con unidades. Aquí la respuesta es sí o no.
:::
:::pista
¿Cuántas personas hay?
:::
:::solución
Categoría de dos opciones, dos mediciones y las mismas personas: [[mcnemar]].
:::
### Gasto en tres regiones
Se compara el gasto mensual en tres regiones, con 60, 200 y 340 hogares. En una región el gasto varía el doble que en las otras. ¿Qué conviene?
:::opciones
- El análisis de varianza de Welch :: Correcto. Compara promedios sin suponer que todos varían igual.
- El análisis de varianza común :: Con tamaños y varianzas distintas da demasiadas falsas alarmas, o demasiado pocas.
- Kruskal-Wallis, porque no pide supuestos :: También se altera con variaciones distintas, y deja de hablar del promedio.
:::
:::pista
El resultado es un número y los grupos varían distinto.
:::
:::solución
Se usa `oneway.test` en R. La ficha es [[varianzas-distintas]].
:::
### Tres grupos de edad
Apoyan una obra 30 de 100 jóvenes, 39 de 100 adultos y 45 de 100 mayores. Se quiere saber si el apoyo sube con la edad. ¿Qué se pierde con el chi cuadrado común?
:::opciones
- No usa que los grupos tienen un orden :: Correcto. Daría el mismo número si se cambiara el orden de los grupos.
- No sirve con tres grupos :: Sirve con cualquier cantidad.
- Necesita que el apoyo sea un número :: Trabaja con conteos de categorías.
:::
:::pista
Cambia de lugar a los jóvenes y a los mayores. ¿Cambia el chi cuadrado?
:::
:::solución
Para una subida ordenada está la prueba de tendencia: [[tendencia-proporcion]].
:::

## Cuándo no vale
- **Si hay que controlar por otras variables,** se va directo a una regresión. Casi todas estas pruebas son casos suyos: [[pruebas-modelo]].
- **Si se eligió la prueba después de ver cuál salía significativa,** el valor p ya no significa nada.
- **Si las personas están agrupadas** en aulas o manzanas, ninguna de la tabla cuenta bien la información.
- **Si solo se quiere describir,** no hace falta ninguna.

## En R
```r
# número:     t.test, oneway.test, t.test(paired = TRUE), aov con Error(persona)
# orden:      wilcox.test, kruskal.test, binom.test sobre los signos, friedman.test
# sí o no:    prop.test, chisq.test, mcnemar.test
# encuesta:   survey::svyttest, svychisq, svyranktest
```

## Para el informe
"Las diferencias entre distritos se evaluaron con la prueba de Kruskal-Wallis, porque la respuesta tiene orden y no unidades."

## Dónde leerlo
Lindeløv muestra en una sola página que <a href="https://lindeloev.github.io/tests-as-linear" target="_blank" rel="noreferrer">las pruebas comunes son modelos lineales</a>. En inglés.
