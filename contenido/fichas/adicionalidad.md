---
en: additionality, deadweight, displacement
simbolos: ["B", "N", "a", "f", "x"]
alias: [adicionalidad, efecto adicional, peso muerto, desplazamiento, habría ocurrido igual, créditos de carbono, additionality, deadweight, displacement, leakage, carbon offsets]
preguntas: ["¿Cuántos de esos empleos se crearon por el programa?", "¿Cómo paso de resultados brutos a resultados netos?"]
respuesta: "De lo que un programa reporta se quita lo que habría ocurrido igual, lo que fue a otros y lo que desplazó. Queda lo que de verdad agregó."
formula: |
  $$N=B\,(1-\n{1}{a})(1-\n{2}{f})(1-\n{3}{x})$$
  1 arriba | habría ocurrido igual
  2 abajo | fue para otra gente
  3 arriba | se lo quitó a alguien
  lee | lo agregado es lo reportado, por la parte que no habría ocurrido igual, por la que llegó a quien debía, por la que no desplazó a nadie.
figura: adicionalidad
apuesta:
  p: "Dieciocho proyectos vendieron créditos por bosque que no se taló. Un estudio los comparó con bosques parecidos. De cada 100 créditos, ¿cuántos correspondían a árboles que de verdad se salvaron?"
  o: ["Cerca de 6", "Cerca de 50", "Cerca de 90"]
  x: "En la mayoría de los proyectos, el bosque se habría conservado casi igual sin ellos. Lo que se vendió fue la comparación con un pronóstico exagerado."
confunde:
  - [contrafactual, "Esa define qué habría pasado sin el programa. Esta usa esa respuesta, y otras dos, para corregir una cifra que ya se reportó."]
  - [sroi, "**\"El programa atendió a 1000 personas, así que creó 1000 empleos.\"** Es falso si muchas los habrían conseguido solas. La otra ficha pone en soles lo que queda después de este descuento."]
---
## Notación
Un programa paga parte del sueldo a las empresas que contratan jóvenes. Al cerrar el año reporta 1000 contratos. La pregunta es cuántos existen gracias al programa.

- $B$ | **Lo bruto:** lo que el programa reporta. |
- $a$ | **La parte que habría ocurrido igual,** sin programa. |
- $f$ | **La parte que fue a otra gente:** a quien no estaba en el grupo que se quería ayudar. |
- $x$ | **La parte que desplazó a alguien:** un contrato nuevo que reemplaza a otro trabajador. |
- $N$ | **Lo neto:** lo que el programa agregó. |
- $C$ | **El costo** del programa. |

## Definición y supuestos
Un resultado es **adicional** si no habría existido sin el programa. Para llegar a él se descuenta en orden:

1. Cada parte se mide **sobre lo que quedó** del descuento anterior, no sobre el total.
1. Las tres partes están entre 0 y 1, y juntas no pasan de 1.
1. La parte $a$ sale de una comparación, no de lo que dice el beneficiario.

Hay un cuarto ajuste, que va en sentido contrario: el dinero que se gasta en la zona crea otros empleos. Se deja aparte porque suele ser el más inflado.

## Teorema
### a. Lo neto
:::anota
$$N=\n{1}{B}\,\n{2}{(1-a)(1-f)(1-x)}$$
1 abajo | lo reportado
2 arriba | la parte que sobrevive a los tres descuentos
:::
### b. El costo de cada resultado agregado
$$\frac CN=\frac{C/B}{(1-a)(1-f)(1-x)}$$
### c. Sumar los descuentos exagera
$$(1-a)(1-f)(1-x)\ge1-(a+f+x)$$
### d. De dónde sale la primera parte
Si con el programa logra el resultado una parte $T$ de la gente, y sin él una parte $K$:
:::anota
$$a=\frac{\n{1}{K}}{\n{2}{T}}$$
1 arriba | los que lo logran solos
2 abajo | los que lo logran con programa
:::

## Demostración
**El plan.** Se quita una parte a la vez y se mira cuánto queda. Lo demás sale de esa cuenta.

