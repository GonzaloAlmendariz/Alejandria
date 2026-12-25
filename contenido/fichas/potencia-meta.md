---
en: power of a meta-analysis
simbolos: []
alias: [potencia de un metaanálisis, cuántos estudios hacen falta, power of a meta-analysis, muchos estudios chicos o uno grande, un estudio grande o varios chicos, número de estudios]
preguntas: ["¿Alcanza con seis estudios?", "¿Conviene un estudio grande o varios chicos?"]
respuesta: "Si el efecto cambia entre lugares, la precisión la pone el número de estudios. Agregar personas a los mismos lugares deja de ayudar pronto."
figura: potencia-meta
confunde:
  - [poder, "Es la misma idea con estudios en vez de personas."]
  - [cuantos-grupos, "Allí se cuentan escuelas dentro de un estudio. Aquí, estudios. En los dos casos más unidades sirven más que unidades más grandes."]
---
## La idea
El error del promedio de $k$ estudios parecidos es
:::anota
$$\sqrt{\frac{\n{1}{v}+\n{2}{\tau^2}}{k}}$$
1 arriba | duda de cada estudio: baja con más personas
2 abajo | cambio entre lugares: no baja con más personas
:::

**Si el efecto es igual en todas partes,** da lo mismo un estudio de 1000 personas que diez de 100.

**Si cambia,** un solo estudio enorme tiene un error de al menos $\tau$, por más gente que se agregue. Diez estudios medianos lo bajan a la tercera parte.

**La potencia se calcula antes de empezar la revisión,** con el efecto más chico que importaría y una idea de cuánto varía. Calcularla después, con el efecto que salió, repite lo que ya decía el valor p.

## Un ejemplo resuelto
Se quiere saber si un programa sube 0.20 desviaciones. Hay estudios de 100 personas, la mitad en cada grupo. Cada uno tiene varianza $4/100=0.04$. Entre lugares, el efecto varía con $\tau^2=0.02$.

| Estudios | Error del promedio | Potencia |
|--:|--:|--:|
| 5 | 0.110 | 45 % |
| 10 | 0.077 | 73 % |
| 15 | 0.063 | 89 % |

:::anota
$$\sqrt{\frac{\n{1}{0.04}+\n{2}{0.02}}{10}}=0.077$$
1 arriba | personas
2 abajo | lugares
:::

**La alternativa: un solo estudio con las 1000 personas.** Su error frente al promedio de todos los lugares es $\sqrt{0.004+0.02}=0.155$, el doble que con diez estudios de 100. Mide muy bien un lugar.

## Problemas
### Error con estudios parecidos
Nueve estudios tienen varianza de 0.05 cada uno, y entre lugares la varianza es 0.04. ¿Cuál es el error estándar del promedio?
:::respuesta 0.1 0.001
Correcto.
:::
:::si 0.075
Falta la variación entre lugares.
:::
:::pista
$(0.05+0.04)/9=0.01$.
:::
:::solución
$\sqrt{0.01}=0.10$.
:::
### Límite de agregar personas
Hay cuatro lugares y la desviación entre lugares es 0.2. Si en cada uno se entrevistara a millones de personas, ¿cuál sería el error estándar del promedio?
:::respuesta 0.1 0.001
Correcto. No puede bajar de ahí sin más lugares.
:::
:::si 0
Se conocería el efecto en esos cuatro lugares, no el promedio de todos.
:::
:::pista
Queda solo $\tau/\sqrt k$.
:::
:::solución
$0.2/\sqrt4=0.1$.
:::
### Reparto del presupuesto
Hay fondos para evaluar un programa con 3000 personas, y se quiere aplicar en todo el país. ¿Qué diseño informa más?
:::opciones
- Seis regiones con 500 personas cada una, y el mismo protocolo :: Correcto. Dice el promedio y cuánto cambia de una región a otra.
- Una región con 3000, porque el resultado será más preciso :: Preciso para esa región.
- Sesenta lugares con 50 personas, para tener la mayor cantidad :: En teoría es bueno. En la práctica, organizar sesenta operaciones cuesta tanto que se pierde calidad.
:::
:::pista
¿Dónde se aplicará después?
:::
:::solución
Con un mismo protocolo en varios lugares se evita además que cada estudio mida cosas distintas.
:::

## Cuándo no vale
- **La fórmula supone estudios de tamaño parecido.** Con uno enorme y varios chicos, se hace la cuenta con los pesos.
- **Con menos de cinco estudios** hace falta la tabla $t$, y la potencia baja más.
- **No arregla estudios sesgados.** Muchos estudios malos dan un error pequeño alrededor de un número equivocado.

## En R
```r
pot <- function(k, v = .04, tau2 = .02, d = .20) {
  z <- d / sqrt((v + tau2) / k)
  pnorm(z - 1.96) + pnorm(-z - 1.96)
}
round(pot(c(5, 10, 15)), 2)                # 0.45, 0.73 y 0.89
sqrt(4 / 1000 + .02)                       # 0.155 con un solo estudio
```

## Para el informe
"Con 10 estudios de unas 100 personas y una variación moderada entre lugares, la potencia para ver un efecto de 0.20 desviaciones es 73 %. No encontrarlo no permite descartarlo."

## Dónde leerlo
La <a href="https://doing-meta.guide/power" target="_blank" rel="noreferrer">guía de Harrer y otros</a> da las fórmulas con efecto igual y con efecto que cambia, y advierte contra calcularla después. En inglés.
