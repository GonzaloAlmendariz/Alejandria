---
en: tolerance interval
simbolos: []
alias: [intervalo de tolerancia, tolerance interval, límites de tolerancia, rango de referencia, valores normales, Wilks]
preguntas: ["¿Entre qué valores está casi toda la gente?", "¿Cuántas mediciones necesito para dar un rango normal?"]
respuesta: "Es un rango que contiene, con cierta seguridad, a casi toda la población. Es mucho más ancho que el intervalo del promedio y no se cierra con más casos."
formula: |
  $$\n{1}{40}\pm\n{2}{2.38}\cdot\n{3}{10}$$
  1 abajo | promedio de 50 visitas, en minutos
  2 arriba | factor para 50 casos
  3 abajo | desviación
  lee | cuarenta, más o menos dos punto treinta y ocho por diez minutos.
figura: rango-casi-todos
confunde:
  - [intervalo, "El intervalo de confianza encierra al promedio. Con mucha gente se vuelve angosto. Este encierra a las personas."]
  - [prediccion, "El de predicción acierta con una persona nueva. Este promete cubrir a 95 de cada 100, y por eso es algo más ancho."]
---
## La idea
Tres rangos que se confunden, con los mismos datos:
- **De confianza:** dónde está el promedio de todos.
- **De predicción:** dónde caerá la próxima persona.
- **De tolerancia:** entre qué valores está, por ejemplo, el 95 % de la gente, con 95 % de seguridad.

Si los datos tienen forma de campana, el tercero es el promedio más o menos un factor por la desviación:

| Casos | 10 | 20 | 50 | 100 | muchísimos |
|:--|--:|--:|--:|--:|--:|
| Factor | 3.38 | 2.75 | 2.38 | 2.23 | 1.96 |

Con pocos casos el factor es grande, porque tampoco se conocen bien el promedio ni la desviación. **Con infinitos no llega a cero:** se queda en 1.96, que es lo que varía la gente.

**Sin suponer una campana** se usan el menor y el mayor de la muestra. Hacen falta 93 casos para que ese rango cubra al 95 % con 95 % de seguridad:
:::anota
$$1-\n{1}{n\,p^{n-1}}+\n{2}{(n-1)\,p^n}$$
1 abajo | $p$ es la parte que se quiere cubrir
2 arriba | con $n=93$ y $p=0.95$ da 0.95
:::

## Un ejemplo resuelto
Cincuenta visitas a domicilio duraron 40 minutos en promedio, con una desviación de 10:

| Rango | Cuenta | Minutos |
|:--|:--|--:|
| Confianza, para el promedio | $\pm2.01\cdot10/\sqrt{50}$ | 37 a 43 |
| Predicción, para la próxima | $\pm2.01\cdot10\sqrt{1+1/50}$ | 20 a 60 |
| Tolerancia, para el 95 % | $\pm2.38\cdot10$ | 16 a 64 |

:::anota
$$40+\n{1}{2.38}\cdot10=\n{2}{64}$$
1 abajo | factor de 50 casos
2 abajo | hasta aquí llega casi cualquier visita
:::

**Para programar el día** sirve el tercero: si se citan visitas cada 43 minutos, cerca de cuatro de cada diez se pasarán.

## Problemas
### Límite inferior
Veinte mediciones promedian 100, con una desviación de 8. El factor es 2.75. ¿Cuál es el límite inferior del rango que cubre al 95 % de la población?
:::respuesta 78 0.1
Correcto.
:::
:::si 96.5
Ese es el del promedio: dividiste entre la raíz de 20.
:::
:::si 84.3
Usaste 1.96, como si el promedio y la desviación se conocieran sin error.
:::
:::pista
$100-2.75\cdot8$.
:::
:::solución
$100-22=78$.
:::
### El mayor de 30
Se toman 30 casos al azar. ¿Con qué probabilidad el mayor de ellos supera al 95 % de la población?
:::respuesta 78.5 0.2 %
Correcto.
:::
:::si 95
Esa es la parte de la población. La probabilidad depende de cuántos casos se tomaron.
:::
:::si 21.5
Esa es la probabilidad de que los 30 queden por debajo.
:::
:::pista
Falla si los 30 caen en el 95 % de abajo: $0.95^{30}$.
:::
:::solución
$1-0.95^{30}=1-0.215=0.785$. Con 59 casos llega a 95 %.
:::
### Tallas de uniformes
Se midió a 400 alumnos para comprar uniformes que sirvan a casi todos. El informe usa el intervalo de confianza del promedio: de 139 a 141 cm. ¿Qué problema hay?
:::opciones
- Ese rango es del promedio. Los alumnos van mucho más allá de esos 2 cm :: Correcto. Hace falta el rango que cubre a los alumnos.
- La muestra es muy chica :: Con 400 el promedio se conoce muy bien. No es lo que se necesita.
- Ninguno: el 95 % mide entre 139 y 141 :: Ese es el error común. El 95 % es sobre el promedio.
:::
:::pista
¿Qué hay dentro de ese intervalo?
:::
:::solución
Con una desviación de 10 cm, casi todos miden entre 119 y 161. Con más alumnos el primer rango se cierra. El segundo, no.
:::

## Cuándo no vale
- **La versión con factor exige forma de campana,** y aquí importa mucho: depende de las colas. Con ingresos se usa el logaritmo o el menor y el mayor.
- **Un rango "normal" no es un rango sano.** Dice qué es común, no qué es bueno.
- **Con muestras por conglomerados,** los factores de la tabla salen chicos.

## En R
```r
k <- function(n, p = 0.95, conf = 0.95)
  qnorm((1 + p) / 2) * sqrt((n - 1) * (1 + 1 / n) / qchisq(1 - conf, n - 1))
round(k(c(10, 20, 50, 100)), 2)                # 3.38 2.75 2.38 2.23
round(40 + c(-1, 1) * k(50) * 10)              # 16 64
n <- 93; round(1 - n * 0.95^(n - 1) + (n - 1) * 0.95^n, 2)   # 0.95
```

## Para el informe
"Las visitas duraron 40 minutos en promedio. Con 95 % de confianza, al menos 95 de cada 100 visitas duran entre 16 y 64 minutos."

## Dónde leerlo
El manual del NIST explica <a href="https://itl.nist.gov/div898/handbook/prc/section2/prc263.htm" target="_blank" rel="noreferrer">los límites de tolerancia para una campana</a>, con un ejemplo de fábrica y los factores. En inglés.
