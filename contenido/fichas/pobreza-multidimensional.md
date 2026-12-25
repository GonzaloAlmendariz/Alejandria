---
en: multidimensional poverty, Alkire-Foster method
simbolos: [H, A, "M₀"]
alias: [pobreza multidimensional, ipm, índice de pobreza multidimensional, alkire foster, necesidades básicas insatisfechas, nbi, privaciones, mpi, intensidad de la pobreza]
preguntas: ["¿Cómo se calcula el índice de pobreza multidimensional?", "¿Qué diferencia hay entre incidencia e intensidad?"]
respuesta: "Cuenta las carencias de cada hogar en salud, educación y vivienda. Es pobre quien junta demasiadas a la vez. El índice multiplica cuántos son por cuánto les falta."
formula: |
  $$\n{1}{M_0}=\n{2}{H}\times\n{3}{A}$$
  1 abajo | el índice, entre 0 y 1
  2 arriba | qué parte de las personas es pobre
  3 abajo | qué parte de las carencias tienen, en promedio
  lee | la incidencia multiplicada por la intensidad.
figura: pobreza-multidimensional
confunde:
  - [pobreza, "**\"Quien es pobre por ingreso lo es también por carencias.\"** Es falso en muchos casos. Un hogar puede tener dinero este mes y no tener agua, o al revés. Las dos medidas coinciden en parte, y lo que no coincide también sirve para decidir."]
---
## La idea
Se construye en cuatro pasos:

1. **Elegir indicadores y su corte.** Por ejemplo: "ningún miembro terminó primaria".
2. **Dar un peso a cada uno.** Los pesos suman 1. Lo usual es repartir por igual entre dimensiones y, dentro de cada una, entre sus indicadores.
3. **Sumar los pesos de las carencias** de cada hogar. Ese es su **puntaje**.
4. **Fijar un corte $k$.** Es pobre quien tiene un puntaje de $k$ o más. El índice global usa un tercio.

**¿Por qué no basta contar pobres?** Si a un hogar pobre le llega el agua y sigue siendo pobre, la incidencia $H$ no se mueve. La intensidad $A$ sí baja. $M_0$ recoge las dos cosas.

**Las carencias de quien no es pobre no se cuentan.** Se llama censurar: se miran las de quienes pasan el corte.

El **índice global**, de la Universidad de Oxford y Naciones Unidas, usa diez indicadores: dos de salud, dos de educación y seis de vivienda. Llama severa a la pobreza desde un puntaje de un medio, y vulnerable a quien está entre un quinto y un tercio.

## Un ejemplo resuelto
Seis indicadores en tres dimensiones: salud (uno, peso 1/3), educación (dos, 1/6 cada uno) y vivienda (tres, 1/9 cada uno). Cuatro hogares inventados:

| Hogar | Personas | Carencias | Puntaje | ¿Pobre? |
|:--|:--|:--|:--|:--|
| A | 5 | Salud, 1 de educación, 2 de vivienda | 0.722 | Sí |
| B | 3 | 2 de educación | 0.333 | Sí |
| C | 4 | 1 de educación, 1 de vivienda | 0.278 | No |
| D | 8 | Ninguna | 0 | No |

:::anota
$$H=\frac{5+3}{20}=0.40,\qquad A=\frac{\n{1}{5\cdot0.722+3\cdot0.333}}{\n{2}{8}}=0.576$$
1 arriba | cada persona cuenta con el puntaje de su hogar
2 abajo | solo entre las personas pobres
:::
$M_0=0.40\cdot0.576=0.231$. El 40 % es pobre y tiene, en promedio, el 58 % de las carencias posibles.

## Problemas
### Índice con incidencia e intensidad
En una región el 30 % de las personas es pobre y, en promedio, tiene el 50 % de las carencias. ¿Cuánto vale $M_0$?
:::respuesta 0.15
Correcto.
:::
:::si 0.8
Sumaste. El índice multiplica las dos partes.
:::
:::si 0.6
Dividiste 0.30 entre 0.50.
:::
:::pista
$H\times A$, los dos entre 0 y 1.
:::
:::solución
$$0.30\cdot0.50=0.15$$
:::
### Puntaje de un hogar
Un índice tiene un indicador de salud, con peso 1/3; dos de educación, con 1/6 cada uno; y tres de vivienda, con 1/9 cada uno. A un hogar le falta uno de educación y dos de vivienda. ¿Cuál es su puntaje?
:::respuesta 0.389 0.003
Correcto, y es pobre: pasa de un tercio.
:::
:::si 0.5
Contaste tres de seis carencias. Cada una tiene su peso.
:::
:::si 0.278
Contaste una sola de vivienda.
:::
:::pista
Educación pesa $1/6$ y cada una de vivienda, $1/9$.
:::
:::solución
$$\frac16+\frac29=0.167+0.222=0.389$$
:::
### Llegada de la electricidad
Un programa lleva electricidad a cien hogares pobres. Todos siguen por encima del corte. ¿Qué pasa con los indicadores?
:::opciones
- La incidencia queda igual y la intensidad baja :: Correcto. Siguen siendo pobres, con una carencia menos. $M_0$ baja.
- La incidencia baja :: Ninguno dejó de ser pobre.
- Ninguno cambia :: El puntaje de cada hogar bajó, y con él la intensidad.
:::
:::pista
¿Cuántos hogares cruzaron el corte?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los pesos y el corte son decisiones,** no resultados. Se prueban otros valores y se cuenta si cambia el orden de las regiones.
- **Todo tiene que venir de la misma encuesta.** Hay que saber qué carencias se juntan en el mismo hogar. Con una fuente para salud y otra para vivienda no se puede.
- **Un hogar sin niños no puede fallar en asistencia escolar.** Se decide y se escribe cómo se cuenta.
- **El peso de un indicador no dice cuánto vale una carencia frente a otra.** Tener agua no compensa una muerte.

## En R
```r
n <- c(5, 3, 4, 8); s <- c(1/3 + 1/6 + 2/9, 2/6, 1/6 + 1/9, 0); pobre <- s >= 1/3 - 1e-9
H <- sum(n[pobre]) / sum(n); A <- weighted.mean(s[pobre], n[pobre])
round(c(H = H, A = A, M0 = H * A), 3)   # 0.400 0.576 0.231
```

## Para el informe
:::anota
"El {1:40 %} de la población vive en pobreza multidimensional y acumula, en promedio, el {2:58 %} de las carencias."
1 arriba | cuántos son
2 abajo | cuánto les falta
:::

## Dónde leerlo
- <a href="https://ophi.org.uk/sites/default/files/OPHIWP086_Ch5.pdf" target="_blank" rel="noreferrer">Alkire y otros, capítulo 5 del libro sobre el método</a>, abierto y en inglés. Demuestra las propiedades y discute el corte.
- <a href="https://hdr.undp.org/sites/default/files/publications/additional-files/2026-10/2026_gMPI_TechnicalNote.pdf" target="_blank" rel="noreferrer">Naciones Unidas, nota técnica del índice global de 2026</a>, abierto y en inglés. Define los diez indicadores.
