---
en: Lord's paradox
simbolos: []
alias: [paradoja de Lord, Lord's paradox, cambio o ajuste, puntaje de cambio, change score, dos análisis dan resultados distintos, controlar por la línea de base sin sorteo]
preguntas: ["Restar da cero y controlar da cinco. ¿Cuál creo?", "Sin sorteo, ¿comparo cambios o controlo por el inicio?"]
respuesta: "Si dos grupos empiezan distinto, comparar cambios y ajustar por el inicio pueden dar resultados opuestos. Ninguna cuenta decide: cada una supone algo distinto sobre qué habría pasado."
formula: |
  $$\n{1}{10-10}=0\qquad\n{2}{10-0.5\cdot10}=5$$
  1 arriba | diferencia final menos diferencia inicial
  2 abajo | se resta solo lo que anticipa el inicio
  lee | cero con los cambios y cinco con el ajuste, con los mismos datos.
figura: paradoja-lord
confunde:
  - [ancova, "Con sorteo, las dos cuentas estiman lo mismo y el ajuste es más preciso. Aquí los grupos ya empezaban distinto."]
  - [did, "Es la cuenta de los cambios. Vale si los dos grupos iban a cambiar igual."]
---
## La idea
Dos colegios toman la misma prueba en marzo y en diciembre. A pasa de 50 a 50. B, de 60 a 60. ¿En cuál se aprendió más?

- **Quien resta** dice: en ninguno. Los dos avanzaron cero.
- **Quien ajusta** dice: en B. Entre dos alumnos que empezaron con 55, el de B terminó más alto.

**Los dos tienen razón en su cuenta.** El segundo compara a un alumno de A que estaba sobre su promedio con uno de B que estaba bajo el suyo. Cada uno tiende a volver hacia el promedio de su colegio: el de A baja y el de B sube.

**Lo que decide no está en los datos,** sino en qué habría pasado sin la diferencia que se estudia:

| Si crees que… | Cuenta |
|:--|:--|
| Sin el programa, los dos grupos habrían cambiado lo mismo | Restar: [[did]] |
| Dos personas con el mismo inicio son comparables, sin importar su grupo | Ajustar |
| Se sorteó quién iba a cada grupo | Las dos sirven, y ajustar es más preciso: [[ancova]] |

## Un ejemplo resuelto
Un programa se ofrece en el colegio B, que ya tenía mejores notas. Dentro de cada colegio, dos alumnos que en marzo se separan 10 puntos, en diciembre se separan 5: la pendiente es 0.5. Son datos inventados.

| | Marzo | Diciembre | Cambio |
|:--|--:|--:|--:|
| A, sin programa | 50 | 50 | 0 |
| B, con programa | 60 | 60 | 0 |
| Diferencia | 10 | 10 | **0** |

Con ajuste:
:::anota
$$\n{1}{10}-\n{2}{0.5\cdot10}=5$$
1 arriba | diferencia en diciembre
2 abajo | lo que se esperaba por la diferencia de marzo
:::

**¿El programa vale 0 o vale 5?** Si los colegios siempre estuvieron a 10 puntos y así iban a seguir, vale 0. Si los de B hubieran perdido la mitad de su ventaja, vale 5. **Las pruebas de años anteriores lo dirían:** si la distancia se mantuvo en 10 cada año, la primera historia es la creíble.

## Problemas
### Comparar los cambios
Un grupo con programa empezó 20 puntos arriba del otro y terminó 15 arriba. ¿Cuánto da la diferencia de los cambios?
:::respuesta -5 0.05
Correcto.
:::
:::si 5
Es final menos inicial: la ventaja se redujo.
:::
:::si 15
Esa es la diferencia final, sin descontar que empezaba arriba.
:::
:::pista
$15-20$.
:::
:::solución
$-5$. Con esta cuenta, el programa quitó 5 puntos.
:::
### Ajustar por el inicio
Un grupo con programa empezó 20 puntos arriba del otro y terminó 15 arriba. Dentro de cada grupo, la pendiente entre inicio y final es 0.6. ¿Cuánto da la diferencia ajustada?
:::respuesta 3 0.05
Correcto.
:::
:::si -5
Esa es la de los cambios, que descuenta los 20 puntos completos.
:::
:::si 9
Multiplicaste 0.6 por la diferencia final. Se descuenta 0.6 de la inicial, $0.6\cdot20$.
:::
:::pista
$15-0.6\cdot20$.
:::
:::solución
$15-12=3$. Con los mismos datos, una cuenta dice que quitó 5 y la otra, que sumó 3.
:::
### Qué se escribe
Dos analistas entregan resultados opuestos sobre un programa sin sorteo: $-5$ con los cambios y $3$ con el ajuste. ¿Qué se hace?
:::opciones
- Mostrar los dos y qué supone cada uno, con datos de años anteriores :: Correcto. Así quien decide sabe de qué depende la conclusión.
- Quedarse con el que tenga el menor valor p :: El valor p no dice cuál supuesto es cierto.
- Promediarlos, que da $-1$ :: Un promedio de dos supuestos distintos no corresponde a ninguno.
:::
:::pista
¿Qué dato ayudaría a saber cómo iban los grupos antes?
:::
:::solución
Se dibujan las notas de los años anteriores en los dos grupos. Si iban paralelas, los cambios. Si se acercaban solas, el ajuste. Si no hay años anteriores, el resultado es un rango.
:::

## Cuándo no vale
- **Si los grupos empiezan iguales,** no hay paradoja: las dos cuentas dan lo mismo.
- **Si la prueba inicial mide mal,** el ajuste descuenta de menos y favorece al grupo que empezaba arriba. Dos mediciones iniciales ayudan.
- **Si el programa ya había empezado en marzo,** el inicio es parte del resultado y no se debe ajustar por él.

## En R
```r
inicial <- 60 - 50; final <- 60 - 50; pendiente <- 0.5
c(cambios = final - inicial, ajuste = final - pendiente * inicial)   # 0 y 5
set.seed(8); n <- 1e5; b <- rep(0:1, each = n / 2)
marzo <- 50 + 10 * b + rnorm(n, 0, 10)
dic <- 50 + 10 * b + 0.5 * (marzo - 50 - 10 * b) + rnorm(n, 0, 8)
round(coef(lm(dic - marzo ~ b))[["b"]], 1)                           # cerca de 0
round(coef(lm(dic ~ marzo + b))[["b"]], 1)                           # cerca de 5
```

## Para el informe
"El resultado depende del supuesto. Si los colegios iban a mantener su distancia, el programa no cambió nada; si la distancia iba a reducirse a la mitad, sumó 5 puntos. En los tres años anteriores la distancia fue de 10 puntos."

## Dónde leerlo
Un <a href="https://arxiv.org/pdf/2302.01822" target="_blank" rel="noreferrer">artículo abierto</a> cuenta el caso original, con el peso de estudiantes en un comedor, y discute cuándo falla cada cuenta. En inglés.