### 1. Un descuento tras otro
De $B$ resultados, una parte $a$ habría ocurrido igual. Quedan $B(1-a)$. De esos, una parte $f$ fue a otra gente: quedan $B(1-a)(1-f)$. De esos, una parte $x$ desplazó a alguien. **Queda probado (a).**
:::cuenta Los 1000 contratos
Con $a=0.40$ quedan 600. Con $f=0.10$, 540. Con $x=0.25$, **405**.
:::
### 2. El costo
Se divide $C$ entre $N$ y se reemplaza $N$ por (a). **Queda probado (b).**
:::cuenta Con 2 millones de soles
Por contrato reportado, 2000 soles. Por contrato agregado, $2\,000\,000/405=4938$.
:::
### 3. Por qué no se suman
Con dos descuentos, al multiplicar aparece un término de más:
:::anota
$$(1-a)(1-f)=1-a-f+\n{1}{a f}$$
1 arriba | lo que la suma descontaría dos veces
:::
Ese término no es negativo, así que el producto es al menos $1-a-f$. Al multiplicar por $1-x$ se quita $x(1-a)(1-f)$, que es a lo más $x$. Queda al menos $1-a-f-x$. **Queda probado (c).**
:::cuenta La diferencia
Sumando, $1-0.75=0.25$ y saldrían 250 contratos. Multiplicando son 405.
:::
### 4. La parte que habría ocurrido igual
De cada 100 personas con programa, $100T$ logran el resultado. Sin programa lo habrían logrado $100K$ de esas mismas 100. La parte de los logros que no se debe al programa es $K/T$. **Queda probado (d).**
:::cuenta Con un grupo de comparación
Con el programa consiguió contrato el 50 % de los jóvenes. En un grupo parecido, el 20 %. $a=20/50=0.40$.
:::

## Un ejemplo resuelto
El mismo programa, con cifras inventadas y paso a paso:

| Descuento | De dónde sale | Parte | Quedan |
|:--|:--|--:|--:|
| Contratos reportados | Planillas | | 1000 |
| Habrían ocurrido igual | Grupo de comparación | 0.40 | 600 |
| No eran jóvenes de bajos ingresos | Registro de beneficiarios | 0.10 | 540 |
| Reemplazaron a otro trabajador | Planillas de la empresa, antes y después | 0.25 | **405** |

Cada contrato agregado costó 4938 soles, dos veces y media lo que decía el informe. Puede seguir siendo un buen programa. Lo que cambia es con qué se compara.

**Un caso real: bosques y carbono.** Un proyecto protege un bosque y vende créditos por los árboles que no se talaron. Para contarlos hay que decir cuántos se habrían talado. Un estudio de 2023 lo comprobó con bosques parecidos, en 18 proyectos. De 89 millones de créditos previstos, 5.5 millones correspondían a una reducción real: **el 6 %**. El resto venía de pronósticos que anunciaban más tala de la que hubo en los bosques parecidos.

