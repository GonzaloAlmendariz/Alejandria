---
en: what works, anticipatory cash transfers
simbolos: ["c", "q"]
alias: [ayuda antes del desastre, transferencias anticipadas, acción anticipatoria, inundaciones, El Niño costero, anticipatory action, forecast-based financing]
preguntas: ["¿Sirve ayudar antes de una inundación y no después?", "¿Qué pasa si el pronóstico falla?"]
respuesta: "En Bangladesh, un bono enviado días antes de la inundación redujo mucho el hambre durante ella. El riesgo es pagar cuando el desastre no llega."
formula: |
  $$\text{costo por hogar afectado}=\frac{\n{1}{c}}{\n{2}{q}}$$
  1 arriba | lo que se da a cada hogar
  2 abajo | veces que el pronóstico acierta
  lee | el costo por hogar que de verdad fue afectado es lo que se da a cada uno, dividido entre la parte de las veces en que el pronóstico acierta.
figura: funciona-emergencias
confunde:
  - [funciona-transferencias, "Esas son mensuales y duran años. Esta es una sola, justo antes del golpe."]
  - [resultado-raro, "**\"Si no hubo inundación, el dinero se perdió.\"** Es falso: llegó a hogares muy pobres, que igual lo necesitaban. La otra ficha explica por qué fallan tantos avisos sobre algo poco frecuente."]
---
## La idea
Casi toda la ayuda llega semanas después del desastre. Para entonces la familia ya vendió la vaca y dejó de comer. **¿Y si el dinero llega antes?**

En julio de 2020, un pronóstico anunció una inundación en Bangladesh. Se envió por celular un bono a **23 434 hogares** muy pobres. Eran 4500 takas, cerca de dos semanas de comida, y llegó en promedio una semana antes de lo peor.

Comparados con hogares de las mismas listas que no pudieron recibirlo:

- Pasar un día entero sin comer durante la inundación fue **62 % menos común.** Entre los demás le ocurrió al 29 %.
- Perdieron algo menos de animales y cosechas.
- Tres meses después, los niños comían un poco mejor.
- No se redujo de forma clara lo que se endeudaron.

**No fue un sorteo.** Los que no recibieron tenían la cuenta del celular inactiva o bloqueada. Pueden ser distintos en algo más, y eso resta seguridad.

**En el Perú** el paralelo es El Niño: se anuncia con meses y las quebradas que se activan se conocen.

En la cuenta, $c$ es lo que se da a cada hogar y $q$ la parte de las veces que el pronóstico acierta.

## Un ejemplo resuelto
Un gobierno regional daría 400 soles por hogar cuando el aviso supere cierto nivel. Con ese nivel, la inundación llega 6 de cada 10 veces. Cifras inventadas:
:::anota
$$\frac{\n{1}{400}}{\n{2}{0.60}}=\n{3}{667}$$
1 arriba | por hogar, cada vez que se activa
2 abajo | las veces que sí llega
3 arriba | por hogar afectado
:::
**La pregunta para decidir:** ¿400 soles antes valen más que 667 después? Si evitan vender una vaca a mitad de precio, es muy posible.

Con un aviso más exigente se falla menos y se llega tarde más veces. Ese nivel se decide **antes de la temporada**, con el dinero ya reservado. Discutirlo con el agua subiendo es lo que hace llegar tarde.

## Problemas
### Costo por hogar afectado
Se dan 300 soles por hogar y el aviso acierta 3 de cada 4 veces. ¿Cuántos soles cuesta por hogar que sí se inunda?
:::respuesta 400
Correcto.
:::
:::si 225
Multiplicaste. Las falsas alarmas suben el costo.
:::
:::si 1200
Dividiste entre las veces que falla.
:::
:::pista
300 entre 0.75.
:::
:::solución
$300/0.75=400$.
:::
### Hambre durante la inundación
Sin ayuda, el 30 % de los hogares pasa un día sin comer. Con ella es 40 % menos común. ¿Qué porcentaje pasa un día sin comer con la ayuda?
:::respuesta 18
Correcto.
:::
:::si 12
Son los puntos que baja.
:::
:::si -10
Restaste 40 puntos. El 40 % es de ese 30.
:::
:::pista
$30\cdot0.60$.
:::
:::solución
$30\cdot(1-0.40)=18$.
:::
### La comparación
Los hogares sin bono tenían la cuenta del celular inactiva. ¿Qué revisas antes de creer el resultado?
:::opciones
- Si antes de la inundación los dos grupos se parecían en ingreso, educación y uso del celular :: Correcto. Quien tiene la cuenta inactiva puede ser más pobre o estar más aislado.
- Si el bono era suficiente :: Importa para el diseño, no para creer la comparación.
- Si la inundación fue más fuerte que otros años :: Les tocó a los dos grupos.
:::
:::pista
¿Por qué alguien tendría la cuenta inactiva?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el desastre no se puede anunciar,** como un sismo.
- **Si no hay mercado abierto o vías,** el dinero no compra comida. Ahí se llevan víveres.
- **La lista de hogares y la forma de pago deben existir antes.** Sin eso no se paga en cinco días.

## Para el informe
:::anota
"Un bono de 400 soles antes de la crecida {1:cuesta 667 por hogar que se inunda}, porque {2:el aviso falla 4 de cada 10 veces}. {3:En Bangladesh, un bono parecido redujo mucho el hambre durante la inundación}."
1 arriba | con las falsas alarmas incluidas
2 abajo | a la vista, antes de aprobar
3 abajo | lo que se espera lograr
:::

## Dónde leerlo
- Pople y otros, 2021, <a href="https://ora.ox.ac.uk/objects/uuid:ca0b464e-9c4d-4aab-9553-1124b4f79747/files/rmg74qp83d" target="_blank" rel="noreferrer">Anticipatory Cash Transfers in Climate Disaster Response</a>, en inglés.
