---
en: data envelopment analysis, DEA
simbolos: []
alias: [análisis envolvente de datos, data envelopment analysis, DEA, eficiencia comparada, eficiencia de centros, frontera de eficiencia, productividad de sucursales]
preguntas: ["¿Qué centros aprovechan mejor su personal?", "¿Cómo comparo centros que hacen cosas distintas?"]
respuesta: "Compara cada centro con los mejores que hacen una mezcla parecida. Una nota de 80 % dice que los mejores lograrían eso con 80 % del personal."
confunde:
  - [comparar-centros, "Es el mismo cálculo con otro ejemplo. Ninguna de las dos fichas ajusta por el tipo de paciente ni trae margen de error."]
  - [costo-efectividad, "Mide un solo logro. Aquí hay varios y no se les pone precio."]
---
## La idea
Un centro hace muchas consultas y otro, muchas vacunas. Con una sola razón, como consultas por trabajador, el segundo sale mal sin merecerlo.

**Se dibuja cada centro con lo que logra por trabajador en cada cosa.** Los que están más afuera forman la frontera. A los demás se les traza una línea desde cero que pasa por ellos y llega a la frontera:
:::anota
$$\text{eficiencia}=\frac{\n{1}{\text{lo que logra}}}{\n{2}{\text{lo que lograría en la frontera}}}$$
1 arriba | distancia de cero al centro
2 abajo | distancia de cero a la frontera
:::
La línea mantiene su mezcla: se le compara con los mejores **que hacen algo parecido.**

**Tres cuidados al leerla:**

1. Es una comparación entre estos centros. El que saca 100 % es el mejor de la lista, y podría mejorar.
1. No dice por qué. Un centro puede salir bajo por ser rural o por atender casos graves.
1. Con pocos centros y muchos indicadores, casi todos salen con 100 %.

## Un ejemplo resuelto
Cuatro centros inventados, con diez trabajadores cada uno. Por trabajador y semana:

| Centro | Consultas | Vacunas | Eficiencia |
|:--|--:|--:|--:|
| Norte | 80 | 20 | 100 % |
| Sur | 40 | 80 | 100 % |
| Oeste | 60 | 30 | 86 % |
| Este | 30 | 30 | 54 % |

Norte y Sur forman la frontera. Este hace tantas consultas como vacunas. En la frontera, esa mezcla llega a 56 y 56:
:::anota
$$\frac{\n{1}{30}}{\n{2}{56}}=0.54$$
1 arriba | lo que hace Este
2 abajo | lo que haría en la frontera
:::
**Nadie llega a 56 y 56.** Es una mezcla de Norte y Sur: con 4 de cada 10 trabajadores rindiendo como los de Norte y 6 como los de Sur se obtiene justo eso.

## Problemas
### Un solo logro
Una oficina atiende 120 casos con 8 personas. La mejor de la red atiende 20 casos por persona. ¿Cuál es la eficiencia de la oficina?
:::respuesta 75 0.01 %
Correcto.
:::
:::si 15
Son sus casos por persona. Falta compararlos con la mejor.
:::
:::pista
Primero, casos por persona.
:::
:::solución
$120/8=15$ y $15/20=0.75$.
:::
### Meta a partir de la nota
Un centro hace 400 consultas y tiene una eficiencia de 80 %. ¿Cuántas haría en la frontera con el mismo personal?
:::respuesta 500 0.01 consultas
Correcto.
:::
:::si 480
Le sumaste 20 %. La nota dice que 400 es el 80 % de lo posible.
:::
:::si 320
Eso es menos de lo que ya hace.
:::
:::pista
$400$ es el 80 % de la meta.
:::
:::solución
$400/0.8=500$. Es una referencia para conversar, no una meta que se impone.
:::
### Todos con nota perfecta
Se comparan 6 hospitales con 8 indicadores y todos salen con 100 %. ¿Qué significa?
:::opciones
- Hay demasiados indicadores para tan pocos hospitales :: Correcto. Cada uno es el mejor en alguna mezcla, así que nadie se puede comparar.
- Los seis son muy eficientes :: La cuenta no puede decirlo. Solo los compara entre sí.
- Falta un hospital malo :: Agregarlo no volvería comparables a los otros.
:::
:::pista
¿Cuántos hacen una mezcla parecida?
:::
:::solución
Se eligen dos o tres indicadores que importen, o se buscan más hospitales.
:::

## Cuándo no vale
- **Un dato mal registrado mueve la frontera** y baja la nota de todos los demás. Se revisan primero los que salen con 100 %.
- **Los centros no son comparables.** Una posta rural y un hospital no hacen lo mismo con otra mezcla: hacen otra cosa.
- **No mide calidad.** Atender rápido y mal sube la nota.
- **Se usa para premiar o recortar.** Los centros aprenden a subir el indicador: [[trampas-meta]].

## En R
```r
library(lpSolve)
sale <- rbind(consultas = c(80, 40, 60, 30), vacunas = c(20, 80, 30, 30))   # por trabajador
nota <- sapply(1:4, function(i) 1 / lp("max", c(1, 0, 0, 0, 0),
  rbind(cbind(-sale[, i], sale), c(0, 1, 1, 1, 1)), c(">=", ">=", "<="), c(0, 0, 1))$objval)
round(100 * setNames(nota, c("Norte", "Sur", "Oeste", "Este")))   # 100, 100, 86 y 54
```

## Para el informe
"Por su mezcla de consultas y vacunas, Este logra cerca de la mitad de lo que lograrían los centros de referencia con el mismo personal. La comparación no considera la gravedad de los casos ni la distancia, que conviene revisar antes de sacar conclusiones."

## Dónde leerlo
Las <a href="https://people.brunel.ac.uk/~mastjjb/jeb/or/dea.html" target="_blank" rel="noreferrer">notas de J. E. Beasley</a> explican el método con dibujos y sucursales de un banco, y repasan lo que la nota no dice. En inglés.
