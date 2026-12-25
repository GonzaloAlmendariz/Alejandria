---
en: sampling to detect a pest or disease
simbolos: []
alias: [muestra de detección, detección de plagas, sanidad vegetal, libre de enfermedad, sensibilidad de la inspección, detection survey, freedom from disease]
preguntas: ["¿Con cuántas plantas detecto una plaga?", "¿Puedo declarar un lote libre de plaga?"]
respuesta: "Es la muestra que hace falta para encontrar al menos un caso, si la plaga alcanza cierto nivel. Cuenta también que la inspección puede no reconocerlo."
formula: |
  $$n=\frac{\log(1-\n{1}{C})}{\log(1-\n{2}{p}\,\n{3}{e})}$$
  1 arriba | confianza que se quiere
  2 abajo | nivel de plaga que se quiere detectar
  3 abajo | casos que la inspección reconoce
  lee | el tamaño es el logaritmo de lo que se acepta fallar, entre el logaritmo de que una unidad no muestre la plaga.
figura: muestra-deteccion
confunde:
  - [ningun-caso, "**\"Revisé 60 y no hallé nada: hay menos de 5 %.\"** Es falso si la inspección se equivoca. En la otra ficha se ve todo lo que hay. Aquí se agrega la parte que pasa por delante sin reconocerse."]
---
## La idea
Llega un contenedor con plantas. No se quiere saber qué porcentaje tiene plaga. **Se quiere encontrarla si está.** Es otra pregunta y pide otra muestra.

Hacen falta tres números, y ninguno lo da la estadística:

1. **Nivel de detección:** desde qué porcentaje importa. Buscar un caso en un millón pide revisarlo todo.
1. **Confianza:** qué tan seguro se quiere estar de encontrarla si alcanza ese nivel. Lo usual es 95 %.
1. **Eficacia:** de cada 100 unidades con plaga, en cuántas la reconoce quien inspecciona. **Casi nunca es 100.** Hay larvas dentro del fruto y enfermedades que aún no se notan.

**La eficacia se olvida seguido.** Si se reconoce la mitad de los casos, un 4 % de plaga se comporta como un 2 %, y la muestra se duplica.

**No encontrar nada no es "libre de plaga".** Es: "si hubiera al menos 5 %, lo habríamos visto 95 de cada 100 veces". Un 1 % puede haber pasado.

Sirve igual para una enfermedad en un hato, un medicamento falso en una farmacia o una firma falsa en un archivo.

## Un ejemplo resuelto
Son datos inventados. Se quiere detectar una plaga que esté en el 5 % de los frutos, con 95 % de confianza. Quien inspecciona reconoce 8 de cada 10.
:::anota
$$n=\frac{\log0.05}{\log(1-\n{1}{0.05\cdot0.8})}=\n{2}{73.4}$$
1 abajo | 4 % que se nota
2 abajo | se sube a 74
:::

| Reconoce | Frutos que se revisan |
|--:|--:|
| Todos | 59 |
| 8 de cada 10 | 74 |
| La mitad | 119 |

**Entrenar a quien inspecciona ahorra muestra.** Pasar de la mitad a 8 de cada 10 evita abrir 45 frutos por envío.

**Los envíos chicos piden algo menos.** En uno de 200 frutos se sale con menos de 74, porque cada uno que se abre es buena parte del total.

## Problemas
### Probabilidad de detectar
El 4 % de las plantas tiene una plaga y quien inspecciona reconoce la mitad. Se revisan 50. ¿Con qué probabilidad, en porcentaje, se detecta?
:::respuesta 63.6 0.2
Correcto. Sin plaga a la vista, todavía hay buena probabilidad de que esté.
:::
:::si 87
Supusiste que se reconocen todas.
:::
:::si 36.4
Esa es la probabilidad de no verla.
:::
:::pista
Se nota en 2 de cada 100: $1-0.98^{50}$.
:::
:::solución
$$1-0.364=63.6\,\%$$
:::
### Muestra para una enfermedad
Se quiere detectar una enfermedad que esté en el 10 % del ganado, con 95 % de confianza. La prueba reconoce 7 de cada 10 casos. ¿Cuántos animales se examinan, como mínimo?
:::respuesta 42
Correcto.
:::
:::si 29
Falta la prueba: reconoce solo 7 de cada 10.
:::
:::si 41
Con 41 se queda justo por debajo. Se redondea hacia arriba.
:::
:::pista
$\log0.05/\log0.93$.
:::
:::solución
$$\frac{\log0.05}{\log(1-0.07)}=41.3$$
Se sube a 42.
:::
### Libre de falsificados
Una inspección revisa 74 cajas de un medicamento en una cadena de farmacias y no halla ninguna falsa. La cadena pide que se declare "libre de falsificados". ¿Qué se firma?
:::opciones
- Que si hubiera 5 % o más de falsas, se habrían detectado con 95 % de confianza :: Correcto. Y se dice qué parte de las falsas reconoce la prueba usada.
- Que no hay falsificados :: Para eso habría que revisarlas todas, con una prueba que no falle.
- Que hay menos de 1 % :: Con 74 cajas no se puede asegurar un nivel tan bajo.
:::
:::pista
¿Qué nivel se decidió buscar?
:::
:::solución
La primera. Para asegurar menos de 1 % harían falta unas 373 cajas con la misma prueba.
:::

## Cuándo no vale
- **La plaga viene junta.** Si está en dos cajas de cien, sacar frutos de pocas cajas falla. Se sacan pocos de muchas.
- **Se sospecha de un lugar.** Entonces se busca ahí, y no al azar. Encontrar vale mucho, y no encontrar dice poco del resto.
- **Falsas alarmas.** Si la prueba a veces marca lo sano, un caso no basta. Se confirma con otra.
- **Estimar cuánto hay.** Para el porcentaje hace falta una muestra mayor.

## En R
```r
detectar <- function(p, e, C = 0.95) ceiling(log(1 - C) / log(1 - p * e))
c(detectar(0.05, 1), detectar(0.05, 0.8), detectar(0.05, 0.5))      # 59 74 119
c(detectar(0.10, 0.7), detectar(0.01, 0.8))                         # 42 373
round(100 * (1 - (1 - 0.04 * 0.5)^50), 1)                           # 63.6
```

## Para el informe
:::anota
"Se revisaron {1:74 frutos de 74 cajas distintas} y no se halló la plaga. {2:Una presencia de 5 % o más se habría detectado con 95 % de confianza}, {3:si la inspección reconoce 8 de cada 10 casos}."
1 arriba | repartidos entre muchas cajas
2 abajo | lo que se puede afirmar
3 abajo | el supuesto, a la vista
:::

## Dónde leerlo
- <a href="https://www.ippc.int/static/media/files/publication/en/2016/11/ISPM_31_2008_Sampling_of_consignments_EN.pdf" target="_blank" rel="noreferrer">Norma internacional 31 de sanidad vegetal, muestreo de envíos</a>, abierta. Los tres números y las tablas por tamaño de envío.
