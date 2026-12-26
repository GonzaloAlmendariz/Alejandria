---
en: cumulative response rate, online probability panel
simbolos: []
alias: [tasa de respuesta acumulada, panel probabilístico en línea, tasa de reclutamiento, cumulative response rate, recruitment rate, CUMRR, probability panel]
preguntas: ["¿Cuál es la tasa de respuesta de un panel?", "¿Por qué una encuesta con 91 % de respuesta tiene una tasa de 3 %?"]
respuesta: "Es la respuesta de un panel contada desde el primer sorteo. Multiplica los que aceptaron entrar, los que siguen y los que contestaron esta vez."
formula: |
  $$t=\n{1}{a}\cdot\n{2}{b}\cdot\n{3}{e}$$
  1 abajo | aceptaron entrar al panel
  2 arriba | siguen en él
  3 abajo | contestaron esta encuesta
  lee | la respuesta acumulada es la parte que aceptó, por la que sigue, por la que contestó.
figura: respuesta-acumulada
confunde:
  - [perdidas-panel, "**\"Contestó el 91 % de los invitados, casi no falta nadie.\"** Es falso: los invitados son los que ya habían aceptado. En la otra ficha se corrige a los que se fueron entre rondas. Aquí se cuenta desde el primer sorteo."]
---
## La idea
Un panel en línea serio empieza con un sorteo de direcciones o de teléfonos. A quien sale se le invita a contestar una encuesta de vez en cuando, por meses o años. **Después, cada estudio invita a una parte de los que ya aceptaron.**

**Cada paso deja gente fuera:**

1. Se sortean 10 000 direcciones y aceptan 3000.
1. Al año siguiente quedan 2400.
1. Se invita a esos 2400 y contestan 2160.

La última tasa es 90 %. Contada desde el inicio es 21.6 %.

**Un caso real.** En una encuesta de 2024 del panel del Pew Research Center se invitó a 10 645 personas y contestaron 9720, el 91 %. La tasa acumulada que publica el mismo informe es **3 %**.

**Las dos son ciertas y dicen cosas distintas.** La primera habla de lo comprometidos que están los miembros. La segunda, de cuánta gente sorteada terminó contestando.

**Una tasa baja no prueba que el resultado esté mal.** Dice que hay mucho espacio para el [[no-responde|sesgo por no respuesta]]. Lo que decide es si los que faltan piensan distinto. Por eso un buen panel compara sus resultados con cifras oficiales.

**La ventaja del panel** es que de los que no contestan hoy se sabe mucho, porque contestaron antes.

## Un ejemplo resuelto
Son datos inventados. Un panel aceptó al 30 % de los sorteados, conserva al 60 % y a esta encuesta contestó el 80 %:

:::anota
$$\n{1}{0.30}\cdot\n{2}{0.60}\cdot\n{3}{0.80}=14.4\,\%$$
1 abajo | entraron
2 arriba | siguen
3 abajo | contestaron
:::
**De cada 100 personas sorteadas, contestaron 14.**

**¿Dónde conviene invertir?** Subir la última de 80 a 90 % deja 16.2 %. Subir la entrada de 30 a 40 % deja 19.2 %. En los paneles se gasta mucho en la primera invitación por eso: visitas, cartas y un pago al entrar.

## Problemas
### Respuesta de un estudio
Entró al panel el 25 % de los sorteados, sigue el 80 % y esta vez contestó el 60 %. ¿Cuál es la tasa acumulada, en porcentaje?
:::respuesta 12
Correcto.
:::
:::si 55
Promediaste las tres. Cada una es una parte de la anterior.
:::
:::si 60
Esa es solo la de esta encuesta.
:::
:::pista
$0.25\cdot0.80\cdot0.60$.
:::
:::solución
$$0.25\cdot0.80\cdot0.60=12\,\%$$
:::
### Parte que entró
La tasa acumulada de un panel es 9 %. Contestó el 90 % de los invitados y sigue el 50 % de los que entraron. ¿Qué porcentaje aceptó entrar?
:::respuesta 20
Correcto.
:::
:::si 4.05
Multiplicaste. Hay que despejar.
:::
:::si 10
Falta dividir también entre el 50 % que sigue.
:::
:::pista
$0.09/(0.90\cdot0.50)$.
:::
:::solución
$$\frac{0.09}{0.45}=20\,\%$$
:::
### Dos proveedores
A anuncia 85 % de respuesta en un panel de voluntarios. B anuncia 5 % acumulado en un panel sorteado. ¿Qué se concluye?
:::opciones
- No se pueden comparar: en el de A nadie sabe la tasa desde el inicio :: Correcto. Sin sorteo no hay a quién contar en el primer paso.
- A es mejor, porque contesta más gente :: El 85 % es de los que ya se habían ofrecido.
- B es peor que una encuesta en la calle, que no tiene tasa :: No tener tasa no la hace más alta.
:::
:::pista
¿85 % de quiénes?
:::
:::solución
La primera. A los dos se les pide cómo entró la gente y qué diferencia hay con una cifra oficial.
:::

## Cuándo no vale
- **Paneles de voluntarios.** No tienen primer paso conocido. Se informa solo cuántos se invitó y cuántos completaron.
- **Grupos con distinta probabilidad.** Cada tasa se calcula con los pesos del sorteo, no contando cabezas.
- **Varias entradas al panel.** Si se invitó gente en distintos años, se saca la tasa de cada entrada y se combinan según su tamaño.

## En R
```r
prod(c(0.30, 0.60, 0.80))                                      # 0.144
c(prod(c(.3, .6, .9)), prod(c(.4, .6, .8)))                    # 0.162 y 0.192
round(100 * 9720 / 10645)                                      # 91
```

## Para el informe
:::anota
"{1:Contestó el 80 % de los miembros invitados}. {2:La tasa acumulada desde el sorteo inicial es 14.4 %}. {3:El panel se compara cada año con el censo y la encuesta de hogares}."
1 arriba | esta encuesta
2 abajo | desde el principio
3 abajo | lo que se hace con la diferencia
:::

## Dónde leerlo
- <a href="https://norc.org/content/dam/norc-org/pdfs/WhitePaper_ResponseRateCalculation_AmeriSpeak_2016.pdf" target="_blank" rel="noreferrer">NORC, cálculo de la tasa de respuesta en su panel, 2016</a>, abierto, en inglés. La fórmula de cada paso.
- <a href="https://pewresearch.org/politics/2024/09/09/harris-trump-update-methodology" target="_blank" rel="noreferrer">Pew Research Center, metodología de una encuesta de 2024</a>, abierta, en inglés. Un buen modelo de ficha técnica.
