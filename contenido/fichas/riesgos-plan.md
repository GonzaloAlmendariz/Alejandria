---
en: producer's risk, consumer's risk
simbolos: []
alias: [riesgo del productor, riesgo del consumidor, riesgo del proveedor, nivel de calidad aceptable, AQL, LTPD, producer's risk, consumer's risk]
preguntas: ["¿Qué exigencia le pongo a un proveedor?", "¿Tolerar cero defectos es más seguro?"]
respuesta: "Son dos errores: rechazar un lote bueno y aceptar uno malo. Se acuerda qué calidad es buena y cuál mala, y se busca fallar poco en ambos."
formula: |
  $$\n{1}{1-P_a(p_1)}\qquad\n{2}{P_a(p_2)}$$
  1 abajo | rechazar un lote bueno
  2 abajo | aceptar un lote malo
  lee | el riesgo de quien vende es que se rechace un lote bueno, y el de quien compra, que se acepte uno malo.
figura: riesgos-plan
confunde:
  - [poder, "**\"Con cero defectos tolerados quedo protegido.\"** Es falso si la muestra es chica: un lote malo pasa seguido, y uno bueno se rechaza. En la otra ficha están los mismos dos errores con otros nombres."]
---
## La idea
Dos personas miran el mismo plan con miedos distintos. **Quien vende** teme que le rechacen un lote bueno por mala suerte. **Quien compra** teme quedarse con uno malo.

Se acuerdan dos valores:
- **Calidad aceptable:** por ejemplo, 1 % de defectos. Esos lotes deben pasar casi siempre.
- **Calidad inaceptable:** por ejemplo, 10 %. Esos no deben pasar casi nunca.

Entre los dos queda una zona donde puede ocurrir cualquier cosa.

**Lo habitual.** La guía de muestreo de alimentos del Codex usa 5 % de riesgo para quien vende y 10 % para quien compra. Si está en juego la salud, puede fijar solo el segundo.

**El cero engaña.** "Ningún defecto en la muestra" suena estricto. Con una muestra chica no lo es. Con una grande rechaza casi todo, también lo bueno. La misma guía lo reserva para peligros graves, como una bacteria, y advierte que pasar la prueba no demuestra que no haya ninguno.

**La única manera de bajar los dos riesgos a la vez es revisar más.**

## Un ejemplo resuelto
Son datos inventados. Un lote con 1 % de defectos es bueno y uno con 10 %, malo. Se comparan cuatro planes:

| Revisa | Tolera | Rechaza el bueno | Acepta el malo |
|--:|--:|--:|--:|
| 10 | 0 | 9.6 % | 34.9 % |
| 30 | 0 | 26.0 % | 4.2 % |
| 30 | 1 | 3.6 % | 18.4 % |
| 80 | 2 | 4.7 % | 1.1 % |

:::anota
$$\n{1}{1-0.99^{10}}=9.6\,\%\qquad\n{2}{0.90^{10}}=34.9\,\%$$
1 abajo | rechazar el bueno
2 abajo | aceptar el malo
:::
**El primer plan parece estricto y falla en los dos.** El último revisa 80 unidades y cuida a ambos.

## Problemas
### Riesgo de quien vende
Se revisan 10 unidades y no se tolera ninguna mala. Un lote bueno tiene 2 % de malas. ¿Con qué probabilidad, en porcentaje, se rechaza?
:::respuesta 18.3 0.2
Correcto. Casi uno de cada cinco lotes buenos.
:::
:::si 81.7
Esa es la de aceptarlo.
:::
:::si 20
Sumaste 2 % diez veces. Se calcula con la probabilidad de no hallar ninguna.
:::
:::pista
$1-0.98^{10}$.
:::
:::solución
$$1-0.817=18.3\,\%$$
:::
### Riesgo de quien compra
Se revisan 13 unidades y no se tolera ninguna mala. Un lote malo tiene 15 % de malas. ¿Con qué probabilidad, en porcentaje, se acepta?
:::respuesta 12.1 0.2
Correcto.
:::
:::si 87.9
Esa es la de rechazarlo, que es lo que se quiere.
:::
:::si 85
Esa es la de que una unidad esté bien. Son trece.
:::
:::pista
$0.85^{13}$.
:::
:::solución
$$0.85^{13}=12.1\,\%$$
:::
### Un proveedor que reclama
Un colegio compra loncheras y rechaza un lote si halla una mala entre 50. El proveedor, que tiene 1 % de defectos, reclama que le rechazan 4 de cada 10 lotes. ¿Tiene razón?
:::opciones
- Sí: con 1 % de defectos, el 39.5 % de sus lotes se rechaza :: Correcto. Se puede tolerar uno y revisar más, para cuidar a los dos.
- No, porque si hay una mala el lote es malo :: Con 1 % en el lote, encontrar una entre 50 es común.
- No, porque 50 es una muestra grande :: Justo por eso. Con cero tolerancia, mientras más se revisa más se rechaza.
:::
:::pista
$1-0.99^{50}$.
:::
:::solución
La primera. $1-0.99^{50}=39.5\,\%$.
:::

## Cuándo no vale
- **Defectos muy distintos.** Una costura floja y un broche que se traga un niño no van en la misma cuenta. Cada tipo tiene su límite.
- **Copiar un plan de tabla sin ver su curva.** Las tablas suelen cuidar más a quien vende.
- **Medir con error.** Si la prueba falla, los dos riesgos cambian.
- **Muchos lotes del mismo proveedor.** Conviene llevar su historia, y revisar más o menos según ella.

## En R
```r
riesgos <- function(n, c, bueno, malo) round(100 * c(vende = 1 - pbinom(c, n, bueno), compra = pbinom(c, n, malo)), 1)
rbind(riesgos(10, 0, 0.01, 0.10), riesgos(30, 0, 0.01, 0.10),
      riesgos(30, 1, 0.01, 0.10), riesgos(80, 2, 0.01, 0.10))
c(riesgos(10, 0, 0.02, 0.10)[1], riesgos(13, 0, 0.01, 0.15)[2], riesgos(50, 0, 0.01, 0.10)[1])      # 18.3 12.1 39.5
```

## Para el informe
:::anota
"El plan se acordó con el proveedor: {1:un lote con 1 % de defectos se acepta 95 de cada 100 veces} y {2:uno con 10 %, una de cada 100}. {3:Se revisan 80 unidades y se toleran dos}."
1 arriba | lo que cuida a quien vende
2 abajo | lo que cuida a quien compra
3 abajo | el plan que sale de ahí
:::

## Dónde leerlo
- <a href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST, tipos de planes</a>, abierto. Los dos riesgos y sus nombres.
- <a href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https://workspace.fao.org/sites/codex/Standards/CXG+50-2004/CXG_050e.pdf" target="_blank" rel="noreferrer">Codex, directrices generales sobre muestreo</a>, abierto. Los riesgos usuales y los planes de cero defectos.