## Problemas
### Empleos netos
Un fondo reporta 500 empleos. La mitad habría existido igual. De los que quedan, 20 % fue a gente de otra región. No hubo desplazamiento. ¿Cuántos empleos agregó en la región?
:::respuesta 200
Correcto.
:::
:::si 150
Sumaste los descuentos y quitaste 70 %. El 20 % se aplica a los 250 que quedaban.
:::
:::si 250
Falta quitar los que fueron a otra región.
:::
:::pista
Primero 500 por 0.5.
:::
:::solución
$500\cdot0.5\cdot0.8=200$.
:::
### Costo de una certificación
Un subsidio de 300 000 soles pagó 600 certificaciones. El 75 % de las empresas se iba a certificar de todos modos. ¿Cuántos soles costó cada certificación agregada?
:::respuesta 2000
Correcto: cuatro veces lo que parece.
:::
:::si 500
Es el costo de cada certificación pagada. Muchas no se deben al subsidio.
:::
:::si 666.67
Dividiste entre las 450 que habrían ocurrido igual. Se divide entre las otras.
:::
:::pista
¿Cuántas certificaciones agregó? El 25 % de 600.
:::
:::solución
$600\cdot0.25=150$ y $300\,000/150=2000$.
:::
### Medir la primera parte
En un programa de crédito, el 60 % de los negocios sigue abierto a los dos años. En un grupo parecido sin crédito, el 45 %. De los negocios abiertos con crédito, ¿qué parte lo estaría igual?
:::respuesta 0.75
Correcto. Uno de cada cuatro negocios abiertos se debe al crédito.
:::
:::si 0.15
Es la diferencia entre los grupos: el efecto por cada negocio atendido. La pregunta es sobre los que siguen abiertos.
:::
:::si 0.25
Es la parte que sí se debe al crédito.
:::
:::pista
$K/T$.
:::
:::solución
$45/60=0.75$.
:::
### Preguntar a los beneficiarios
Un informe calcula $a$ preguntando a las empresas: "¿Habría contratado sin el subsidio?". El 90 % dice que no. ¿Qué haces con ese dato?
:::opciones
- Lo usas como el mejor de los casos y buscas una comparación con empresas parecidas :: Correcto. Quien recibe el subsidio tiene motivos para decir que lo necesitaba, y tampoco sabe con certeza qué habría hecho.
- Lo usas tal cual, porque la empresa es quien mejor lo sabe :: La empresa quiere que el subsidio siga.
- Lo descartas por completo :: Sirve como límite: difícilmente será mejor que eso.
:::
:::pista
¿Qué gana la empresa con cada respuesta?
:::
:::solución
La primera.
:::
### Explicarlo en una rueda de prensa
Una ministra quiere anunciar "1000 empleos creados". Propón una frase corta que sea cierta y dile por qué conviene.
:::pista
Los 1000 contratos existen. ¿Qué parte se debe al programa?
:::
:::solución
"Apoyamos 1000 contratos, y estimamos que unos 400 no existirían sin el programa." Conviene porque la primera cifra se puede revisar en las planillas y la segunda resiste la pregunta que hará cualquier periodista.
:::

## Cuándo no vale
- **Las tres partes son supuestos.** Hay tablas con valores de referencia, como 25 %, 50 % y 75 %. Sirven para empezar. Se reemplazan con datos del caso y se muestra cuánto cambia el resultado: ve [[sensibilidad-supuestos|sensibilidad a los supuestos]].
- **Si $B$ ya es la diferencia con un grupo de comparación,** la parte $a$ ya se quitó. Descontarla otra vez es un error.
- **El desplazamiento no se ve entre los atendidos.** Hay que mirar a quienes compiten con ellos: ve [[sorteo-dos-niveles|sorteo en dos niveles]].

## En R
```r
B <- 1000; costo <- 2e6; a <- 0.40; f <- 0.10; x <- 0.25
N <- B * (1 - a) * (1 - f) * (1 - x)
round(c(neto = N, por_contrato = costo / B, por_agregado = costo / N, sumando = B * (1 - a - f - x)))
sapply(c(bajo = 0.2, medio = 0.4, alto = 0.6), function(a) B * (1 - a) * (1 - f) * (1 - x))
```

## Para el informe
:::anota
"El programa apoyó {1:1000 contratos}. Estimamos que {2:405 no habrían existido sin él}, a un costo de 4938 soles cada uno. {3:Si la parte que habría ocurrido igual fuera 60 % y no 40 %, serían 270}."
1 arriba | lo que se puede contar
2 abajo | lo que se le puede atribuir
3 abajo | cuánto depende del supuesto
:::

## Dónde leerlo
- Homes and Communities Agency, 2014, <a href="https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/378177/additionality_guide_2014_full.pdf" target="_blank" rel="noreferrer">Additionality Guide</a>, en inglés. Define cada descuento, dice qué preguntar y da valores de referencia.
- West y otros, 2023, <a href="https://www.arxiv.org/pdf/2301.03354" target="_blank" rel="noreferrer">estudio de proyectos de conservación de bosques</a>, en inglés. De ahí salen las cifras de créditos de carbono.

## Explícalo sin mirar
1. Qué tres cosas se descuentan de lo que reporta un programa.
1. Por qué los descuentos se multiplican y no se suman.
1. Cómo se calcula la parte que habría ocurrido igual con un grupo de comparación.
1. Por qué no basta con preguntarle al beneficiario.
