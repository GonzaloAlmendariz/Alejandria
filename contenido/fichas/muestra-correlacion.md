---
en: sample size for a correlation
simbolos: []
alias: [muestra para una correlación, tamaño de muestra para correlación, sample size correlation, cuántos casos para una correlación]
preguntas: ["¿Cuántas personas necesito para estudiar la relación entre dos preguntas?", "Me salió una correlación de 0.3 con 50 casos. ¿Le creo?"]
respuesta: "Para detectar una correlación de 0.3 bastan 85 casos. Para decir cuánto vale con precisión hacen falta varios cientos."
formula: |
  $$n=\Bigl(\frac{\n{1}{2.8}}{\n{2}{0.31}}\Bigr)^2+3=85$$
  1 arriba | para 80 % de poder
  2 abajo | 0.3 en la escala de Fisher
  lee | ene es dos punto ocho entre cero punto treinta y uno, al cuadrado, más tres: ochenta y cinco.
figura: muestra-correlacion
calculadora: muestra-correlacion
confunde:
  - [correlacion, "Esa ficha dice qué mide una correlación y cómo sale su intervalo. Aquí se decide cuántos casos juntar."]
  - [tamano-efecto, "Una correlación ya es un tamaño del efecto. No hace falta dividirla entre nada."]
---
## La idea
Dos preguntas distintas piden muestras muy distintas.

**¿Hay relación?** Se necesita que la correlación esperada quede lejos de cero. Mientras más débil, más casos:

| Correlación esperada | 0.1 | 0.2 | 0.3 | 0.5 |
|:--|--:|--:|--:|--:|
| Casos, con 80 % de poder | 783 | 194 | 85 | 30 |

**¿Cuánto vale?** Se necesita un intervalo angosto, y eso cuesta más. Con 85 casos y una correlación de 0.3, el intervalo va de 0.09 a 0.48: de casi nada a moderada.

La cuenta se hace en la [[correlacion|escala de Fisher]], donde el error solo depende de la cantidad de casos:
:::anota
$$\text{error}=\frac1{\sqrt{\n{1}{n-3}}}$$
1 abajo | da igual cuánto valga la correlación
:::

## Un ejemplo resuelto
Se encuentra $r=0.3$ entre horas de estudio y nota. ¿Qué se puede decir según la muestra?

| Casos | Intervalo de 95 % |
|--:|:--|
| 50 | 0.02 a 0.53 |
| 200 | 0.17 a 0.42 |
| 1000 | 0.24 a 0.36 |

:::anota
$$\n{1}{0.31}\pm\n{2}{\frac{1.96}{\sqrt{197}}}=0.17\text{ a }0.45$$
1 abajo | 0.3 en la escala de Fisher
2 arriba | con 200 casos
:::
De vuelta a la escala normal: 0.17 a 0.42.

**Con 50 casos solo se sabe que es positiva,** y apenas. Un ranking de "las variables más correlacionadas" hecho con 50 personas cambia entero si se repite.

## Problemas
### Una relación débil
Se espera una correlación de 0.2. En la escala de Fisher vale 0.2027. ¿Cuántos casos hacen falta, con 95 % de confianza y 80 % de poder?
:::respuesta 194 1.5 casos
Correcto.
:::
:::si 96.5
Usaste 1.96. Con esa muestra se detecta la mitad de las veces: falta el poder.
:::
:::pista
$(2.8/0.2027)^2+3$.
:::
:::solución
$190.8+3$, que son 194. A una relación débil no se le ve con cien casos.
:::
### Límite con 103 casos
Con 103 casos, el error en la escala de Fisher es 0.1. ¿A partir de qué correlación se la distingue de cero, con 95 % de confianza?
:::respuesta 0.195 0.004
Correcto.
:::
:::si 0.28
Esa es la que se detecta con 80 % de poder. Aquí se pide el límite.
:::
:::pista
$1.96\cdot0.1$. En valores chicos, la escala de Fisher casi no cambia nada.
:::
:::solución
$0.196$, que de vuelta es 0.19. Una correlación de 0.15 con 103 casos no se distingue de cero.
:::
### Alumnos de los mismos colegios
Hay 200 alumnos de 8 colegios. Se calcula el intervalo de una correlación con la fórmula. ¿Qué pasa?
:::opciones
- Sale demasiado angosto, porque los alumnos de un colegio se parecen :: Correcto. La muestra vale por menos de 200 casos.
- Sale bien, porque son 200 casos :: La fórmula supone que cada caso se eligió por su cuenta.
- Sale demasiado ancho :: Es al revés. Se repite información y la fórmula no lo sabe.
:::
:::pista
¿Cuántas personas distintas se eligieron de verdad al azar?
:::
:::solución
Se divide la muestra entre el [[deff|efecto de diseño]], o se recalcula la correlación dejando fuera un colegio cada vez.
:::

## Cuándo no vale
- **Con valores muy alejados o muy inclinados.** Uno solo puede crear o borrar la correlación. Se mira la nube y se prueba con [[rangos]].
- **Si la relación es curva,** la correlación la resume mal con cualquier muestra.
- **Si solo se mide a los mejores,** la correlación sale más chica. Más casos no lo corrigen.

## En R
```r
r <- c(0.1, 0.2, 0.3, 0.5)
ceiling(((qnorm(0.975) + qnorm(0.80)) / atanh(r))^2 + 3)    # 783 194 85 30
n <- c(50, 200, 1000)
round(tanh(atanh(0.3) - 1.96 / sqrt(n - 3)), 2)             # 0.02 0.17 0.24
round(tanh(atanh(0.3) + 1.96 / sqrt(n - 3)), 2)             # 0.53 0.42 0.36
```

## Para el informe
"Con 200 casos, la correlación entre horas de estudio y nota fue 0.30, con un intervalo de 95 % de 0.17 a 0.42."

## Dónde leerlo
SAS publica <a href="https://blogs.sas.com/content/iml/2017/09/20/fishers-transformation-correlation.html" target="_blank" rel="noreferrer">una explicación de la escala de Fisher con simulaciones</a>. En inglés.
