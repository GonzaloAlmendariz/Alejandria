---
en: Shannon index, Simpson index, effective number of species
simbolos: []
alias: [índice de shannon, índice de simpson, shannon-wiener, diversidad de especies, número efectivo, biodiversidad, equitatividad, números de hill, shannon index, effective number of species]
preguntas: ["¿Qué significa un Shannon de 2.5?", "¿Cómo resumo la variedad en un número?"]
respuesta: "Es el número de especies, todas igual de comunes, que darían la misma variedad. Si una domina, diez especies pueden valer como dos."
formula: |
  $$D=\frac1{\sum_i\n{1}{p_i}^2}$$
  1 abajo | parte que es de la especie $i$
  lee | la diversidad es uno entre la suma de las partes al cuadrado.
figura: diversidad-efectiva
confunde:
  - [concentracion-mercado, "**\"Un Shannon de 4.1 es casi igual que uno de 4.5.\"** Es falso: equivalen a 60 y a 90 especies. En la otra ficha se mide el dominio de unas empresas. Es la misma cuenta, leída al revés."]
---
## La idea
Dos bosques tienen cinco especies. En uno cada especie es la quinta parte. En el otro, una es el 80 %. **Contar especies los iguala, y al caminar por ellos nadie los confundiría.**

**Los índices clásicos miran también el reparto:**
- **Simpson:** se eleva cada parte al cuadrado y se suma. Es la probabilidad de que dos árboles al azar sean de la misma especie.
- **Shannon:** $H=-\sum_ip_i\ln p_i$. Mide cuánto cuesta adivinar la especie del siguiente árbol.

**El problema es leerlos.** "Shannon de 1.16" no dice nada. Y la escala engaña: pasar de 8 especies iguales a 16 sube el índice de 2.08 a 2.77, y la variedad se duplicó.

**La salida es pasarlos a especies.** ¿Cuántas especies igual de comunes darían ese mismo valor? Con Simpson es $1/\sum p_i^2$. Con Shannon es $e^H$. Eso sí se puede comparar, restar y contar.

**Los dos dan números distintos, y está bien.** Simpson casi no nota a las especies raras. Shannon las nota algo más. Contar especies las trata igual que a las comunes.

## Un ejemplo resuelto
Son datos inventados. Un bosque tiene cinco especies con 60, 20, 10, 5 y 5 % de los árboles:
:::anota
$$\n{1}{0.60^2}+0.20^2+0.10^2+\n{2}{0.05^2+0.05^2}=0.415$$
1 arriba | casi todo viene de la común
2 abajo | las raras casi no pesan
:::
$$D=\frac1{0.415}=2.4\text{ especies}$$

| Bosque | Especies | Con Shannon | Con Simpson |
|---|--:|--:|--:|
| 20 % cada una | 5 | 5 | 5 |
| 60, 20, 10, 5, 5 | 5 | 3.2 | 2.4 |
| 80, 5, 5, 5, 5 | 5 | 2.2 | 1.5 |

**Los tres tienen cinco especies.** El último, en la práctica, es un bosque de una y media.

## Problemas
### Tres cultivos
Un distrito siembra 50 % de papa, 30 % de maíz y 20 % de cebada. ¿A cuántos cultivos igual de comunes equivale, con Simpson?
:::respuesta 2.63 0.02
Correcto.
:::
:::si 0.38
Esa es la suma de los cuadrados. Falta uno entre esa suma.
:::
:::si 3
Ese es el número de cultivos. Uno ocupa la mitad.
:::
:::pista
$0.25+0.09+0.04$.
:::
:::solución
$$\frac1{0.38}=2.63$$
:::
### De Shannon a especies
Un informe reporta un índice de Shannon de 2, calculado con logaritmo natural. ¿A cuántas especies igual de comunes equivale?
:::respuesta 7.39 0.03
Correcto.
:::
:::si 4
Usaste base 2. Con logaritmo natural se eleva $e$.
:::
:::si 2
Ese es el índice. Se pasa a especies con $e^2$.
:::
:::pista
$e^2$.
:::
:::solución
$$2.718^2=7.39$$
:::
### Una baja chica
Después de una obra, el índice de Shannon baja de 3.0 a 2.7. La empresa informa "una reducción de 10 %". ¿Qué se responde?
:::opciones
- Pasarlo a especies: baja de 20 a 15, una cuarta parte :: Correcto. $e^{3.0}=20.1$ y $e^{2.7}=14.9$.
- Está bien, 0.3 de 3.0 es 10 % :: La cuenta es correcta sobre el índice. El índice es un logaritmo, y su porcentaje no es el de la variedad.
- No se puede comparar :: Sí se puede, si se usó el mismo logaritmo y el mismo esfuerzo.
:::
:::pista
¿Cuántas especies iguales da cada valor?
:::
:::solución
La primera. Además se revisa si antes y después se midió la misma superficie.
:::

## Cuándo no vale
- **Esfuerzos distintos.** La muestra más grande encuentra más especies raras. Primero se [[especies-comparables|igualan]].
- **Logaritmos distintos.** Shannon con base 2 da otro número. La guía peruana de flora usa base 2. Con ella se eleva 2, y el número de especies sale igual.
- **Qué especies son.** Un bosque con las mismas partes de especies invasoras tiene la misma diversidad.
- **Más no siempre es mejor.** Una zona alterada puede recibir especies de afuera y subir el índice.

## En R
```r
especies <- function(p) c(shannon = exp(-sum(p * log(p))), simpson = 1 / sum(p^2))
round(especies(c(0.6, 0.2, 0.1, 0.05, 0.05)), 1)       # 3.2 2.4
round(especies(c(0.8, 0.05, 0.05, 0.05, 0.05)), 1)     # 2.2 1.5
round(c(1 / sum(c(0.5, 0.3, 0.2)^2), exp(c(2, 3, 2.7))), 2)   # 2.63 7.39 20.09 14.88
```

## Para el informe
:::anota
"El bosque tiene {1:5 especies} y su variedad equivale a {2:3.2 especies igual de comunes (exponencial de Shannon)}. {3:El tornillo reúne el 60 % de los árboles}."
1 arriba | el conteo, aparte
2 abajo | el índice ya traducido y con su nombre
3 abajo | por qué baja de 5 a 3.2
:::

## Dónde leerlo
- <a href="http://loujost.com/Statistics%20and%20Physics/Diversity%20and%20Similarity/JostEntropy%20AndDiversity.pdf" target="_blank" rel="noreferrer">Jost, 2006, entropía y diversidad</a>, abierto, en inglés. Por qué los índices confunden y cómo pasarlos a especies.
- <a href="https://jonlefcheck.net/2012/10/23/diversity-as-effective-numbers/" target="_blank" rel="noreferrer">Jon Lefcheck, diversidad como número efectivo</a>, abierto, en inglés. La misma idea, paso a paso.
