---
en: sign test
simbolos: []
alias: [prueba de los signos, sign test, prueba del signo, contar mejoras y empeoramientos, prueba binomial para pares]
preguntas: ["¿Cómo pruebo un cambio si solo sé quién mejoró y quién empeoró?", "¿Hay una prueba que casi no pida supuestos?"]
respuesta: "Cuenta cuántos subieron y cuántos bajaron. Si nada hubiera cambiado, sería como tirar una moneda por persona. Casi no pide supuestos y desperdicia información."
formula: |
  $$\n{1}{10}\;\text{de}\;\n{2}{12}\;\Rightarrow\;p=\n{3}{0.039}$$
  1 arriba | mejoraron
  2 abajo | los que cambiaron, sin los empates
  3 arriba | qué tan raro sería con una moneda
  lee | diez de doce mejoraron; el valor p es cero punto cero tres nueve.
figura: prueba-signos
confunde:
  - [pareadas, "La t pareada usa cuánto cambió cada persona. Esta solo usa hacia dónde. Con buenos datos, la t necesita menos casos."]
  - [mcnemar, "Es la misma idea con respuestas de sí o no: cuenta los que cambiaron hacia cada lado."]
---
## La idea
Doce docentes se midieron antes y después. Para cada uno se anota un signo: + si subió y − si bajó. **Si el taller no hizo nada, subir o bajar sería tan probable como cara o sello.** La prueba pregunta qué tan raro es el conteo que salió.

No importa si los puntajes tienen forma de campana, ni si alguien subió 1 punto o 40. **Eso la hace muy resistente y también poco sensible.** Un cambio de 40 puntos y uno de 1 cuentan igual.

**Los empates se quitan** y se informa cuántos fueron.

**También sirve para una mediana.** Si la mediana de la espera fuera 30 minutos, la mitad de las personas esperaría más. Se cuentan las que pasaron de 30 y se comparan con una moneda.

| Si se sabe | Conviene |
|:--|:--|
| Cuánto cambió cada uno | [[pareadas]] |
| Quién cambió más, sin unidades confiables | rangos con signo, `wilcox.test` |
| Solo si mejoró o empeoró | la prueba de los signos |

## Un ejemplo resuelto
De los 12 docentes, 10 subieron y 2 bajaron. Son datos inventados.

Con 12 monedas hay $2^{12}=4096$ resultados posibles. Los que dan 10 o más caras:
:::anota
$$\n{1}{66}+\n{2}{12}+\n{3}{1}=79$$
1 arriba | maneras de sacar 10
2 abajo | maneras de sacar 11
3 arriba | la única de sacar 12
:::
La probabilidad es $79/4096=0.019$ hacia un lado y 0.039 hacia los dos.

**Con 9 de 12** el valor p sube a 0.15. Es tres cuartas partes de la gente mejorando, y con tan pocos casos todavía puede ser azar.

## Problemas
### Siete de siete
Los siete participantes mejoraron. ¿Cuál es el valor p hacia los dos lados?
:::respuesta 0.0156 0.0003
Correcto.
:::
:::si 0.0078
Ese es hacia un solo lado. Falta contar que todos empeoraran.
:::
:::si 0.5
Esa es la probabilidad de una sola persona.
:::
:::pista
$2/2^7$.
:::
:::solución
$2/128=0.0156$.
:::
### Mínimo de casos
Todas las personas mejoraron. ¿Cuántas hacen falta, como mínimo, para que el valor p hacia los dos lados baje de 0.05?
:::respuesta 6 0
Correcto. Con cinco sale 0.0625 y con seis, 0.031.
:::
:::si 5
Con cinco sale $2/32=0.0625$, que todavía no baja.
:::
:::pista
Busca $2/2^n$ menor que 0.05.
:::
:::solución
$2/64=0.031$. Con cinco personas ningún resultado puede salir significativo.
:::
### Un empate
De 20 personas, 11 mejoraron, 4 empeoraron y 5 quedaron igual. ¿Con cuántas se hace la prueba?
:::opciones
- 15, y se informa que hubo 5 empates :: Correcto. Los empates no dicen hacia dónde va el cambio.
- 20, con los empates como si hubieran empeorado :: Eso inclina la prueba hacia un lado.
- 20, con los empates repartidos por mitades :: Agrega información que no existe.
:::
:::pista
¿Un empate se parece más a una cara o a un sello?
:::
:::solución
Se usa 11 de 15, con un valor p de 0.12. Muchos empates son un hallazgo en sí: buena parte de la gente no cambió.
:::

## Cuándo no vale
- **Si se conoce cuánto cambió cada uno,** desperdicia información. Con datos en forma de campana necesita cerca de un 57 % más de casos que la t.
- **Para decir cuánto se mejoró** no sirve. Solo dice hacia dónde.
- **Con más de unos 100 casos** da casi lo mismo que la normal, y conviene informar el porcentaje que mejoró con su margen.
- **Si las personas se influyen entre sí,** no son monedas separadas.

## En R
```r
binom.test(10, 12)$p.value      # 0.0386
binom.test(9, 12)$p.value       # 0.146
binom.test(11, 15)$p.value      # 0.118
```

## Para el informe
"Mejoraron 10 de los 12 docentes (prueba de los signos, p = 0.04). El tamaño de la muestra no permite estimar con precisión cuánto."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Sign_test" target="_blank" rel="noreferrer">Wikipedia</a> trae un ejemplo con ocho de diez casos, que no llega a ser significativo, y la compara con la de rangos con signo. En inglés.
