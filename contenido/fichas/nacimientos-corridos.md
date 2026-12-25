---
en: displacement of births, birth transfer
simbolos: []
alias: [nacimientos desplazados, fechas corridas, niños de cinco años de más, saltarse un módulo, displacement of births, birth transfer]
preguntas: ["¿Por qué hay tantos niños justo por encima del límite de edad?", "¿Cómo sé si evitaron un módulo largo?"]
respuesta: "Se anota a un niño mayor de lo que es, y así se salta un módulo largo. Deja un hueco justo antes del límite de edad."
formula: |
  $$C=\frac{\n{1}{f}-\n{2}{d}}{\n{3}{f+d}}$$
  1 arriba | nacidos justo fuera del límite
  2 arriba | nacidos justo dentro
  3 abajo | los de los dos años
  lee | la parte corrida son los de fuera menos los de dentro, dividido entre los dos juntos.
figura: nacimientos-corridos
confunde:
  - [inventadas, "**\"Falta gente de cuatro años: inventaron entrevistas.\"** Es falso: la entrevista se hizo y el niño existe, con la fecha cambiada. En la otra ficha no hubo entrevista. Aquí se ahorraron media hora de preguntas."]
---
## La idea
Muchas encuestas de salud tienen un módulo largo para los niños pequeños: vacunas, lactancia, peso, talla. Se aplica a los nacidos **desde cierta fecha.** Al que nació un mes antes no se le pregunta nada.

**Si la madre duda** entre diciembre y enero, quien encuesta decide. Y "diciembre" ahorra veinte minutos. Pasa más cuando no hay una tarjeta a la vista que cuando alguien quiere hacer trampa.

**Se nota en el gráfico:** una torre en el último año que no entra y un hueco en el primero que sí.

**Cuánto pasa.** Un informe revisó las encuestas DHS de 2000 a 2015 en muchos países. En promedio, el 7.5 % de los nacimientos del primer año estaba corrido. En la de Níger de 2012, el 28.3 %.

**Qué daña:**
- **La fecundidad reciente** sale más baja, porque hay nacimientos que se fueron al pasado.
- **La mortalidad infantil** también, si se corren más los niños que murieron, por los que cuesta más preguntar.
- **Lo que dice el módulo** se queda sin algunos niños.

**Pasa en cualquier corte.** Mujeres de 49 anotadas con 50, para no hacerles el cuestionario de mujeres. En ese informe era el corte más afectado.

## Un ejemplo resuelto
Son datos inventados. El módulo se aplica a los nacidos desde enero de 2021:

| Año | Nacidos |
|---|--:|
| 2019 | 205 |
| 2020, fuera | 260 |
| 2021, dentro | 150 |
| 2022 | 200 |

Los años vecinos tienen unos 200. Entre los dos del borde hay 410, que serían 205 y 205:

:::anota
$$\frac{\n{1}{260-150}}{\n{2}{410}}=26.8\,\%$$
1 arriba | la diferencia
2 abajo | los dos años juntos
:::
**Faltan 55 niños en 2021, más de uno de cada cuatro.** Se vuelve a algunos hogares con la tarjeta de nacimiento, y se mira **quién encuestó:** si 40 de los 55 son de tres personas, ya se sabe con quién hablar.

## Problemas
### Parte corrida
Justo fuera del límite hay 180 niños y justo dentro, 120. ¿Qué porcentaje de los que debían entrar se corrió?
:::respuesta 20
Correcto. Son 30 de los 150 esperados.
:::
:::si 33.3
Dividiste la diferencia entre 180. Se compara con lo esperado.
:::
:::si 50
Dividiste entre 120.
:::
:::pista
$(180-120)/(180+120)$.
:::
:::solución
$$\frac{60}{300}=20\,\%$$
:::
### Niños que faltan
Entre los dos años del borde hay 500 niños, y dentro del módulo quedaron 215. Si deberían ser iguales, ¿cuántos faltan?
:::respuesta 35
Correcto.
:::
:::si 70
Esa es la diferencia entre los dos años. Faltan la mitad.
:::
:::si 285
Esos son los que están fuera.
:::
:::pista
$500/2-215$.
:::
:::solución
$$250-215=35$$
:::
### Prevención en campo
El próximo año se repite la encuesta. ¿Qué reduce más los nacimientos corridos?
:::opciones
- Pedir la tarjeta o el DNI del niño, y mostrar cada semana los nacidos por año y por encuestador :: Correcto. Quita la duda, y quien lo hace sabe que se mira.
- Decirles que está prohibido :: Ya lo saben. Muchas veces es una duda resuelta por el lado corto.
- Corregir las fechas en la oficina :: No se sabe cuáles niños son.
:::
:::pista
¿Cuándo se decide la fecha?
:::
:::solución
La primera. También ayuda que nadie en campo sepa en qué fecha exacta empieza el módulo.
:::

## Cuándo no vale
- **Años que de verdad fueron distintos.** Una pandemia o un año de crisis cambia los nacimientos. Se compara con el registro civil.
- **Muestras chicas.** Con 30 niños por año, 20 y 40 pueden salir por azar.
- **Culpar a una persona por un número.** Un encuestador con diez niños no prueba nada. Se revisan sus entrevistas.

## En R
```r
corridos <- function(fuera, dentro) (fuera - dentro) / (fuera + dentro)
round(100 * c(corridos(260, 150), corridos(180, 120)), 1)       # 26.8 20.0
binom.test(150, 410)$p.value < 0.001                            # TRUE
```

## Para el informe
:::anota
"En el primer año del módulo hay {1:27 % menos niños de lo esperado}, {2:que aparecen en el año anterior}. {3:La fecundidad de los últimos tres años puede estar subestimada}."
1 arriba | cuánto
2 abajo | la prueba de que se corrieron
3 abajo | qué cifras toca
:::

## Dónde leerlo
- <a href="https://dhsprogram.com/pubs/pdf/MR19/MR19.pdf" target="_blank" rel="noreferrer">Programa DHS, calidad de las edades y fechas, 2000 a 2015</a>, abierto, en inglés. Cómo se mide en los cortes de cinco, quince y cincuenta años.
