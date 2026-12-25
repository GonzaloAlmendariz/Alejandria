---
en: sample size
simbolos: [n, "n₀", MOE, e]
alias: [tamaño de muestra, margen de error, número de encuestas, cantidad de casos, error máximo, precisión, margin of error, "385"]
preguntas: ["¿Cuánta gente tengo que encuestar?", "¿A cuántas personas tengo que entrevistar?", "¿Cuántas entrevistas necesito para un margen de 5 puntos?", "¿Qué margen de error pongo en la ficha técnica?"]
respuesta: "Es la muestra con la que unas dos veces el error estándar iguala el margen que aceptas. Para la mitad del margen, hace falta el cuádruple."
formula: |
  $$\n{1}{n_0}=\frac{{\n{2}{z^2\,}}{\n{3}{p(1-p)}}}{\n{4}{e^2}}$$
  1 abajo | a cuántos encuestar
  2 arriba | cuánta confianza quieres
  3 arriba | qué tan dividida está la gente
  4 abajo | el margen que aceptas
  lee | multiplica $z$ al cuadrado por $p$ y por uno menos $p$, y divide entre el margen al cuadrado.
figura: margen
calculadora: cuanta-gente
confunde:
  - [intervalo, "**\"Con el doble de entrevistas, el margen baja a la mitad.\"** Es falso. Baja 29 %. Para la mitad hace falta el cuádruple de entrevistas. El margen de error es la mitad del ancho del intervalo."]
  - [fpc, "La fórmula supone una población enorme. Si es chica, ajusta con la corrección."]
---
## La idea
Lo primero es fijar el margen $e$ que necesitas para decidir. El margen es $z$ veces el error estándar. Para una proporción $p$ en una población enorme:
:::anota
$$\n{1}{e}=\n{2}{z}{\n{3}{\sqrt{\frac{p(1-p)}{n_0}}}}$$
1 arriba | los puntos a cada lado del resultado
2 abajo | 1.96 para 95 %
3 arriba | el error estándar de un porcentaje
:::
Eleva al cuadrado y despeja $n_0$. Sale la fórmula de arriba.

Falta $p$, que es justo lo que quieres averiguar. Usa lo que sepas de estudios anteriores. Si no sabes nada, usa 0.5: es el valor que pide más gente, porque $p(1-p)$ es máximo ahí. Con $e=0.05$ y 95 % sale $384.16$, que se redondea a 385, una cifra que aparece en muchos manuales.

Para un promedio, en vez de $p(1-p)$ va la varianza que esperas:
:::anota
$$n_0=\Bigl(\frac{z\,\n{1}{S}}{\n{2}{e}}\Bigr)^{\n{3}{2}}$$
1 arriba | cuánto se diferencian los hogares, en soles
2 abajo | el margen, también en soles
3 arriba | la mitad del margen cuesta cuatro veces más
:::

## Un ejemplo resuelto
Una municipalidad quiere saber qué parte de sus 5000 comercios tiene licencia, con ±4 puntos y 95 % de confianza. Cree que son cerca del 70 %.
:::anota
$$n_0=\frac{{\n{1}{1.96^2}}\cdot\n{2}{0.7\cdot0.3}}{\n{3}{0.04^2}}=504.2$$
1 arriba | 95 % de confianza
2 arriba | con licencia y sin licencia
3 abajo | 4 puntos a cada lado
:::
Son 505 en una población enorme. Con la corrección, $504.2/(1+504.2/5000)=458.0$, o sea **459 comercios**. Falta contar a los que no van a responder:
:::anota
$$\frac{\n{1}{459}}{\n{2}{0.75}}=\n{3}{612}$$
1 arriba | los que necesitas
2 abajo | responden 3 de cada 4
3 arriba | a los que hay que ir a buscar
:::

:::repite
- Porcentaje esperado | 70 | 50 | 20 | 35
- Margen, en puntos | 4 | 5 | 3 | 4
- Población | 5000 | 2000 | 10000 | 3000
- Con población enorme :: $1.96^2$ por el porcentaje y por lo que le falta para 100, entre el margen al cuadrado | 504.2 | 384.2 | 683.0 | [546.2]
- Con corrección :: lo anterior entre 1 más lo anterior sobre la población | 458.0 | 322.3 | [639.3] | [462.1]
- Entrevistas :: se redondea hacia arriba | 459 | [323] | [640] | [463]
si Entrevistas | 458 | 322 | 639 | 462 | Redondeaste hacia abajo, y el margen queda un poco mayor del que pediste.
tol Con corrección | 0.1
:::

