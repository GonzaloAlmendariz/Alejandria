---
en: certainty units, self-representing units
simbolos: []
alias: [unidades que entran seguro, selección con certeza, autorrepresentadas, unidades de inclusión forzosa, unidades autorrepresentadas, certainty units, self-representing]
preguntas: ["¿Qué hago si una unidad sale con probabilidad mayor que uno?", "¿Por qué la ciudad más grande entra siempre en la muestra?"]
respuesta: "Son unidades tan grandes que en un sorteo por tamaño les toca salir siempre. Se incluyen sin sortear, y el sorteo se rehace con las demás."
formula: |
  $$\pi_i=\frac{\n{1}{n}\,\n{2}{x_i}}{\n{3}{X}}\ge1$$
  1 arriba | cuántas unidades se eligen
  2 arriba | tamaño de la unidad
  3 abajo | tamaño de todas
  lee | si a una unidad le toca salir una vez o más, entra sin sorteo.
figura: unidades-seguras
confunde:
  - [inclusion, "**\"Si la probabilidad da 1.5, se escribe 1 y listo.\"** Es falso: las demás quedarían sumando menos de lo debido. La otra ficha define la probabilidad de salir. Aquí se dice qué hacer cuando la cuenta pasa de 1."]
---
## La idea
Vas a elegir 3 hospitales según sus camas. Uno tiene la mitad de las camas de la región. Le tocaría salir 1.5 veces. Una probabilidad no puede pasar de 1.

**Entra seguro, y se saca de la cuenta.**
1. Calcula $n\,x_i/X$ para todos.
1. Los que dan 1 o más entran sin sorteo.
1. Quítalos. Quedan menos lugares y menos camas: vuelve a calcular.
1. Repite, porque al rehacer la cuenta otro puede pasar de 1.

**Su peso es 1.** Un hospital que entra seguro solo se representa a sí mismo. No aporta error por haber salido, porque siempre sale.

**Sí aporta error por dentro.** Si no se encuesta a todos sus pacientes, hay una muestra ahí. En el cálculo se lo trata como un estrato aparte, y las unidades que se sortean adentro ocupan el lugar de los conglomerados.

En la encuesta de salud y nutrición de Estados Unidos, por ejemplo, los condados más grandes entran sin sorteo, y los demás se reparten en estratos.

## Un ejemplo resuelto
Son datos inventados. Siete hospitales tienen 500, 120, 100, 90, 80, 60 y 50 camas: 1000 en total. Se eligen 3.
:::anota
$$\frac{3\cdot\n{1}{500}}{1000}=1.5\qquad\frac{\n{2}{2}\cdot120}{\n{3}{500}}=0.48$$
1 arriba | entra seguro
2 arriba | quedan dos lugares
3 abajo | y 500 camas
:::
Los otros seis quedan con 0.48, 0.40, 0.36, 0.32, 0.24 y 0.20. **Suman 2, los lugares que quedan.** Ninguno pasa de 1, y se sortea.

## Problemas
### Probabilidad después de separar
Seis hospitales, sin contar el grande que ya entró, suman 500 camas. Quedan 2 lugares. ¿Qué probabilidad tiene el de 90?
:::respuesta 0.36
Correcto.
:::
:::si 0.18
Falta multiplicar por los 2 lugares.
:::
:::si 0.27
Usaste los 3 lugares y las 1000 camas de antes. Hay que rehacer la cuenta.
:::
:::pista
$2\cdot90/500$.
:::
:::solución
$$\frac{2\cdot90}{500}=0.36$$
:::
### Total de pacientes
El hospital que entró seguro atendió a 900 pacientes. Salieron otros dos: uno con probabilidad 0.4 atendió a 200, y otro con 0.2, a 110. ¿Cuántos pacientes se estiman en total?
:::respuesta 1950
Correcto. Son 900, 500 y 550.
:::
:::si 1210
Falta dividir a los dos sorteados entre su probabilidad.
:::
:::si 1650
Dividiste el grande entre 1.5. Su peso es 1.
:::
:::pista
El grande cuenta una vez.
:::
:::solución
$$900+\frac{200}{0.4}+\frac{110}{0.2}=1950$$
:::
### Segunda vuelta
Cinco empresas venden 400, 300, 100, 100 y 100. Se eligen 3 según sus ventas. ¿Cuáles entran seguro?
:::opciones
- La de 400 y la de 300 :: Correcto. La primera da 1.2. Al sacarla, la segunda da $2\cdot300/600=1$.
- Solo la de 400 :: En la primera vuelta sí. Falta rehacer la cuenta con las otras cuatro.
- Ninguna, se sortean todas :: A la de 400 le tocaría salir 1.2 veces.
:::
:::pista
Saca la de 400 y vuelve a calcular.
:::
:::solución
La primera. Queda un lugar para las tres de 100, con probabilidad $\tfrac13$ cada una.
:::

## Cuándo no vale
- **Se sortea con igual probabilidad.** Ahí ninguna pasa de 1. Si hay unidades enormes, conviene un [[estratos|estrato]] para ellas.
- **Se agregan a mano unidades importantes.** Meter a una empresa porque el cliente la conoce es otra cosa. Se puede, si se decide antes del sorteo y su peso es 1.
- **La base no la distingue.** Si el programa la trata como una más del sorteo, calcula un error que no existe y pierde el de adentro.
- **La unidad segura no contesta.** Nadie la reemplaza. Se dice, y el resultado describe a las demás.

## En R
```r
seguras <- function(x, n) {
  s <- rep(FALSE, length(x)); p <- numeric(length(x))
  repeat { p[!s] <- (n - sum(s)) * x[!s] / sum(x[!s]); p[s] <- 1
    if (!any(p[!s] >= 1)) return(p); s <- s | p >= 1 } }
seguras(c(500, 120, 100, 90, 80, 60, 50), 3)      # 1.00 0.48 0.40 0.36 0.32 0.24 0.20
round(seguras(c(400, 300, 100, 100, 100), 3), 2)  # 1.00 1.00 0.33 0.33 0.33
```

## Para el informe
:::anota
"{1:El hospital regional entró en la muestra sin sorteo}, por reunir la mitad de las camas. {2:Los otros dos se eligieron con probabilidad proporcional a sus camas}. {3:El hospital regional forma un estrato propio en el cálculo del error}."
1 arriba | la unidad segura y el motivo
2 abajo | las demás
3 abajo | cómo entra en el cálculo
:::

## Dónde leerlo
- @lohr(6.4), sobre probabilidades desiguales sin reposición.
- <a href="https://wwwn.cdc.gov/nchs/nhanes/tutorials/sampledesign.aspx" target="_blank" rel="noreferrer">Diseño de la encuesta NHANES</a>, abierto y en inglés. Los condados que entran con probabilidad 1.
- <a href="https://support.sas.com/documentation/cdl/en/statug/68162/HTML/default/statug_surveyselect_syntax01.htm" target="_blank" rel="noreferrer">Manual de SAS para elegir muestras</a>, en inglés. El procedimiento por vueltas, en la opción CERTSIZE.
