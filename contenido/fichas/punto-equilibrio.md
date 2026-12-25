---
en: break-even point, switching value
simbolos: ["F", "p", "v", "n"]
alias: [punto de equilibrio, valor de cambio, break-even, switching value, cuántos inscritos necesito, umbral de rentabilidad]
preguntas: ["¿Cuántos inscritos necesito para no perder?", "¿Cuánto puede fallar un supuesto antes de que cambie la decisión?"]
respuesta: "Es el valor en que ganar y perder se juntan. Si estás lejos de él, la decisión aguanta errores. Si estás cerca, conviene averiguar más sobre ese dato."
formula: |
  $$\n{1}{n}=\frac{\n{2}{F}}{\n{3}{p-v}}$$
  1 abajo | cuántos hacen falta
  2 arriba | lo que se paga igual
  3 abajo | lo que deja cada uno
  lee | ene es el costo fijo dividido entre el precio menos el costo de cada uno.
figura: punto-equilibrio
calculadora: punto-equilibrio
confunde:
  - [sensibilidad-supuestos, "Aquí se busca hasta dónde puede moverse un dato antes de cambiar la decisión. Ahí se mueve cada dato dentro de lo razonable y se mira cuánto cambia el resultado."]
---
## La idea
Un taller tiene gastos que no dependen de cuántos vayan, como el local y la docente. Son los **costos fijos**, $F$. Cada persona paga un **precio** $p$ y cuesta algo más en materiales y refrigerio, el **costo variable** $v$. Lo que cada una deja, $p-v$, va pagando los fijos. Cuando los terminó de pagar, no se gana ni se pierde: ese es el **punto de equilibrio**.

**La misma idea sirve para cualquier supuesto.** En vez de preguntar "¿cuál es el valor exacto?", que nadie sabe, se pregunta "¿hasta dónde tendría que moverse para que cambie la decisión?". A eso se le llama **valor de cambio**. Es mucho más fácil opinar si la demanda bajará de 60 personas que adivinar cuántas irán.

## Un ejemplo resuelto
Los fijos son 12\,000 soles, la inscripción cuesta 250 y cada persona gasta 50.
:::anota
$$n=\frac{\n{1}{12\,000}}{\n{2}{250-50}}=\n{3}{60}$$
1 arriba | local, docente y difusión
2 abajo | cada persona aporta 200
3 abajo | personas para empatar
:::

Si se esperan 90, hay margen: puede faltar un tercio de la gente. Si se esperan 65, no.

**En una inversión pública.** Un proyecto trae beneficios por 1.3 millones y cuesta 1 millón. El valor de cambio de los beneficios es una caída de $1-1/1.3=23\,\%$. El del costo, una subida de 30 %. Si obras parecidas suelen costar 40 % más de lo previsto, el proyecto no está asegurado.

## Problemas
### Inscritos para empatar
Los costos fijos son 7500 soles. La inscripción cuesta 180 y cada persona gasta 30. ¿Cuántas personas hacen falta?
:::respuesta 50
Correcto.
:::
:::si 41.7
Dividiste entre el precio completo. De los 180, 30 se van en cada persona.
:::
:::si 250
Dividiste entre el costo de cada persona, no entre lo que deja.
:::
:::pista
Cada persona deja 150.
:::
:::solución
$7500/150=50$.
:::
### Caída que cambia la decisión
Los beneficios se estiman en 500 mil soles y el costo, en 400 mil. ¿Qué porcentaje pueden caer los beneficios antes de que no convenga?
:::respuesta 20 % 0.05
Correcto.
:::
:::si 25
Eso es lo que puede subir el costo. La caída se mide sobre los beneficios.
:::
:::pista
Tienen que bajar 100 mil. ¿Qué parte es de 500 mil?
:::
:::solución
$100/500=20\,\%$.
:::
### Subir el precio
Para bajar el punto de equilibrio, alguien propone subir la inscripción de 250 a 350 soles. La cuenta pasa de 60 personas a 40. ¿Qué falta mirar?
:::opciones
- Cuántas personas dejarían de inscribirse :: Correcto. Hacen falta menos y vendrán menos. Lo que importa es la distancia entre las dos cantidades.
- Nada, 40 es más fácil que 60 :: Con 350 soles quizá solo vengan 35.
- Los costos fijos, que también suben :: El local y la docente cuestan lo mismo.
:::
:::pista
¿El precio cambia algo más que la división?
:::
:::solución
La cuenta trata el precio y la cantidad como si no tuvieran relación. En la práctica se mueven juntos.
:::

## Cuándo no vale
- **Si los costos fijos dan saltos.** Con 80 personas hace falta otro local y hay un segundo punto de equilibrio.
- **Mueve un solo dato.** Dos supuestos pueden fallar a la vez, cada uno menos que su valor de cambio: [[simulacion-montecarlo]].
- **Empatar no es la meta.** También hay que pagar el trabajo propio y el riesgo.

## En R
```r
eq <- function(fijo, precio, variable) fijo / (precio - variable)
c(eq(12000, 250, 50), eq(7500, 180, 30), eq(12000, 350, 50))             # 60, 50 y 40
1 - 1 / 1.3                                                              # 0.231
```

## Para el informe
"El proyecto conviene mientras los beneficios no caigan más de 23 % ni el costo suba más de 30 %."

## Dónde leerlo
<a href="https://assets.publishing.service.gov.uk/media/6ae0ba897b7111c482d80a3b/The_Green_Book_2026.pdf" target="_blank" rel="noreferrer">El Green Book del gobierno británico</a>, en inglés, pide el valor de cambio de los supuestos importantes de todo proyecto.
