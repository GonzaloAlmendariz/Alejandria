---
en: food-specific attack rate
simbolos: []
alias: [tasa de ataque, attack rate, intoxicación, comida sospechosa, brote por alimentos, alimento culpable, tabla de alimentos]
preguntas: ["Varias personas enfermaron después de un almuerzo. ¿Qué plato fue?", "Casi todos los enfermos comieron ensalada. ¿Fue la ensalada?"]
respuesta: "Para cada plato se compara qué parte enfermó entre quienes lo comieron y entre quienes no. El sospechoso separa bien a los dos grupos y explica casi todos los casos."
confunde:
  - [mantel-haenszel, "Sirve cuando dos platos se comieron juntos y hay que separar lo que aporta cada uno."]
  - [casos-controles, "Aquí se conoce a todos los que comieron. Si solo se conoce a los enfermos, no hay tasas de ataque y se buscan controles."]
---
## La idea
La **tasa de ataque** es la parte de un grupo que enfermó durante un brote. Se calcula dos veces por cada plato: entre quienes lo comieron y entre quienes no.

Mirar solo a los enfermos engaña. Si casi todos en la fiesta comieron arroz, casi todos los enfermos comieron arroz, aunque el arroz estuviera bien.

**El plato sospechoso cumple tres cosas:**
1. La tasa es alta entre quienes lo comieron.
1. La tasa es baja entre quienes no lo comieron.
1. La mayoría de los enfermos lo comió.

**Un caso real.** En un banquete de empresa en Virginia, en 2003, se entrevistó a 116 personas y 57 habían enfermado. Entre quienes comieron carne de res enfermó el 65 %. Entre quienes no, el 11 %. De los 57 enfermos, 53 la habían comido.

En ese mismo banquete, la tasa entre quienes comieron raviolis fue 55 %, que suena alta. Pero entre quienes no los comieron fue 37 %. Los raviolis no separan a los enfermos de los sanos.

## Un ejemplo resuelto
Datos inventados: cien trabajadores almorzaron juntos y 45 enfermaron.

| Plato | Lo comió | No lo comió | Razón |
|:--|--:|--:|--:|
| Pollo | 42 de 70: 60 % | 3 de 30: 10 % | 6.0 |
| Ensalada | 37 de 70: 53 % | 8 de 30: 27 % | 2.0 |

La ensalada también parece peligrosa. Pero muchos comieron las dos cosas, así que se separan:

| | Con ensalada | Sin ensalada |
|:--|--:|--:|
| Con pollo | 36 de 60: 60 % | 6 de 10: 60 % |
| Sin pollo | 1 de 10: 10 % | 2 de 20: 10 % |

**Entre quienes comieron pollo, la ensalada no cambia nada.** Tampoco entre quienes no lo comieron. Su razón de 2 venía de la compañía.

:::anota
$$\frac{\n{1}{42/70}}{\n{2}{3/30}}=\frac{0.60}{0.10}=6$$
1 arriba | comieron pollo
2 abajo | no comieron pollo
:::

El 10 % que enfermó sin haber comido pollo tampoco es raro. Alguien probó del plato de otro, usó el mismo cucharón o tenía otra cosa.

## Problemas
### Razón de las dos tasas
En una reunión, 48 personas comieron papa con mayonesa y 30 enfermaron. Otras 40 no la comieron y 5 enfermaron. ¿Cuántas veces es una tasa la otra?
:::respuesta 5 0.02 veces
Correcto.
:::
:::si 6
Eso divide los enfermos sin mirar cuántas personas hay en cada grupo.
:::
:::si 50
Eso es la resta de las tasas, en puntos.
:::
:::pista
Primero la tasa de cada grupo.
:::
:::solución
$30/48=0.625$ y $5/40=0.125$. La razón es 5.
:::
### Parte de los enfermos que se explica
En un campamento, 60 niños tomaron el refresco y 36 de ellos enfermaron. En total hubo 45 enfermos. ¿Qué porcentaje de los enfermos tomó el refresco?
:::respuesta 80 0 %
Correcto.
:::
:::si 60
Esa es la tasa de ataque entre quienes lo tomaron.
:::
:::pista
La base son los enfermos.
:::
:::solución
$36/45=80$ %. Los otros 9 piden una explicación: otro alimento, contagio o una respuesta equivocada.
:::
### Plato que se investiga primero
Enfermaron 37 de 80 invitados. ¿Qué plato se investiga primero?
:::opciones
- Pescado: 58 % entre quienes lo comieron, 9 % entre quienes no, y lo comieron 34 de los 37 :: Correcto. Separa bien y explica casi todos los casos.
- Postre: 61 % entre quienes lo comieron y 55 % entre quienes no :: Las dos tasas son altas. Comer postre no distingue a los enfermos.
- Salsa: 80 % entre quienes la comieron y 43 % entre quienes no, y la comieron 4 de los 37 :: La tasa es la más alta, pero 33 personas enfermaron sin probarla.
:::
:::pista
Hay que mirar las dos tasas y cuántos enfermos quedan sin explicar.
:::
:::solución
El pescado cumple las tres condiciones. Una muestra de laboratorio del plato, si quedó, confirma la sospecha.
:::

## Cuándo no vale
- **Si no se sabe quiénes estuvieron,** no hay base para una tasa. Se comparan enfermos con sanos parecidos: [[casos-controles]].
- **Si todos comieron el plato,** no hay con quién comparar. Ayuda preguntar cuánto comió cada uno.
- **La memoria se contagia.** Cuando ya se rumorea que fue el pollo, los enfermos lo recuerdan más: [[error-exposicion]].
- **Con diez platos, alguno separa por azar.** Una razón algo mayor que 1 en uno de ellos no prueba nada.

## En R
```r
comio <- c(42, 37); de1 <- c(70, 70); no <- c(3, 8); de0 <- c(30, 30)
round((comio / de1) / (no / de0), 2)          # 6 y 1.98
fisher.test(matrix(c(42, 28, 3, 27), 2))$p.value     # menos de 0.001
```

## Para el informe
"Enfermó el 60 % de quienes comieron pollo y el 10 % de quienes no lo comieron (42 de 70 y 3 de 30). De los 45 enfermos, 42 lo habían comido."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson6/section2.html" target="_blank" rel="noreferrer">lección 6 del curso de epidemiología de los CDC</a> recorre los pasos de una investigación y trae la tabla completa del banquete. En inglés.
