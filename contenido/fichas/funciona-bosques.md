---
en: what works, payments for ecosystem services
simbolos: ["p", "d"]
alias: [pago por conservar bosques, pago por servicios ecosistémicos, conservación de bosques, payments for ecosystem services, PES, avoided deforestation]
preguntas: ["¿Sirve pagarle a la gente para que no tale?", "¿Cuánto cuesta cada hectárea que se salva?"]
respuesta: "Pagar por no talar funcionó en Uganda: se perdió menos de la mitad que sin pago. El costo que importa es por hectárea salvada."
formula: |
  $$\text{costo por hectárea salvada}=\frac{\n{1}{p}}{\n{2}{d}}$$
  1 arriba | pago por hectárea inscrita
  2 abajo | parte que se habría talado y no se taló
  lee | el costo de cada hectárea salvada es el pago por hectárea inscrita, dividido entre la parte que se salvó.
figura: funciona-bosques
confunde:
  - [adicionalidad, "**\"Pagamos por 1000 hectáreas, así que salvamos 1000.\"** Es falso. Casi todas habrían seguido en pie. La otra ficha explica el descuento en general."]
  - [derrames, "Queda ver si la tala se fue al bosque del vecino. La otra ficha dice cómo buscarlo."]
---
## La idea
Un programa le paga a cada dueño por mantener sus árboles. A fin de año, el bosque inscrito sigue en pie. **¿Se salvó por el pago?** La mayor parte habría seguido en pie de todos modos.

En Uganda se hizo por sorteo en **121 pueblos**. En 60 se ofrecieron unos 28 dólares al año por hectárea, durante dos años:

- Se inscribió el 32 % de los dueños. Muchos no se enteraron.
- En los pueblos sin programa se perdió entre 7 y 10 % de los árboles. Con programa, entre 2 y 5 %.
- No se vio que la tala se mudara a otros terrenos.
- El beneficio fue cerca del doble del costo.

**Ese "doble" depende de lo que pase después.** Si al terminar los pagos los dueños talan todo lo que habían guardado, no llega a cubrir el costo (0.7). Si siguen talando al ritmo de siempre, es 12 veces mayor. **Un programa así compra tiempo.** La pregunta es cuánto.

Un estudio posterior volvió a mirar los mismos pueblos a fines de 2016, años después del último pago. Se taló otra vez, a un ritmo parecido al de los demás, **sin una carrera por recuperar lo guardado.** La diferencia de bosque seguía ahí: 9 puntos.

En la cuenta, $p$ es el pago por hectárea inscrita y $d$ la parte del bosque que se salvó gracias a él.

## Un ejemplo resuelto
Un gobierno regional ofrece 100 soles al año por hectárea. Sin programa se pierde el 9 % del bosque al año y con programa, el 4 %. Son cifras inventadas.
:::anota
$$\frac{\n{1}{100}}{\n{2}{0.09-0.04}}=\n{3}{2000}$$
1 arriba | se paga por todas
2 abajo | se salvan 5 de cada 100
3 arriba | soles por hectárea salvada
:::
El presupuesto dice 100 y el resultado cuesta 2000. **No está mal:** se compara con lo que vale una hectárea en pie, no con cero.

También muestra dónde conviene pagar. Donde se pierde el 1 % al año, cada hectárea salvada costaría al menos 10 000 soles. Donde se pierde el 15 %, mucho menos.

## Problemas
### Costo por hectárea salvada
Se pagan 60 soles por hectárea. La pérdida baja de 7 a 3 % al año. ¿Cuántos soles cuesta cada hectárea salvada?
:::respuesta 1500
Correcto.
:::
:::si 2.4
Multiplicaste.
:::
:::si 857.14
Dividiste entre el 7 % que se perdía. Una parte se sigue perdiendo.
:::
:::pista
60 entre 0.04.
:::
:::solución
$60/(0.07-0.03)=1500$.
:::
### Hectáreas del programa
Se invita a 250 dueños y se inscribe el 40 %. Cada inscrito salva media hectárea. ¿Cuántas hectáreas salva el programa?
:::respuesta 50
Correcto.
:::
:::si 125
Contaste a todos los invitados.
:::
:::si 100
Son los dueños inscritos.
:::
:::pista
¿Cuántos se inscriben?
:::
:::solución
$250\cdot0.40\cdot0.5=50$.
:::
### Dónde pagar
Con el mismo presupuesto, ¿dónde salva más un programa así?
:::opciones
- En una zona donde se tala mucho y hay carretera cerca :: Correcto. Hay más que salvar en cada hectárea que se paga.
- En una zona alejada donde casi nadie tala :: Es fácil inscribir y casi todo habría seguido en pie.
- Da igual, porque el pago es el mismo :: El pago es el mismo y las hectáreas salvadas no.
:::
:::pista
Mira qué pasa con $d$.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Son dos años en un lugar con bosques pequeños y privados.** En bosques comunales la decisión la toma otra gente.
- **Quien no pensaba talar es quien más se inscribe.** Si entran solo ellos, $d$ es casi cero.
- **El costo de administrar se suma.** En Uganda, el total fue más del doble de lo pagado a los dueños.

## Para el informe
:::anota
"Se pagan 100 soles por hectárea, pero {1:solo 5 de cada 100 se habrían perdido}. Por eso {2:cada hectárea salvada cuesta 2000 soles}. {3:Conviene empezar donde más se tala}."
1 arriba | lo que agrega el programa
2 abajo | el número que se compara
3 abajo | cómo gastar mejor
:::

## Dónde leerlo
- Jayachandran y otros, 2016, <a href="https://www.povertyactionlab.org/sites/default/files/publications/465_Cash-for-Carbon_Seema_Oct2016.pdf" target="_blank" rel="noreferrer">Cash for Carbon</a>, en inglés.
- Banco Mundial, <a href="https://documents1.worldbank.org/curated/en/867301589223292444/pdf/Evaluating-the-permanence-of-forest-conservation-following-the-end-of-payments-for-environmental-services-in-Uganda.pdf" target="_blank" rel="noreferrer">qué pasó al terminar los pagos</a>, en inglés.
