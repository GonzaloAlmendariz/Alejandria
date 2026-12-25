---
en: low-cost sensor correction, collocation
simbolos: []
alias: [sensores de bajo costo, calibrar un sensor, corrección de un sensor, purpleair, sensor de aire, equipo de referencia, low-cost sensor, collocation, calibration]
preguntas: ["¿Puedo usar un sensor barato para medir el aire?", "¿Cómo corrijo un aparato que mide de más?"]
respuesta: "Se corrige poniéndolo un tiempo junto a un equipo de referencia. Con los dos registros se ajusta una recta, y esa recta corrige lo que mida después."
formula: |
  $$\hat y=\n{1}{a}+\n{2}{b}\,x$$
  1 abajo | lo que agrega aunque el sensor marque cero
  2 arriba | menor que 1 si el sensor exagera
  lee | la medida del sensor, llevada a la escala del equipo bueno.
figura: sensor-barato
confunde:
  - [limites-acuerdo, "**\"La correlación con el equipo bueno es 0.95, así que mide bien.\"** Es falso: puede marcar siempre el doble y tener esa correlación. La otra ficha mide cuánto difieren dos aparatos. Aquí se corrige uno con el otro."]
---
## La idea
Una estación oficial de aire cuesta tanto que una ciudad tiene pocas. Con sensores baratos se pueden cubrir todos los distritos. **El problema es que miden otra cosa parecida:** cuentan partículas con una luz y calculan el peso.

**Se corrige así:**
1. Se ponen los sensores al lado de una estación oficial, unas semanas.
1. Se ajusta una recta: qué da la estación cuando el sensor da tanto.
1. Se llevan a sus lugares y se corrige cada medida.
1. Al final vuelven junto a la estación, para ver si cambiaron.

**Un caso real.** El sensor PurpleAir, muy usado, marca cerca de 40 % de más en Estados Unidos. Se pusieron 50 junto a estaciones, en 39 sitios de 16 estados. La agencia ambiental ajustó una recta con la humedad, que hincha las partículas:
$$\text{PM}=0.524\,x-0.0862\,h+5.75$$
$x$ es lo que marca y $h$, la humedad en porcentaje. **La diferencia usual con la estación en un día bajó de 8 a 3 microgramos.**

**Cada lugar pide su recta.** El humo de leña, el polvo del desierto y la neblina de Lima no se ven igual para el sensor. Una fórmula de otro país es un punto de partida.

## Un ejemplo resuelto
Son datos inventados. Junto a la estación, cuando el sensor marca 20, la estación da 14. Cuando marca 40, da 24.
:::anota
$$\n{1}{b=\frac{24-14}{40-20}=0.5}\qquad\n{2}{a=14-0.5\cdot20=4}$$
1 abajo | cada 20 del sensor son 10 de verdad
2 abajo | lo que falta para llegar a 14
:::
En un colegio el sensor marca 60. Corregido, $4+0.5\cdot60=34$. **Con el límite diario de 50, el colegio cumple. Sin corregir, parecía pasarse.**

## Problemas
### Corrección con la recta
La recta de un sensor es $2+0.6x$. El sensor marca 50. ¿Cuál es el valor corregido?
:::respuesta 32
Correcto.
:::
:::si 30
Falta sumar 2.
:::
:::si 80
Usaste la recta al revés. Ya va del sensor a la estación.
:::
:::pista
$2+0.6\cdot50$.
:::
:::solución
$$2+30=32$$
:::
### Corrección con humedad
Usa $0.524\,x-0.0862\,h+5.75$. El sensor marca 40 y la humedad es 50 %. ¿Cuánto da?
:::respuesta 22.4 0.1
Correcto.
:::
:::si 26.7
Falta restar la parte de la humedad.
:::
:::si 31
La humedad se resta.
:::
:::pista
$20.96-4.31+5.75$.
:::
:::solución
$$20.96-4.31+5.75=22.4$$
:::
### Sensores en otra ciudad
Se corrigieron 20 sensores en Arequipa, donde el aire es seco. Ahora se usarán en Lima, con 85 % de humedad. ¿Qué se hace?
:::opciones
- Ponerlos otra vez junto a una estación, en Lima :: Correcto. La recta vale para condiciones como las que se usaron al ajustarla.
- Usar la misma recta, porque son los mismos aparatos :: El aparato es el mismo y el aire no.
- Usarlos sin corregir :: Marcarían de más, y con neblina todavía más.
:::
:::pista
¿Qué le hace la humedad a las partículas?
:::
:::solución
La primera. Si no hay tiempo, se dejan dos o tres fijos junto a la estación durante todo el estudio.
:::

## Cuándo no vale
- **Valores más altos que los del ajuste.** Si junto a la estación nunca pasó de 40, un 200 corregido es una adivinanza.
- **Un sensor malogrado.** Algunos traen dos lectores: si difieren mucho, ese día se descarta.
- **Para una multa.** Las sanciones piden equipos aprobados. Los baratos sirven para saber dónde mirar.
- **El sensor envejece.** Se comprueba otra vez cada cierto tiempo.

## En R
```r
sensor <- c(20, 40); estacion <- c(14, 24)
r <- lm(estacion ~ sensor); round(unname(coef(r)), 2)                  # 4.0 0.5
unname(predict(r, data.frame(sensor = 60)))                            # 34
c(2 + 0.6 * 50, round(0.524 * 40 - 0.0862 * 50 + 5.75, 1))             # 32.0 22.4
```

## Para el informe
:::anota
"Los 20 sensores se compararon {1:tres semanas con la estación oficial}. {2:Marcaban 40 % de más y se corrigieron}. {3:En un día cualquiera difieren unos 3 microgramos}."
1 arriba | cuánto y contra qué
2 abajo | qué se encontró
3 abajo | lo que queda después de corregir
:::

## Dónde leerlo
- <a href="https://amt.copernicus.org/articles/14/4617/2021/amt-14-4617-2021.pdf" target="_blank" rel="noreferrer">Barkjohn y otros (2021), corrección del PurpleAir</a>, abierto. Los sitios, la recta y cuánto mejora.
