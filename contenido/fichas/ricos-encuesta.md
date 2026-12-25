---
en: missing rich, top incomes in surveys
simbolos: []
alias: [ricos que faltan, missing rich, ingresos altos, uno por ciento más rico, top incomes, subestimación de la desigualdad, cuentas nacionales y encuesta, datos de impuestos]
preguntas: ["¿Por qué la encuesta no encuentra a los más ricos?", "¿Cuánto cambia el Gini si faltan los de arriba?"]
respuesta: "Los hogares muy ricos son pocos, contestan menos y declaran menos. Como tienen una parte grande del ingreso, la desigualdad de una encuesta suele salir más baja que la real."
formula: |
  $$\n{1}{0.34}+\n{2}{0.14}=\n{3}{0.48}$$
  1 abajo | lo que aportan los que sí están
  2 arriba | lo que agregan los que faltaban
  3 abajo | el Gini corregido, que medía 0.40
  lee | cero treinta y cuatro más cero catorce da cero cuarenta y ocho.
figura: ricos-encuesta
confunde:
  - [atipicos, "Un ingreso altísimo en la base no es un error por ser raro. Quitarlo agranda el problema: es de los pocos que sí contestaron."]
---
## La idea
Una encuesta de 5000 hogares debería encontrar unos 50 del 1 % más rico. Suele encontrar menos, por cuatro motivos:

1. **Son pocos,** y en el sorteo pueden tocar muy pocos.
1. **Contestan menos.** Viven en edificios con vigilancia y tienen menos tiempo.
1. **Declaran de menos,** sobre todo intereses, alquileres y ganancias de empresas.
1. **Se los borra.** Al limpiar la base, un ingreso muy alto parece un error.

Según un estudio de la London School of Economics sobre diez países de América Latina, las encuestas recogen más o menos la mitad del ingreso nacional. Lo que peor recogen son las rentas de la propiedad, que están justo arriba.

**Cuánto cambia el Gini.** Si el grupo que falta es la parte $p$ de la gente, con la parte $s$ del ingreso, y el Gini de los demás es $G^*$:
:::anota
$$G=\n{1}{(1-p)(1-s)}\,\n{2}{G^*}+\n{3}{(s-p)}$$
1 abajo | peso de los que sí están
2 arriba | el Gini de la encuesta
3 abajo | distancia entre los dos grupos
:::
Deja fuera las diferencias entre los propios ricos, que suman muy poco porque son pocos.

## Un ejemplo resuelto
La encuesta da un Gini de 0.40. Los datos de impuestos indican que el 1 % más rico, que casi no aparece en ella, tiene 15 % del ingreso.
:::anota
$$\n{1}{0.99\cdot0.85}\cdot\n{2}{0.40}+\n{3}{(0.15-0.01)}=0.337+0.14=0.48$$
1 abajo | los demás: 99 % de la gente, 85 % del ingreso
2 arriba | lo que da la encuesta
3 abajo | 15 % del ingreso con 1 % de la gente
:::

Por un hogar de cada cien, el Gini pasa de 0.40 a 0.48. Esa diferencia es mayor que muchos cambios de una década.

**Qué se hace.** Lo mejor es sortear más en las zonas ricas desde el diseño. Después, unir la encuesta con registros de impuestos, o al menos calcular cuánto cambiaría el resultado y decirlo.

## Problemas
### Gini con los que faltan
En una encuesta sin el 2 % más rico, el Gini es 0.42. Ese 2 % tiene 20 % del ingreso. ¿Cuánto vale el Gini de todos?
:::respuesta 0.509 0.002
Correcto.
:::
:::si 0.536
Usaste la versión corta, $(1-s)G^*+s$, que vale cuando el grupo es casi nadie. Con 2 % ya se nota la diferencia.
:::
:::si 0.329
Falta sumar la distancia entre los dos grupos, 0.18.
:::
:::pista
$p=0.02$, $s=0.20$ y $G^*=0.42$.
:::
:::solución
$0.98\cdot0.80\cdot0.42+(0.20-0.02)=0.329+0.18=0.509$.
:::
### Promedio con los que faltan
En la encuesta, el ingreso promedio es 1500 soles y representa al 99 % de la gente. El 1 % que falta gana en promedio 40\,000. ¿Cuál es el ingreso promedio de todos, en soles?
:::respuesta 1885 soles
Correcto. Sube 26 % por una persona de cada cien.
:::
:::si 20750
Ese es el promedio simple de los dos. Cada grupo pesa por su tamaño.
:::
:::si 1900
Sumaste los 400 de los ricos sin quitarle al resto su 1 %.
:::
:::pista
$0.99\cdot1500+0.01\cdot40\,000$.
:::
:::solución
$1485+400=1885$.
:::
### Un ingreso altísimo en la base
En una encuesta de ingresos aparece un hogar con 95\,000 soles al mes. El siguiente tiene 22\,000. ¿Qué se hace primero?
:::opciones
- Revisar el cuestionario y volver a llamar :: Correcto. Si es un cero de más, se corrige. Si es verdad, se queda.
- Eliminarlo, porque distorsiona el promedio :: Si es real, el promedio sin él es el distorsionado.
- Bajarlo al valor del siguiente :: Eso inventa un dato y baja la desigualdad. Se puede mostrar como un segundo cálculo, avisando.
:::
:::pista
¿Cómo distingues un error de digitación de un hogar rico?
:::
:::solución
Se verifica. Si es correcto, se queda, y se informa cuánto cambia el resultado con y sin él.
:::

## Cuándo no vale
- **No siempre falta desigualdad.** Si los más pobres también quedan fuera, o los ricos que no contestan son como los que sí, el efecto puede ser chico.
- **El ingreso nacional y el de una encuesta no miden lo mismo.** Una parte del primero nunca llega a los hogares. Repartir toda la diferencia entre los ricos exagera.
- **Subir el peso de los pocos ricos que contestaron** deja el resultado en manos de cinco cuestionarios.
- **Para la tendencia** importa menos, si el problema es parecido todos los años. A veces no lo es.

## En R
```r
gini <- function(x) sum(abs(outer(x, x, "-"))) / (2 * length(x)^2 * mean(x))
corrige <- function(G, p, s) (1 - p) * (1 - s) * G + s - p
corrige(0.40, 0.01, 0.15)                            # 0.477
x <- c(2, 4, 6, 8, 20)                               # la fórmula, comprobada: falta la casa de 20
c(gini(x), corrige(gini(x[1:4]), 1/5, 20/40))        # 0.40 y 0.40
```

## Para el informe
"La encuesta representa mal a los hogares de mayores ingresos. Si el 1 % más rico tuviera 15 % del ingreso, como indican los registros de impuestos, el Gini sería 0.48 y no 0.40."

## Dónde leerlo
- <a href="https://www.lse.ac.uk/International-Inequalities/Assets/Documents/Working-Papers/III-Working-Paper-152.pdf" target="_blank" rel="noreferrer">Un documento de la London School of Economics</a>, en inglés, compara encuestas, impuestos y cuentas nacionales en diez países de América Latina.
- @lohr(8.4) explica los pesos por falta de respuesta y qué suponen.
