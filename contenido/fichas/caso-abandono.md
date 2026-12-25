---
en: worked case, churn model and decision
simbolos: []
alias: [caso resuelto de abandono, modelo de abandono, churn, predecir quién se va, a quién llamar, campaña de retención]
preguntas: ["¿A qué clientes llamo para que no se vayan?", "¿Me muestras un modelo de predicción usado para decidir?"]
respuesta: "Un modelo da a cada cliente su riesgo de irse. Se llama a quienes pasan de 25 %, porque ahí la llamada vale más de lo que cuesta."
figura: caso-abandono
confunde:
  - [retencion-clientes, "Mide cuántos se quedan y por cuánto tiempo. Aquí se decide a quién llamar."]
  - [a-quien-sirve, "**\"Se llama a los de más riesgo.\"** Los de más riesgo pueden irse igual. Lo ideal es saber a quién le cambia la decisión la llamada."]
---
## La idea
**El pedido.** Un gimnasio pierde uno de cada seis socios al año. Puede llamar a algunos y ofrecerles un mes. ¿A quiénes?

Un modelo que acierta mucho no contesta eso. **Hay que comparar lo que cuesta una llamada con lo que evita.**

| Paso | Ficha |
|:--|:--|
| Definir "irse" y con qué fecha se cuenta | [[fuga-datos]] |
| Estimar el riesgo con datos de antes | [[si-no]] |
| Probarlo en socios que el modelo no vio | [[validacion-cruzada]] |
| Ver si donde dice 30 % se va el 30 % | [[calibrar-modelo]] |
| Elegir el corte por costos | [[punto-corte]] |
| Dejar un grupo sin llamar, por sorteo | [[sorteo]] |

## Un ejemplo resuelto
Mil socios que el modelo no vio, con datos inventados:

| Riesgo que dice el modelo | Socios | Se fueron |
|--:|--:|--:|
| 5 % | 500 | 26 |
| 15 % | 250 | 36 |
| 30 % | 150 | 46 |
| 60 % | 100 | 58 |

**1. ¿Se le puede creer?** Se fueron 5, 14, 31 y 58 %. Es casi lo que decía. Las probabilidades sirven para hacer cuentas.

**2. ¿Cuánto vale una llamada?** Cuesta 10 soles. Convence a uno de cada cinco de los que se iban a ir, y cada socio que se queda deja 200.
:::anota
$$\n{1}{0.20}\cdot\n{2}{200}\cdot\text{riesgo}>\n{3}{10}\;\Rightarrow\;\text{riesgo}>25\ \%$$
1 arriba | convence a uno de cinco
2 abajo | lo que deja quien se queda
3 arriba | costo de la llamada
:::

**3. A quién se llama.** A los grupos de 30 y 60 %: 250 socios.

| Se llama a | Llamadas | Costo | Socios retenidos | Queda |
|:--|--:|--:|--:|--:|
| Nadie | 0 | 0 | 0 | 0 |
| **30 % o más** | 250 | 2500 | 20.8 | **1660** |
| 15 % o más | 500 | 5000 | 28 | 600 |
| Todos | 1000 | 10 000 | 33.2 | −3360 |

**4. Llamar a todos pierde dinero.** El corte importa más que mejorar un poco el modelo.

**5. El "uno de cada cinco" es la cifra más débil.** Por eso se deja sin llamar a 50 de los 250, elegidos por sorteo. En unos meses se sabrá si la llamada sirve.

## Problemas
### Riesgo mínimo para llamar
Una llamada cuesta 6 soles, convence a uno de cada diez y cada cliente que se queda deja 300. ¿Desde qué riesgo conviene llamar, en porcentaje?
:::respuesta 20 0 %
Correcto.
:::
:::si 2
Olvidaste que solo convence a uno de cada diez.
:::
:::si 30
Eso son los soles que se esperan de alguien que seguro se iba.
:::
:::pista
$0.10\cdot300\cdot\text{riesgo}=6$.
:::
:::solución
$6/30=0.20$.
:::
### Resultado de una campaña
Se llama a 100 clientes con riesgo de 40 %. Cada llamada cuesta 5, convence a uno de cada cuatro y cada cliente que se queda deja 120. ¿Cuánto queda, en soles?
:::respuesta 700 0 soles
Correcto.
:::
:::si 1200
Falta restar el costo de las llamadas.
:::
:::si 2500
Supusiste que los 100 se iban a ir.
:::
:::pista
Se iban 40 y se convence a 10.
:::
:::solución
$10\cdot120-100\cdot5=700$.
:::
### Una variable demasiado buena
El modelo acierta casi siempre. La variable que más pesa es "número de días sin asistir en el último mes". El último mes incluye días posteriores a la baja. ¿Qué pasa?
:::opciones
- El modelo usa información que no se tendrá al decidir :: Correcto. Quien ya se fue no asiste. Hay que cortar los datos antes de la fecha de decisión.
- Es una gran variable y se queda :: Al usarlo con socios actuales, no funcionará así.
- Falta probar otro modelo :: Cualquiera aprovecharía el mismo dato.
:::
:::pista
¿Qué se sabía el día en que habría que llamar?
:::
:::solución
Se llama [[fuga-datos|fuga de datos]]. Un modelo que acierta demasiado es la primera señal.
:::

## Cuándo no vale
- **Si las probabilidades no están calibradas,** el corte de 25 % no significa nada. Primero se corrigen.
- **Si llamar recuerda que se puede cancelar,** la llamada puede aumentar las bajas. Solo el grupo sin llamar lo muestra.
- **El modelo envejece.** Si cambia el precio o llega un competidor, se vuelve a medir: [[modelo-envejece]].
- **Si el corte deja fuera casi siempre a un mismo grupo,** se revisa: [[equidad-modelo]].

## En R
```r
riesgo <- c(.05, .15, .30, .60); n <- c(500, 250, 150, 100); se_van <- c(26, 36, 46, 58)
round(100 * se_van / n)                                  # 5 14 31 58
queda <- 0.20 * 200 * se_van - 10 * n; queda             # -3960 -1060 340 1320
sum(queda[riesgo > 10 / (0.20 * 200)])                   # 1660
```

## Para el informe
"Se propone llamar a los 250 socios con riesgo de 30 % o más. Se espera retener a unos 21 y ganar 1660 soles, si la llamada convence a uno de cada cinco. Un grupo de 50 no se llamará, para comprobarlo."

## Dónde leerlo
El corte por costos está en [[punto-corte]] y la revisión de las probabilidades, en [[calibrar-modelo]], con sus fuentes. Los datos de este caso son inventados.
