---
en: group testing, pooled testing
simbolos: [g, k]
alias: [pruebas en grupo, pruebas agrupadas, muestras mezcladas, pooled testing, group testing, prueba de dorfman]
preguntas: ["¿Puedo mezclar muestras para gastar menos pruebas?", "¿Cómo calculo el porcentaje de personas si probé grupos?"]
respuesta: "Se mezclan las muestras de varias personas y se hace una sola prueba. Si sale negativa, todas están bien. Con la parte de grupos positivos se calcula la de personas."
formula: |
  $$\hat p=1-(1-\n{1}{g})^{\n{2}{1/k}}$$
  1 abajo | parte de los grupos que salió positiva
  2 arriba | personas por grupo
  lee | uno menos la raíz del tamaño del grupo de la parte de grupos negativos.
figura: pruebas-grupo
confunde:
  - [prevalencia-tamizaje, "**\"Si el 20 % de los grupos salió positivo, el 20 % de la gente lo tiene.\"** Es falso: basta una persona para que salga positivo un grupo de diez. En la otra ficha se corrige una prueba que se equivoca. Aquí se corrige haber mezclado."]
---
## La idea
Hay que buscar plomo en el agua de 1000 casas y la prueba es cara. Casi todas están bien. **Se junta un poco del agua de 10 casas y se prueba la mezcla.** Son 100 pruebas en vez de 1000.

**Sirve para dos cosas distintas:**

| Quieres saber | Qué haces |
|:--|:--|
| Cuántas casas tienen plomo | Con los grupos basta |
| Cuáles son | Se prueban una por una las de los grupos positivos |

**Conviene cuando es raro.** Si lo tiene la mitad, casi todos los grupos salen positivos y no se aprende nada.

**Se usó mucho en la pandemia.** Un estudio con simulaciones calculó que, si una de cada mil personas está infectada, con 500 muestras en grupos de 25 bastan 20 pruebas para estimar casi igual de bien. Con una de cada diez infectada, recomienda grupos de 15 como mucho.

**El límite lo pone el laboratorio.** Al mezclar, lo que se busca se diluye. El tamaño del grupo se consulta con quien hace la prueba.

## Un ejemplo resuelto
Son datos inventados. De 100 grupos de 10 casas, 18 salen positivos. Negativos, el 82 %. Un grupo es negativo solo si sus diez casas lo son:
:::anota
$$(1-p)^{10}=0.82\;\Rightarrow\;p=1-\n{1}{0.82^{1/10}}=0.02$$
1 abajo | la parte de casas sin plomo
:::
**Cerca del 2 % de las casas tiene plomo.** Dividir 18 % entre 10 da 1.8, un poco menos: olvida que en un grupo puede haber dos.

**Para saber cuáles son,** se prueban las 180 casas de los 18 grupos. En total, $100+180=280$ pruebas en vez de 1000.

## Problemas
### De grupos a personas
Se prueban parejas: dos personas por grupo. Sale positivo el 19 % de los grupos. ¿Qué porcentaje de las personas lo tiene?
:::respuesta 10 %
Correcto.
:::
:::si 9.5
Dividiste entre dos. Falta contar los grupos donde lo tienen las dos.
:::
:::si 19
Es la parte de los grupos.
:::
:::pista
Los negativos son el 81 %, y $0.9\cdot0.9=0.81$.
:::
:::solución
$$1-\sqrt{0.81}=0.10$$
:::
### Total de pruebas
Hay 100 personas en 10 grupos de 10. Salen positivos 3 grupos, y se prueba a cada persona de esos grupos. ¿Cuántas pruebas se usaron en total?
:::respuesta 40
Correcto.
:::
:::si 30
Son las de la segunda parte. Faltan las diez de los grupos.
:::
:::si 13
Contaste una prueba por grupo positivo. En cada uno hay diez personas.
:::
:::pista
10 al inicio, y después 3 grupos de 10.
:::
:::solución
$$10+3\cdot10=40$$
:::
### Algo muy común
Se cree que el 40 % de una población tiene cierta condición. ¿Convienen grupos de 10?
:::opciones
- No, casi todos los grupos saldrían positivos :: Correcto. Un grupo saldría negativo 6 de cada mil veces. Habría que probar a casi todos otra vez.
- Sí, se ahorra el 90 % :: Se ahorra al inicio y se paga después.
- Sí, pero con grupos de 20 :: Todavía peor.
:::
:::pista
¿Con qué probabilidad están bien las diez?
:::
:::solución
La primera. $0.6^{10}=0.006$.
:::

## Cuándo no vale
- **La prueba falla más con la mezcla.** Un positivo débil se pierde entre nueve negativos, y la cuenta sale baja.
- **La gente del grupo se parece.** Diez de una misma familia se contagian juntos. La fórmula supone que cada quien va por su cuenta.
- **Todos los grupos salen positivos.** No se puede calcular nada. Se achican los grupos.
- **Hay que avisar rápido.** La segunda ronda toma tiempo, y quien espera puede contagiar.

## En R
```r
personas <- function(g, k) 1 - (1 - g)^(1 / k)
round(100 * c(personas(.18, 10), personas(.19, 2)), 2)     # 1.96 10.00
c(100 + 18 * 10, 10 + 3 * 10, round(.6^10, 3))             # 280 40 0.006
```

## Para el informe
:::anota
"Se probaron {1:100 mezclas de 10 casas cada una}. {2:Salieron positivas 18}. {3:Se estima que el 2 % de las casas tiene plomo en el agua}, si la mezcla no debilita la prueba."
1 arriba | el tamaño del grupo
2 abajo | lo que se vio
3 abajo | en casas, con su supuesto
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7376319" target="_blank" rel="noreferrer">Brynildsrud (2020)</a>, abierto y en inglés. Cuánto se ahorra según qué tan común es, y la fórmula cuando la prueba se equivoca.
