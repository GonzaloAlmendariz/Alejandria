---
en: key informants
simbolos: []
alias: [informantes clave, informante clave, entrevista a expertos, autoridades locales, key informant, dirigentes, líderes de la comunidad]
preguntas: ["¿Puedo preguntarle al alcalde en vez de hacer una encuesta?", "¿En qué temas son confiables los informantes clave?"]
respuesta: "Son personas que conocen un lugar por su cargo o experiencia. Cuentan bien lo que es público y se equivocan más en cuántos y en qué piensa la gente."
formula: |
  $$\text{error}=\sqrt{\n{1}{b^2}+\frac{\n{2}{d^2}}{k}}$$
  1 abajo | sesgo que comparten todos
  2 arriba | cuánto difieren entre ellos
  lee | el error es la raíz del sesgo compartido al cuadrado, más la dispersión al cuadrado entre el número de informantes.
figura: informantes-clave
confunde:
  - [sesgo-varianza, "**\"Si cinco dirigentes dicen lo mismo, es cierto.\"** Es falso si los cinco ven el lugar desde el mismo sitio. La otra ficha explica las dos partes del error. Aquí se ve por qué sumar informantes parecidos arregla solo una."]
---
## La idea
La directora de un colegio, el enfermero de la posta, un dirigente. En una hora te explican lo que una encuesta tardaría un mes en mostrar. **El problema es qué preguntarles.**

Una agencia de Naciones Unidas comparó, en el sur de África, lo que decían los informantes con una encuesta en las mismas zonas:

| Tema | Qué tan bien les fue |
|:--|:--|
| Fuentes de agua, colegios, geografía | Muy bien |
| Qué hace cada institución | Muy bien |
| Qué se siembra y cuándo | Muy bien |
| Cuántos hogares tienen algo | Había que comprobar |
| Qué piensa la gente | Bastante peor |

En una zona dijeron que el 41 % de los hogares tenía trabajadores eventuales. La encuesta encontró 8 %. Del ganado dijeron 30 % y era 14 %.

**¿Por qué?** Suelen tener más estudios, más dinero y más poder que sus vecinos. A veces vienen de afuera. Y una autoridad tiende a contar un lugar sin conflictos.

**Se eligen distintos entre sí.** Alguien con cargo y alguien sin él, una mujer joven, quien llegó hace poco, quien está en contra. Si los que no se parecen coinciden, vale más.

## Un ejemplo resuelto
Son datos inventados. Se pregunta qué porcentaje de hogares tiene desagüe. Los dirigentes difieren entre ellos en 12 puntos y todos exageran unos 10.
:::anota
$$\sqrt{\n{1}{10^2}+\frac{12^2}{4}}=11.7\qquad\sqrt{10^2+\frac{12^2}{\n{2}{36}}}=10.2$$
1 abajo | exageran todos: no se promedia
2 abajo | nueve veces más entrevistas
:::
**De 4 a 36 informantes el error casi no baja.** Una encuesta pequeña de 60 hogares tendría un error de unos 6 puntos, sin ese sesgo.

## Problemas
### Error con cuatro informantes
Los informantes exageran 6 puntos en promedio y difieren entre ellos en 16. Se entrevista a 4. ¿De cuántos puntos es el error típico del promedio?
:::respuesta 10
Correcto.
:::
:::si 14
Sumaste 6 y 8. Se suman los cuadrados y después se saca la raíz.
:::
:::si 8
Falta el sesgo. Es solo lo que baja con más informantes.
:::
:::pista
$36+\frac{256}{4}$.
:::
:::solución
$$\sqrt{6^2+\frac{16^2}{4}}=\sqrt{36+64}=10$$
:::
### Distancia con la encuesta
Los informantes dijeron que el 41 % de los hogares tenía trabajadores eventuales. La encuesta encontró 8 %. ¿Por cuántos puntos se pasaron?
:::respuesta 33
Correcto.
:::
:::si 5.1
Es cuántas veces más grande es su cifra.
:::
:::si 24.5
Es el promedio de los dos.
:::
:::pista
Es una resta.
:::
:::solución
$$41-8=33$$
:::
### Cinco dirigentes de acuerdo
Los cinco dirigentes de un barrio dicen que "aquí no hay violencia en las casas". ¿Qué se escribe?
:::opciones
- Que los dirigentes no la mencionan, y se busca por otro lado :: Correcto. Es un tema que no se ve desde un cargo, y que una autoridad puede preferir callar. Se pregunta en la posta, en la comisaría y con una encuesta preparada para eso.
- Que no hay violencia, porque coinciden los cinco :: Coinciden personas que ven lo mismo y callan lo mismo.
- Que mienten :: No se sabe. Pueden no saberlo.
:::
:::pista
¿Quién le cuenta eso a un dirigente?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Hace falta un porcentaje.** Se usa una encuesta, aunque sea chica, o un registro.
- **Se pregunta por la opinión de otros.** "¿Qué piensan los jóvenes?" se les pregunta a los jóvenes.
- **Quien responde gana o pierde con la respuesta.** Un alcalde que espera un proyecto dirá que la necesidad es enorme.
- **Es una sola persona.** Se busca al menos otra que no dependa de ella.

## En R
```r
error <- function(b, d, k) sqrt(b^2 + d^2 / k)
round(c(cuatro = error(10, 12, 4), treinta_y_seis = error(10, 12, 36), encuesta = 100 * sqrt(.7 * .3 / 60)), 1)     # 11.7 10.2 5.9
c(error(6, 16, 4), 41 - 8)     # 10 33
```

## Para el informe
:::anota
"Se entrevistó a {1:nueve informantes, cuatro sin ningún cargo}. {2:Con ellos se describen los servicios y el calendario del lugar}. {3:Los porcentajes vienen de la encuesta}."
1 arriba | quiénes son, y que no todos se parecen
2 abajo | para lo que son buenos
3 abajo | lo que no se les pidió
:::

## Dónde leerlo
- <a href="https://www.fao.org/4/ac983e/AC983E09.htm" target="_blank" rel="noreferrer">Informantes y encuesta comparados, FAO</a>, abierto y en inglés. En qué temas acertaron y en cuáles no.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10666509" target="_blank" rel="noreferrer">Pahwa, Cavanagh y Vanstone (2023)</a>, abierto y en inglés. A quién se puede llamar informante clave y cómo se decide cuántos.
