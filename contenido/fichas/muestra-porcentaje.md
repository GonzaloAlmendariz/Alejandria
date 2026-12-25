---
en: fixed-percentage sampling
simbolos: []
alias: [muestra del diez por ciento, revisar el 10 %, porcentaje fijo de la muestra, muestra proporcional al lote, fixed percentage sampling]
preguntas: ["¿Basta con revisar el 10 %?", "¿Una población más grande pide una muestra más grande?"]
respuesta: "Es la regla de revisar siempre el mismo porcentaje. Protege muy poco en los lotes chicos y gasta de más en los grandes, porque protege la cantidad revisada."
formula: |
  $$P=1-\n{1}{(1-p)}^{\n{2}{n}}$$
  1 abajo | que una unidad esté bien
  2 arriba | cantidad revisada, no porcentaje
  lee | la probabilidad de encontrar al menos un defecto depende de cuántas unidades se revisan, y no de qué parte del lote son.
figura: muestra-porcentaje
confunde:
  - [cuanta-gente, "**\"Mi muestra es buena porque es el 10 % de la población.\"** Es falso. Con 10 % de un distrito de 200 familias son 20 entrevistas y el margen pasa de 20 puntos. En la otra ficha está de qué depende el margen."]
---
## La idea
"Revisa el 10 %" suena justo. Se pide en contratos, auditorías y tesis. **El problema: el mismo 10 % protege muy distinto según el tamaño del lote.**

Para probar una sopa basta una cucharada, sea de una olla chica o de una grande, si está bien movida. **Importa la cucharada y no qué parte de la olla es.**

En lotes grandes, la fórmula no tiene el tamaño del lote. Cuando el lote es chico, el tamaño ayuda un poco: revisar 20 de 50 da algo más que revisar 20 de 5000.

**La norma internacional de sanidad vegetal da el ejemplo.** Si se revisa siempre el 2 % de cada envío, y el 10 % viene con plaga:

| Unidades en el envío | Se revisan | Se detecta |
|--:|--:|--:|
| 10 | 1 | 10 % |
| 1000 | 20 | 88 % |

**Quién sale ganando.** Quien entrega en lotes chicos casi no es revisado. Un proveedor que lo sabe parte su entrega.

## Un ejemplo resuelto
Son datos inventados. Una entidad revisa el 10 % de los expedientes de cada oficina. En todas, el 2 % tiene un error grave.

| Oficina | Expedientes | Se revisan | Se halla al menos uno |
|:--|--:|--:|--:|
| Chica | 50 | 5 | 10 % |
| Mediana | 200 | 20 | 33 % |
| Grande | 1000 | 100 | 87 % |

:::anota
$$1-0.98^{\n{1}{5}}=9.6\,\%\qquad1-0.98^{\n{2}{100}}=86.7\,\%$$
1 arriba | la oficina chica
2 arriba | la grande
:::
**La oficina chica casi siempre sale limpia, y la grande casi siempre con errores.** Tienen la misma calidad. Un cuadro con "oficinas observadas" castiga a las grandes.

**Qué se hace.** Se fija qué error se quiere detectar y con qué seguridad, y se calcula la cantidad. Para las oficinas chicas se revisa todo, o se juntan varias.

## Problemas
### Cinco por ciento de un lote chico
De un lote de 100 unidades se revisa el 5 %. El 4 % del lote está mal. ¿Con qué probabilidad, en porcentaje, se halla al menos una? Usa la fórmula de lotes grandes.
:::respuesta 18.5 0.2
Correcto.
:::
:::si 20
Sumaste 4 % cinco veces. Las probabilidades de hallar no se suman así.
:::
:::si 81.5
Esa es la de no hallar ninguna.
:::
:::pista
Se revisan 5: $1-0.96^5$.
:::
:::solución
$$1-0.815=18.5\,\%$$
:::
### Cantidad en vez de porcentaje
Un lote tiene 2000 unidades. Se quiere un 95 % de probabilidad de hallar al menos una mala si el 5 % lo está. ¿Cuántas se revisan, como mínimo?
:::respuesta 59
Correcto. Es el 3 % del lote, y sirve igual para uno de 20 000.
:::
:::si 200
Ese es el 10 %. Alcanza de sobra y cuesta más del triple.
:::
:::si 20
Con 20 se espera una mala, y en 36 de cada 100 casos no sale ninguna.
:::
:::pista
$0.95^n\le0.05$.
:::
:::solución
$$\frac{\log0.05}{\log0.95}=58.4$$
Se redondea a 59.
:::
### Muestra de una encuesta
Un distrito tiene 300 familias y otro, 30 000. Un contrato pide entrevistar al 10 % en cada uno y comparar los resultados. ¿Qué se propone?
:::opciones
- Un número parecido en los dos, con la corrección en el chico :: Correcto. Con 30 familias no se puede comparar nada, y con 3000 se gasta de más.
- Aceptar el 10 %, porque es lo mismo para los dos :: Es la misma parte y no la misma precisión.
- El 20 % en los dos :: El chico tendría 60 entrevistas y el grande, 6000.
:::
:::pista
¿Cuántas entrevistas salen en cada distrito?
:::
:::solución
La primera. Para un margen de 7 puntos hacen falta unas 119 familias en el chico y 195 en el grande.
:::

## Cuándo no vale
- **El lote chico.** Si se revisa buena parte, la fórmula se queda corta y se usa la [[fpc|corrección por población finita]].
- **Repartir dentro de un estudio.** Dar a cada región el mismo porcentaje es el reparto proporcional. Sirve para el total del país y no para comparar regiones.
- **El contrato ya lo dice.** Se cumple, y se informa qué se puede detectar en cada lote.

## En R
```r
halla <- function(p, n) 1 - (1 - p)^n
round(100 * halla(0.02, c(50, 200, 1000) * 0.10), 1)       # 9.6 33.2 86.7
round(100 * halla(0.04, 5), 1)                             # 18.5
ceiling(log(0.05) / log(0.95))                             # 59
n0 <- 1.96^2 * 0.25 / 0.07^2
ceiling(n0 / (1 + n0 / c(300, 30000)))                     # 119 195
```

## Para el informe
:::anota
"Se revisaron {1:60 expedientes por oficina, sin importar su tamaño}. {2:Con esa cantidad se detecta, 95 de cada 100 veces, una oficina con 5 % de errores}. {3:En las que tienen menos de 60 se revisó todo}."
1 arriba | cantidad y no porcentaje
2 abajo | lo que asegura
3 abajo | el caso de las chicas
:::

## Dónde leerlo
- <a href="https://www.ippc.int/static/media/files/publication/en/2016/11/ISPM_31_2008_Sampling_of_consignments_EN.pdf" target="_blank" rel="noreferrer">Norma internacional 31 de sanidad vegetal</a>, abierta. Compara el porcentaje fijo con la cantidad calculada.
- @lohr(2.7) trata el tamaño de una muestra y por qué casi no depende del de la población.
