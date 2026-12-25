---
en: dominance rule, p-percent rule
simbolos: []
alias: [regla de dominancia, regla del p por ciento, p% rule, secreto estadístico de empresas, total dominado, confidencialidad de empresas]
preguntas: ["¿Puedo publicar las ventas de un sector con cinco empresas?", "¿Por qué un total puede revelar a una empresa?"]
respuesta: "Si una empresa hace casi todo el total, publicarlo es publicar sus ventas. La segunda empresa puede calcularlas mejor que nadie, restando las suyas."
figura: total-dominado
confunde:
  - [celda-pequena, "Allí importa cuántos casos hay. Aquí, cuánto pesa el mayor, aunque haya muchos."]
  - [concentracion-mercado, "Mide si unas pocas empresas dominan un mercado. Aquí la pregunta es si el total las delata."]
---
## La idea
Un sector tiene 40 empresas. Contar casos dice que no hay problema. Pero si una hace el 90 % de las ventas, **el total es casi su cifra.**

Quien mejor puede calcularla es la segunda empresa, porque conoce sus propias ventas y las resta:
:::anota
$$\frac{\n{1}{\text{total}-\text{segunda}-\text{primera}}}{\n{2}{\text{primera}}}$$
1 arriba | lo que venden todas las demás
2 abajo | lo que se quiere proteger
:::
Ese cociente es el error que cometería. Si es menor que un límite, como 10 o 20 %, el total no se publica. Es la **regla del p por ciento.**

La **regla de dominancia** es más simple: no se publica si una o dos empresas pasan de cierta parte del total, como 75 %.

**Los límites exactos no se cuentan.** Quien los conoce puede acotar mejor la cifra oculta.

## Un ejemplo resuelto
Ventas de dos sectores inventados, en millones:

| | Primera | Segunda | Las demás | Total | Error de la segunda |
|:--|--:|--:|--:|--:|--:|
| Muebles | 60 | 25 | 15 | 100 | 25 % |
| **Cemento** | 70 | 25 | 5 | 100 | **7 %** |

En cemento, la segunda empresa calcula $100-25=75$ y la verdad es 70:
:::anota
$$\frac{\n{1}{5}}{\n{2}{70}}=7\,\%$$
1 arriba | ventas de las demás
2 abajo | ventas de la primera
:::
Con un límite de 20 %, muebles se publica y cemento no. **La cantidad de empresas no entra en la cuenta:** ese 5 puede ser de dos o de doscientas.

## Problemas
### Estimación de la competencia
Cuatro empresas venden 80, 12, 5 y 3 millones. Se publica el total. La segunda resta sus ventas para estimar las de la primera. ¿Qué error comete, en porcentaje de las ventas de la primera?
:::respuesta 10 0.01 %
Correcto.
:::
:::si 20
Usaste el total menos la primera. La segunda ya conoce sus propias ventas.
:::
:::si 8
Dividiste entre el total. Se compara con lo que se quiere proteger.
:::
:::pista
La segunda estima $100-12$.
:::
:::solución
Estima 88 y la verdad es 80. El error es $8/80=10\,\%$.
:::
### Parte de las dos mayores
Con ventas de 80, 12, 5 y 3 millones, ¿qué porcentaje del total hacen las dos mayores?
:::respuesta 92 0.01 %
Correcto. Con un límite de 75 % para dos empresas, no se publica.
:::
:::si 80
Es solo la primera.
:::
:::pista
Suma las dos.
:::
:::solución
$92/100$.
:::
### Sector con dos empresas
Un sector tiene solo dos empresas de tamaño parecido. ¿Se puede publicar el total?
:::opciones
- No, cada una obtiene la cifra exacta de la otra :: Correcto. Le basta con restar la suya.
- Sí, porque ninguna domina :: Son parecidas, pero no hay una tercera que esconda la diferencia.
- Sí, si las dos son grandes :: El tamaño no cambia la resta.
:::
:::pista
¿Qué hace una de las dos con el total?
:::
:::solución
Por eso el mínimo son tres empresas, y muchas oficinas piden más. Lo usual es juntar el sector con uno parecido.
:::

## Cuándo no vale
- **La cifra ya es pública,** como la de una empresa que cotiza en bolsa. O la empresa dio su permiso por escrito.
- **Son hogares y no empresas.** Ahí rara vez uno pesa tanto. Se usan las reglas de personas.
- **Hay pesos de muestreo.** Una empresa sorteada representa a otras, y quien mira no sabe a cuáles.

## En R
```r
riesgo <- function(v) { v <- sort(v, decreasing = TRUE); 100 * (sum(v) - v[1] - v[2]) / v[1] }
round(riesgo(c(60, 25, 10, 5)))                # 25 %: se publica
round(riesgo(c(70, 25, 3, 2)))                 # 7 %: no se publica
```

## Para el informe
"Los sectores donde una empresa podría ser identificada por su peso en el total se presentan junto con el sector más cercano. La regla aplicada está a disposición de la entidad que encargó el estudio."

## Dónde leerlo
La <a href="https://www.abs.gov.au/about/data-services/data-confidentiality-guide/treating-aggregate-data" target="_blank" rel="noreferrer">guía de confidencialidad de la oficina de estadística de Australia</a> compara estas reglas con ejemplos de ventas de empresas. En inglés.
