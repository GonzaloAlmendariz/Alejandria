---
en: non-performing loan ratio, write-offs
simbolos: ["A", "K", "C"]
alias: [morosidad, cartera atrasada, castigos, cajas municipales, SBS, créditos vencidos, cosechas de créditos]
preguntas: ["¿Por qué bajó la morosidad si la gente no paga más?", "¿Qué es castigar un crédito?"]
respuesta: "La morosidad es lo atrasado entre todo lo prestado. Baja si se cobra mejor, y también si se presta más o si se borran créditos malos de la cuenta."
formula: |
  $$\text{ajustada}=\frac{\n{1}{A}+\n{2}{C}}{\n{3}{K}+C}$$
  1 arriba | créditos atrasados
  2 arriba | créditos castigados en el año
  3 abajo | todos los créditos vigentes y atrasados
  lee | la morosidad ajustada suma los créditos castigados a lo atrasado y al total de la cartera.
figura: mora-cartera
confunde:
  - [trampas-meta, "**\"La morosidad bajó de 10 a 6 %, así que ahora pagan mejor.\"** Es falso si en ese tiempo se prestó mucho. Los préstamos nuevos aún no tuvieron tiempo de atrasarse."]
---
## La idea
Una caja rural muestra una morosidad de 6 % y su competidora, 10 %. ¿Es mejor? El indicador es una división, y **hay tres maneras de bajarla:**

1. **Cobrar mejor.** Baja lo de arriba. Es la única que mejora algo.
1. **Prestar más.** Sube lo de abajo. Los créditos nuevos entran sanos y la cifra cae sola. El problema aparece un año después.
1. **Castigar.** El crédito que ya no se cobrará se saca de la cuenta. Es una práctica normal y obligatoria. Pero desaparece de arriba, como si nunca hubiera existido.

También ocurre al revés. En la mediana empresa peruana la morosidad subió a 15.6 % en setiembre de 2022, y una parte se debe a que **el total prestado bajó** de 71 mil a 64 mil millones de soles.

**Dos formas de ver mejor.** Sumar lo castigado, o seguir una **cosecha:** los créditos dados en un mismo mes, y qué parte se atrasó a los seis y a los doce.

## Un ejemplo resuelto
Una caja inventada, en millones: 250 en créditos, 10 atrasados. En el año castigó 50.
:::anota
$$\frac{\n{1}{10+50}}{\n{2}{250+50}}=\n{3}{0.20}$$
1 arriba | lo atrasado y lo que se sacó
2 abajo | la cartera sin haber sacado nada
3 abajo | la cifra publicada era 4 %
:::
**Publica 4 % y uno de cada cinco soles no volvió.** No hay engaño: el castigo está en otra línea del balance. Hay que ir a buscarla.

## Problemas
### Con y sin castigos
Una cartera de 250 millones tiene 10 atrasados. Además se castigaron 50 en el año. ¿Cuál es la morosidad publicada, en porcentaje?
:::respuesta 4
Correcto.
:::
:::si 20
Es la ajustada por castigos. La publicada no los cuenta.
:::
:::si 24
Sumaste lo castigado arriba y no abajo. Además, la publicada no lo cuenta.
:::
:::pista
Solo lo atrasado entre la cartera.
:::
:::solución
$10/250=0.04$.
:::
### Crecer para bajar
Una caja tiene 100 millones prestados y 10 atrasados. Presta 60 más y nadie nuevo se atrasa todavía. ¿Cuál es la morosidad ahora, en porcentaje?
:::respuesta 6.25
Correcto.
:::
:::si 10
Es la de antes. Creció la cartera.
:::
:::pista
¿Cuánto hay prestado ahora?
:::
:::solución
$10/160=0.0625$. Nadie pagó mejor.
:::
### Dos cajas
La caja A tiene 5 % de mora y creció 60 % en el año. La B tiene 7 % y no creció. ¿Cuál presta mejor?
:::opciones
- No se sabe sin ver las cosechas :: Correcto. La cartera de A es casi toda nueva.
- La A, tiene menos mora :: La mitad de sus créditos no tuvo tiempo de fallar.
- La B, porque es prudente :: Puede ser, y la cifra tampoco lo prueba.
:::
:::pista
¿Qué edad tienen los créditos de cada una?
:::
:::solución
La primera. Se comparan créditos con los mismos meses de vida.
:::

## Cuándo no vale
- **Créditos refinanciados.** Quien no podía pagar recibe un plazo nuevo y deja de estar atrasado. Se miran aparte.
- **Cuándo empieza el atraso.** En unos créditos se cuenta desde los 8 días y en otros, desde los 30 o más. Hay que comparar lo mismo.
- **Pocos créditos grandes.** Uno solo mueve toda la cifra. Conviene ver también cuántos clientes se atrasaron.

## Para el informe
:::anota
"La morosidad fue de 4 %. {1:Con los créditos castigados en el año sería de 20 %}. {2:La cartera no creció en el periodo}."
1 arriba | lo que se sacó de la cuenta
2 abajo | descarta la otra explicación
:::

## Dónde leerlo
- Banco Central de Reserva del Perú, <a href="https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Estabilidad-Financiera/2022/noviembre/ref-noviembre-2022-recuadro-1.pdf" target="_blank" rel="noreferrer">recuadro sobre la morosidad de medianas empresas</a>, 2022. De ahí salen las cifras reales.
