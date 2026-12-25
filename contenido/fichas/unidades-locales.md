---
en: non-standard units, conversion factors
simbolos: []
alias: [unidades locales, unidades no estándar, topo, atado, puñado, lata, costal, factor de conversión, non-standard units]
preguntas: ["¿Cómo paso atados y costales a kilos?", "¿Obligo a la gente a contestar en kilos?"]
respuesta: "Son las medidas que usa la gente: atado, costal, lata, topo. Se pregunta en ellas y se pasan a kilos con un factor pesado en cada zona."
formula: |
  $$K=\n{1}{u}\cdot\n{2}{f}$$
  1 abajo | cuántas unidades dijo
  2 arriba | kilos de esa unidad en esa zona
  lee | los kilos son las unidades por lo que pesa cada una en esa zona.
figura: unidades-locales
confunde:
  - [consumo-hogar, "**\"Que contesten en kilos y se acaba el problema.\"** Es falso: el problema se muda a la cabeza de quien contesta, que no tiene balanza. En la otra ficha se suma lo que se comió. Aquí se convierte cada cosa antes de sumarla."]
---
## La idea
"¿Cuánta papa cosechó?" "Dieciocho costales." "¿Y cuántos kilos son?" "Como cien cada uno, creo." Ese "creo" vale 200 kilos.

**La guía del Banco Mundial recomienda dejar que contesten en su medida.** Pasar a kilos es una cuenta abstracta que casi nadie hace en su vida. Quien compra y vende en atados sabe muy bien cuántos atados fueron.

**Entonces hay que saber cuánto pesa un atado.** Antes de la encuesta se va a los mercados:

1. Se hace la lista de medidas de cada producto y zona.
1. En cada mercado se compran o se pesan varias, de varios vendedores.
1. Se guarda el **promedio por producto, medida, tamaño y zona.**

**Un atado de espinaca y uno de cebolla pesan distinto.** Y el mismo atado cambia entre la sierra y la costa, y entre la cosecha y la escasez.

**En la entrevista** se muestra una foto con tamaños numerados, junto a algo conocido, y se anota el número. "Costal grande" no es igual para todos.

**Para la tierra pasa lo mismo:** el topo cambia de una provincia a otra, y en algunos sitios depende de la calidad del suelo.

## Un ejemplo resuelto
Son datos inventados. Se pesaron cinco atados de alfalfa en cada zona:

| Zona | Pesos | Promedio |
|---|---|--:|
| Alta | 6, 7, 8, 7, 7 | 7 |
| Baja | 11, 13, 12, 12, 12 | 12 |

Una familia de la zona alta vendió 40 atados, y una de la baja, 25:

:::anota
$$\n{1}{40\cdot7}=280\qquad\n{2}{25\cdot12}=300$$
1 abajo | zona alta
2 arriba | zona baja
:::
**Venden casi lo mismo.** Con un solo factor de 9.5 para todos saldrían 380 y 237.5: la de arriba parecería vender 60 % más.

**El error no se promedia.** Si se usa un factor equivocado, toda la zona sale mal, y no hay muestra grande que lo arregle.

## Problemas
### Costales a kilos
Una familia cosechó 18 costales. En su zona cada uno pesa 85 kilos. ¿Cuántos kilos cosechó?
:::respuesta 1530
Correcto.
:::
:::si 1800
Usaste 100 kilos, lo que "se dice" que pesa.
:::
:::si 103
Sumaste.
:::
:::pista
$18\cdot85$.
:::
:::solución
$$18\cdot85=1530$$
:::
### Error del factor
Un atado pesa de verdad 8 kilos y en la base se puso 10. ¿Qué porcentaje de más tiene toda la zona?
:::respuesta 25
Correcto.
:::
:::si 20
Dividiste entre 10. Se compara con lo verdadero.
:::
:::si 2
Esos son los kilos de más por atado.
:::
:::pista
$10/8-1$.
:::
:::solución
$$\frac{10}{8}-1=25\,\%$$
:::
### Medida que no está en la lista
En campo aparece "el medio bulto" y no hay factor. ¿Qué hace quien encuesta?
:::opciones
- La anota tal cual, y pide verla y pesarla si está a la mano :: Correcto. Después se completa la tabla con lo que se pesó.
- Pide que lo diga en kilos :: Se pierde el único dato que la persona sabía bien.
- Pone la medida más parecida :: Un parecido inventado no se puede corregir después.
:::
:::pista
¿Qué dato no se puede recuperar en la oficina?
:::
:::solución
La primera. Por eso los equipos llevan una balanza de mano.
:::

## Cuándo no vale
- **Productos con peso en la bolsa.** El arroz de 5 kilos ya está en kilos.
- **Un solo mercado para toda la región.** El factor sirve para donde se pesó.
- **Factores de hace diez años.** Un costal puede haberse achicado al subir los precios.

## En R
```r
pesos <- data.frame(zona = rep(c("alta", "baja"), each = 5), kg = c(6, 7, 8, 7, 7, 11, 13, 12, 12, 12))
f <- tapply(pesos$kg, pesos$zona, mean); f                     # 7 12
c(40, 25) * f                                                  # 280 300
c(40, 25) * mean(pesos$kg)                                     # 380.0 237.5
```

## Para el informe
:::anota
"Las cantidades se preguntaron {1:en la medida que usó cada familia}. {2:Se pasaron a kilos con 214 factores, pesados en 12 mercados}. {3:Hubo 31 respuestas sin factor, que se excluyeron}."
1 arriba | cómo se preguntó
2 abajo | de dónde salen los kilos
3 abajo | lo que faltó
:::

## Dónde leerlo
- <a href="https://blogs.worldbank.org/en/opendata/using-non-standard-units-data-collection-latest-lsms-guidebook-series" target="_blank" rel="noreferrer">Banco Mundial, guía de unidades no estándar</a>, abierto, en inglés. Resumen y enlace a la guía completa.
