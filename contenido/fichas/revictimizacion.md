---
en: repeat victimization
simbolos: []
alias: [revictimización, víctimas repetidas, a quién le roban más, repetición de un delito, repeat victimization]
preguntas: ["¿El delito se reparte o le toca siempre a los mismos?", "¿Qué parte de los delitos sufren las víctimas repetidas?"]
respuesta: "Es la parte de las víctimas a la que le volvió a pasar. Suele ser poca gente con muchos de los hechos."
formula: |
  $$q=\frac{\n{1}{d}}{\n{2}{v}}$$
  1 arriba | víctimas de dos hechos o más
  2 abajo | todas las víctimas
  lee | la parte que repite son las víctimas de dos o más, entre todas las víctimas.
figura: revictimizacion
confunde:
  - [victimizacion, "**\"El 9 % sufrió dos delitos o más: casi nadie repite.\"** Es falso: ese 9 % es de toda la población. Entre las víctimas son cuatro de cada diez. En la otra ficha se cuenta quién fue víctima. Aquí, a quién le volvió a pasar."]
---
## La idea
Un distrito tiene 39 delitos por cada 100 personas. Se imagina a 39 vecinos con un robo cada uno. **La realidad es más dispareja:** hay quien no sufre ninguno y hay a quien le toca tres veces.

**En el Perú urbano, en el año que terminó en diciembre de 2025,** el 23.9 % de las personas de 15 años a más fue víctima de algún delito. El 9.3 % lo fue de dos o más. Entre las víctimas, repitió el **39 %.**

**Dos razones, y piden cosas distintas:**
- **La persona ya corría más riesgo.** Un mototaxista está todo el día en la calle.
- **El primer hecho trajo el segundo.** El ladrón ya sabe entrar a esa casa.

**Por qué importa.** Si pocas personas juntan muchos hechos, atender rápido a quien acaba de ser víctima suele proteger más que repartir volantes a todo el barrio: cambiar la chapa, revisar la ventana, avisar al vecino.

## Un ejemplo resuelto
Son datos inventados, de 100 personas:

| Veces | Personas | Hechos |
|--:|--:|--:|
| 0 | 76 | 0 |
| 1 | 15 | 15 |
| 2 | 5 | 10 |
| 3 | 3 | 9 |
| 5 | 1 | 5 |

:::anota
$$\frac{\n{1}{9}}{\n{2}{24}}=37.5\,\%\qquad\frac{\n{3}{24}}{39}=61.5\,\%$$
1 arriba | dos o más
2 abajo | víctimas
3 arriba | hechos que sufrieron las que repiten
:::
**Nueve personas de cada cien sufren seis de cada diez delitos.**

**¿Es más de lo que daría la suerte?** Con 39 hechos al azar entre 100 personas, 68 no sufrirían ninguno, y son 76. Hay algo más que suerte. La cuenta está en [[concentracion-azar|concentración por azar]].

## Problemas
### Parte que repite
De 1000 personas, 200 fueron víctimas y 70 lo fueron dos veces o más. ¿Qué porcentaje de las víctimas repitió?
:::respuesta 35
Correcto.
:::
:::si 7
Dividiste entre las 1000. Se pide entre las víctimas.
:::
:::si 65
Esas son las que sufrieron uno solo.
:::
:::pista
$70/200$.
:::
:::solución
$$\frac{70}{200}=35\,\%$$
:::
### Hechos de las que repiten
En un grupo, 60 personas sufrieron un hecho, 20 sufrieron dos y 10 sufrieron cuatro. ¿Qué porcentaje de los hechos sufrieron las que repiten?
:::respuesta 57.1 0.2
Correcto. Son un tercio de las víctimas.
:::
:::si 33.3
Esa es su parte entre las víctimas. Se piden los hechos.
:::
:::si 42.9
Esos son los hechos de las que sufrieron uno.
:::
:::pista
$(40+40)/(60+40+40)$.
:::
:::solución
$$\frac{80}{140}=57.1\,\%$$
:::
### Dónde poner el esfuerzo
Una comisaría tiene personal para visitar 50 casas por semana. El 60 % de los robos a viviendas es en casas ya robadas en los últimos meses. ¿A cuáles va?
:::opciones
- A las recién robadas, en los días siguientes :: Correcto. Ahí es más probable el próximo, y la gente está dispuesta a hacer cambios.
- A casas elegidas al azar, para ser justos :: Sirve para medir. Evitaría pocos robos.
- A las que nunca fueron robadas, para que sigan así :: Son muchas, y cada una tiene poco riesgo.
:::
:::pista
¿Dónde es más probable el siguiente?
:::
:::solución
La primera. Se comprueba sorteando a cuáles se va primero.
:::

## Cuándo no vale
- **Periodos cortos.** En un mes casi nadie repite. Quien repetiría en marzo queda fuera si se mide hasta febrero.
- **Registros de denuncias.** Quien denunció y no recibió ayuda no vuelve a denunciar. Se ve mejor con encuesta.
- **Culpar a la víctima.** Que le pase otra vez habla de su exposición y de quien lo hace.

## En R
```r
veces <- c(1, 2, 3, 5); gente <- c(15, 5, 3, 1)
r <- veces >= 2
round(100 * c(sum(gente[r]) / sum(gente), sum((veces * gente)[r]) / sum(veces * gente)), 1)   # 37.5 61.5
round(100 * 9.3 / 23.9)                                                                       # 39
round(100 * 0.99^39)                                                                          # 68
```

## Para el informe
:::anota
"Fue víctima {1:el 24 % de las personas}. {2:De ellas, cuatro de cada diez lo fueron más de una vez}. {3:Ese grupo, el 9 % de la población, concentra el 62 % de los hechos}."
1 arriba | entre todos
2 abajo | entre las víctimas
3 abajo | los hechos
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/seguridad_ciudadana_jul_dic_2025.pdf" target="_blank" rel="noreferrer">INEI, seguridad ciudadana, julio a diciembre de 2025</a>, abierto. Víctimas y víctimas de dos hechos o más.