## Problemas
### Margen de 4 puntos
¿Cuántas personas hacen falta para un margen de 4 puntos con 95 % de confianza, si no sabes nada de la proporción y la población es enorme?
:::respuesta 601 1
Correcto: 600.25, y se redondea hacia arriba.
:::
:::si 385
Esa es para 5 puntos.
:::
:::si 151
Usaste 8 puntos, el ancho completo. El margen va a cada lado.
:::
:::pista
Usa p = 0.5 y e = 0.04.
:::
:::solución
:::anota
$$\frac{1.96^2\cdot\n{1}{0.25}}{\n{2}{0.0016}}=600.25$$
1 arriba | mitad y mitad: el caso que pide más gente
2 abajo | 0.04 por 0.04
:::
Se redondea hacia arriba: 601.
:::
### Muestra para un promedio
Quieres el gasto promedio con ±2 soles y 95 % de confianza. Un estudio previo dio una desviación estándar de 12. ¿Cuántos hogares?
:::respuesta 139 1
Correcto.
:::
:::si 36
Falta el 1.96.
:::
:::si 11.76
Falta elevar al cuadrado.
:::
:::pista
$n_0=(zS/e)^2$.
:::
:::gemelo gemelo-cuanta-gente
:::
:::solución
$(1.96\cdot12/2)^2=11.76^2=138.3$, que se redondea a 139.
:::
### Ajuste por no respuesta
Necesitas 400 entrevistas completas y esperas que responda el 80 %. ¿A cuántas personas tienes que sortear?
:::respuesta 500
Correcto: 400/0.8.
:::
:::si 480
Agregaste el 20 % de 400. Pero el 80 % de 480 es 384.
:::
:::si 320
Eso es lo que obtendrías si sortearas 400.
:::
:::pista
¿Qué número, multiplicado por 0.8, da 400?
:::
:::solución
$400/0.8=500$. Esto repone la cantidad, pero no corrige el sesgo si quienes no responden son distintos.
:::
### Tamaño de muestra y tamaño de la ciudad
Con 400 personas sorteadas entre los 100 000 habitantes de una ciudad, el margen de un porcentaje cercano a 50 % es de 4.9 puntos. ¿Cuántas personas hacen falta para el mismo margen en una ciudad de 10 millones?
:::opciones
- Casi las mismas, unas 400 :: Correcto. El margen depende de cuántas personas se entrevistan. El tamaño de la ciudad casi no cuenta cuando es mucho mayor que la muestra.
- Unas 4000 :: La raíz de 100 es 10, pero esa raíz va con el tamaño de la muestra, no con el de la ciudad.
- Unas 40 000 :: La ciudad es cien veces mayor. La muestra no tiene que crecer en la misma proporción.
:::
:::pista
¿Aparece el tamaño de la ciudad en $z\sqrt{p(1-p)/n}$?
:::
:::solución
El margen es $1.96\sqrt{0.25/400}=0.049$ en las dos ciudades. La corrección por población finita cambia la cuenta en menos de dos personas.
:::

## Cuándo no vale
- **Si sorteas manzanas o escuelas,** multiplica por el [[deff|efecto de diseño]]. Suele estar entre 1.5 y 3, y a veces más.
- **Si vas a dar resultados por grupo,** cada grupo necesita su propia muestra. Un margen de 5 puntos para el total puede ser de 12 en una región.
- **Si buscas detectar el efecto de un programa,** la pregunta es otra: [[poder|la potencia]].
- **Es el número de entrevistas terminadas.** Para tenerlas hay que sortear más casas: [[tamano-campo|viviendas a visitar]].
- **Si no se entiende cómo se dejó sola a la muestra,** el paso a paso está en [[despejar]].

## En R
```r
e <- 0.04; p <- 0.5
ceiling(qnorm(0.975)^2 * p * (1 - p) / e^2)   # 601
```

## Para el informe
:::anota
"Margen de error de {1:±4 puntos} para proporciones cercanas al 50 %, con 95 % de confianza y {2:muestra aleatoria simple} de 601 casos."
1 arriba | a cada lado de lo que encontraste
2 abajo | con otro diseño, esta cuenta no sirve
:::

## Dónde leerlo
@lohr(2.7) recorre los pasos para elegir el tamaño de una muestra.
