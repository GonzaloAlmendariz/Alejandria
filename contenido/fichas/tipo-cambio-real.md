---
en: real exchange rate
simbolos: []
alias: [tipo de cambio real, real exchange rate, TCR, competitividad cambiaria, moneda sobrevaluada, exportar más barato]
preguntas: ["El dólar subió 10 %. ¿Los exportadores ganan 10 % más?", "¿Está cara o barata la moneda?"]
respuesta: "Corrige el tipo de cambio por los precios de los dos países. Si el dólar sube 10 % y aquí los precios también, no se ganó competitividad."
confunde:
  - [paridad-compra, "Allí se comparan niveles de vida en un momento. Aquí se sigue en el tiempo qué país se abarata."]
  - [deflactar, "Allí basta la inflación de un país. Aquí se necesitan las dos."]
---
## La idea
Un exportador vende en dólares y paga sueldos en soles. Le conviene que el dólar suba. Pero si aquí suben también sus costos, parte de la ventaja se pierde. Y si en el otro país suben los precios, puede vender más caro.

**El tipo de cambio real junta las tres cosas:**
:::anota
$$\frac{\n{1}{e}\cdot\n{2}{P^*}}{\n{3}{P}}$$
1 arriba | soles por dólar
2 arriba | precios de allá
3 abajo | precios de aquí
:::

**Si sube, lo de aquí se abarata** para los de afuera. Si baja, se encarece.

Cuando cambian las tres cosas, el cambio real es
:::anota
$$\frac{(1+\n{1}{\text{subida del dólar}})(1+\text{inflación de allá})}{1+\n{2}{\text{inflación de aquí}}}-1$$
1 arriba | ayuda al exportador
2 abajo | lo perjudica
:::

**Un truco para revisar:** con porcentajes chicos es casi la subida del dólar, más la inflación de allá, menos la de aquí.

## Un ejemplo resuelto
En un año el dólar pasa de 3.50 a 3.85, 10 % más. Los precios suben 4 % aquí y 2 % allá. Las cifras son inventadas.
:::anota
$$\frac{1.10\cdot\n{1}{1.02}}{\n{2}{1.04}}=1.079$$
1 arriba | inflación de allá
2 abajo | inflación de aquí
:::

**De 10 puntos quedan 7.9.** Lo de aquí se abarató eso para los compradores de afuera. Quien importa máquinas las paga 12.2 % más caras en soles: 10 del dólar y 2 de los precios de allá.

## Problemas
### Cambio real
El dólar sube 6 %, los precios de aquí 2 % y los de allá 5 %. ¿Cuánto cambió el tipo de cambio real?
:::respuesta 9.1 0.15 %
Correcto.
:::
:::si 6
Ese es solo el cambio del dólar.
:::
:::si 3
Las inflaciones están al revés: la de allá ayuda y la de aquí resta.
:::
:::pista
$1.06\cdot1.05/1.02$.
:::
:::solución
$1.091$. Con el truco: $6+5-2=9$.
:::
### Precio de un mismo producto
Una hamburguesa cuesta 5.50 dólares allá y 16.50 soles aquí. El dólar está a 3.75. ¿Cuánto vale el tipo de cambio real para ese producto?
:::respuesta 1.25 0.005
Correcto.
:::
:::si 0.8
Está invertido. Se pone arriba lo que cuesta allá, pasado a soles.
:::
:::pista
Allá cuesta $5.50\cdot3.75=20.63$ soles.
:::
:::solución
$20.63/16.50=1.25$. Allá sale 25 % más cara. Con un solo producto no se concluye mucho: el alquiler y los sueldos también cuentan.
:::
### Subida del dólar con inflación
En un país el dólar subió 40 % y los precios internos, 45 %. Un gremio dice que ahora exportar es mucho más rentable. ¿Es así?
:::opciones
- No, porque los costos subieron más que el dólar :: Correcto. En términos reales, exportar se volvió algo menos rentable.
- Sí, porque reciben 40 % más por cada dólar :: Y pagan 45 % más por todo lo que compran aquí.
- Depende solo de cuánto exportan :: La cantidad no cambia la ganancia por unidad.
:::
:::pista
Compara lo que sube el ingreso con lo que suben los costos.
:::
:::solución
$1.40/1.45=0.97$, sin contar la inflación de allá. Perdió 3 %.
:::

## Cuándo no vale
- **Un país comercia con muchos.** Para eso se promedian los tipos de cambio reales con cada uno, según cuánto se comercia.
- **Que haya subido no dice si está en el nivel correcto.** Depende del año con que se compare.
- **Para una empresa cuentan sus costos,** no la inflación promedio.

## En R
```r
real <- function(dolar, aqui, alla) round(100 * ((1 + dolar) * (1 + alla) / (1 + aqui) - 1), 1)
real(.10, .04, .02); real(.06, .02, .05); real(.40, .45, 0)     # 7.9, 9.1 y -3.4
```

## Para el informe
"El dólar subió 10 % en el año. Descontados los precios de los dos países, la mejora para quien exporta fue de 7.9 %."

## Dónde leerlo
El FMI lo explica con una hamburguesa en <a href="https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Real-Exchange-Rates" target="_blank" rel="noreferrer">una página corta</a>. En inglés.
