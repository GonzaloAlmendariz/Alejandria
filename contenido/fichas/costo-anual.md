---
en: equivalent annual cost
simbolos: ["K", "r", "n"]
alias: [costo anual equivalente, CAE, equivalent annual cost, anualidad, vida útil, costo de reposición, comparar equipos]
preguntas: ["¿Cómo comparo un equipo que dura 5 años con uno que dura 10?", "¿Cuánto cuesta por año una inversión?"]
respuesta: "Reparte una inversión en cuotas iguales, una por cada año que dura, con la tasa de descuento incluida. Así se comparan equipos o proyectos que duran distinto."
formula: |
  $$\text{costo anual}=\n{1}{K}\cdot\frac{\n{2}{r}}{1-(1+r)^{-\n{3}{n}}}$$
  1 abajo | lo que se paga hoy
  2 arriba | tasa de descuento
  3 arriba | años que dura
  lee | el costo anual es la inversión, por la tasa, entre uno menos uno más la tasa elevado a menos los años.
figura: costo-anual
confunde:
  - [valor-presente, "**\"Conviene el equipo con menor costo en valor de hoy.\"** Es falso si duran distinto. El barato puede acabarse a los cinco años y habrá que comprar otro."]
  - [costo-encargo, "Suma lo que cuesta un estudio. Aquí se reparte una inversión entre los años que sirve."]
---
## La idea
Una bomba de agua cuesta 10 000 soles y dura 5 años. Otra cuesta 15 000 y dura 10. **Comparar los precios es comparar cosas distintas:** en diez años habrá que comprar dos de las primeras.

La salida es preguntar cuánto cuesta cada una **por año**. Dividir entre los años no basta, porque pagar todo hoy pesa más que pagar de a pocos. La fórmula da la cuota anual que, a la tasa de descuento, equivale a la inversión:

- $K$ | **inversión** | lo que se paga hoy |
- $r$ | **tasa** | en el Perú, 8 % para proyectos públicos |
- $n$ | **duración** | en años |

Es la misma cuenta que la cuota fija de un préstamo. Después se suma lo que cuesta mantener y operar cada año.

## Un ejemplo resuelto
La bomba de 10 000 soles, con 8 % y 5 años:
:::anota
$$\n{1}{10\,000}\cdot\frac{\n{2}{0.08}}{1-1.08^{-\n{3}{5}}}=2505$$
1 abajo | el precio
2 arriba | la tasa
3 arriba | los años que dura
:::
La de 15 000 soles que dura 10 años sale a 2235 por año. Es 270 soles más barata, aunque cuesta más.

**Con el mantenimiento puede cambiar.** Si la primera gasta 400 al año y la segunda 900, quedan en 2905 y 3135. Ahora conviene la primera.

## Problemas
### Cuota anual
Un equipo cuesta 20 000 soles y dura 10 años. Con una tasa de 8 %, por cada sol se paga una cuota de 0.149. ¿Cuántos soles cuesta por año?
:::respuesta 2980
Correcto.
:::
:::si 2000
Dividiste entre 10 años, sin la tasa.
:::
:::si 1600
Es solo 8 % de 20 000. Falta recuperar lo invertido.
:::
:::pista
Inversión por cuota.
:::
:::solución
$20\,000\cdot0.149=2980$.
:::
### Mantenimiento
Una bomba sale a 2505 soles por año y se mantiene con 400. Otra sale a 2235 y se mantiene con 900. ¿Cuántos soles al año se ahorran con la más conveniente?
:::respuesta 230
Correcto. Conviene la primera.
:::
:::si 270
Comparaste sin el mantenimiento.
:::
:::si 500
Comparaste solo el mantenimiento.
:::
:::pista
Suma primero cada una.
:::
:::solución
$3135-2905=230$.
:::
### Uso por poco tiempo
El servicio funcionará solo 5 años y después cerrará. ¿Qué bomba conviene comparar?
:::opciones
- La que dura 5 y la que dura 10, restando a la segunda lo que se pueda vender al cierre :: Correcto. Si nadie la va a usar los otros cinco años, no se le reparte el costo entre diez.
- Las dos con su costo por año, como siempre :: Ese cálculo supone que se usarán toda su vida.
- La más barata por año según la fórmula :: La fórmula reparte entre diez años y solo se usará cinco.
:::
:::pista
¿Cuántos años servirá de verdad?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si no se va a reponer el equipo,** se comparan los años de uso real.
- **Si los servicios son distintos,** la más barata por año puede dar menos agua. Se divide entre lo que produce.
- **Si la tecnología baja de precio rápido,** la segunda compra será más barata y conviene lo que dura menos.
- **La duración del catálogo no es la real.** Sin mantenimiento un equipo de diez años dura cuatro.

## Para el informe
:::anota
"La bomba A cuesta 2905 soles por año y la B, 3135, {1:con mantenimiento y una tasa de 8 %}. {2:Si la B durara 15 años, convendría ella}."
1 arriba | qué incluye
2 abajo | qué cambiaría la decisión
:::

## Dónde leerlo
- Wikipedia, <a href="https://en.wikipedia.org/wiki/Equivalent_annual_cost" target="_blank" rel="noreferrer">Equivalent annual cost</a>, en inglés. La fórmula y un ejemplo con dos máquinas.
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo11_directiva001_2019EF6301.pdf" target="_blank" rel="noreferrer">Anexo 11: parámetros de evaluación social</a>. La tasa de 8 % que se usa en proyectos públicos.
