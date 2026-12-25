---
en: p-curve
simbolos: []
alias: [curva p, p-curve, p curve, distribución de los valores p publicados, evidencia de p-hacking, valores p justo debajo de 0.05]
preguntas: ["Todos los estudios son significativos. ¿Hay un efecto detrás?", "Muchos valores p están entre 0.04 y 0.05. ¿Es raro?"]
respuesta: "Mira solo los valores p menores que 0.05. Si hay un efecto de verdad, abundan los muy pequeños. Si no lo hay, se reparten por igual."
figura: curva-p
confunde:
  - [valor-p, "Allí se lee uno. Aquí se mira la forma que hacen muchos juntos."]
  - [plan-analisis, "Evita que se elija el análisis después de ver los datos. La curva p busca huellas de que se hizo."]
---
## La idea
Si solo se publican resultados significativos, contar cuántos lo son no dice nada. La forma en que se reparten sí.

**Sin efecto,** cualquier valor p es igual de probable. Entre los menores que 0.05, la quinta parte cae en cada tramo de 0.01.

**Con efecto,** los valores muy pequeños son los más comunes. Cuanto mayor es la potencia, más se amontonan cerca de cero.

| Parte de los significativos que cae en | Sin efecto | Con potencia de 80 % |
|:--|--:|--:|
| Menos de 0.01 | 20 % | 74 % |
| Entre 0.04 y 0.05 | 20 % | 3 % |

**Si se amontonan cerca de 0.05,** algo pasó: se probaron análisis hasta cruzar la línea. Un estudio con buena potencia casi nunca da 0.045.

**La cuenta más simple:** contar cuántos están por debajo de 0.025. Sin efecto, sería la mitad.

## Un ejemplo resuelto
Doce estudios inventados con resultados significativos. En nueve, el valor p es menor que 0.025.

¿Qué tan raro sería eso si no hubiera efecto? Es como lanzar doce monedas y sacar nueve caras o más:
:::anota
$$\frac{\n{1}{220+66+12+1}}{\n{2}{4096}}=0.073$$
1 arriba | formas de tener 9, 10, 11 y 12
2 abajo | todas las combinaciones, $2^{12}$
:::

Es una señal débil de que hay un efecto. Con doce estudios no alcanza para estar seguro. Pruebas más completas usan el valor exacto de cada p y aprovechan mejor los datos.

## Problemas
### Valores p sin efecto
Se publicaron 60 resultados significativos sobre algo que no tiene ningún efecto. ¿Cuántos se esperan con un valor p entre 0.04 y 0.05?
:::respuesta 12 0 resultados
Correcto.
:::
:::si 0.6
El 1 % es entre todos los estudios. Aquí ya se sabe que son menores que 0.05.
:::
:::pista
Hay cinco tramos iguales de 0.01.
:::
:::solución
$60/5=12$. Con un efecto y buena potencia serían dos o tres.
:::
### Mitad inferior
De seis resultados significativos, todos tienen $p<0.025$. ¿Qué probabilidad tendría eso si no hubiera efecto?
:::respuesta 0.0156 0.0005
Correcto.
:::
:::si 0.5
Esa es la de un solo estudio.
:::
:::pista
Seis monedas, seis caras.
:::
:::solución
$0.5^6=0.0156$. Es poco probable sin un efecto detrás.
:::
### Curva cargada hacia 0.05
De 15 resultados significativos de un mismo tema, 11 tienen valores p entre 0.03 y 0.05. ¿Qué lectura conviene?
:::opciones
- Los resultados publicados no son buena evidencia; hacen falta estudios con análisis fijado antes :: Correcto. La curva no acusa a nadie en particular.
- Hay evidencia fuerte, porque los 15 son significativos :: Todos lo son porque solo esos se publicaron.
- El programa no tiene efecto :: Puede tener uno pequeño. Estos estudios no sirven para saberlo.
:::
:::pista
¿Qué forma se espera si hubiera un efecto?
:::
:::solución
Sin efecto se esperarían 6 de 15 en ese tramo, y con efecto, menos. Once sugiere que se eligieron los análisis.
:::

## Cuándo no vale
- **Con pocos estudios** no se distingue una forma de otra.
- **Se usa un solo valor p por estudio:** el de la hipótesis principal, elegido con una regla escrita antes.
- **No dice si el efecto es grande ni si los estudios son buenos.** Un estudio sesgado y enorme da un valor p diminuto.
- **Mezclar temas distintos** da una curva que no describe a ninguno.

## En R
```r
pbinom(8, 12, .5, lower.tail = FALSE)              # 0.073
pot <- function(a, d = 2.8016) pnorm(d - qnorm(1 - a / 2)) + pnorm(-d - qnorm(1 - a / 2))
round(c(pot(.01), pot(.05) - pot(.04)) / pot(.05), 2)   # 0.74 y 0.03
```

## Para el informe
"De los 12 resultados significativos, 9 tienen $p<0.025$. La distribución sugiere que hay un efecto, sin ser concluyente."

## Dónde leerlo
La <a href="https://doing-meta.guide/pub-bias" target="_blank" rel="noreferrer">guía de Harrer y otros</a> explica la curva p y sus pruebas. En inglés.
