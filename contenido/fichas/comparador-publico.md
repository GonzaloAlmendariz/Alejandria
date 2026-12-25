---
en: public sector comparator, value for money
simbolos: ["C", "R", "P"]
alias: [comparador público privado, public sector comparator, valor por dinero, value for money, asociación público-privada, APP, PPP, concesión]
preguntas: ["¿Conviene que la obra la haga el Estado o una empresa?", "¿Cómo se evalúa una asociación público-privada?"]
respuesta: "Compara lo que el Estado pagaría a una empresa con lo que le costaría hacerlo, sumando los riesgos que asumiría. Decide quién ejecuta, no si el proyecto conviene."
formula: |
  $$\text{ahorro}=\n{1}{C}+\n{2}{R}-\n{3}{P}$$
  1 arriba | lo que costaría hacerlo al Estado
  2 abajo | sobrecostos que asumiría
  3 arriba | lo que pagaría a la empresa
  lee | el ahorro es lo que le costaría al Estado, más los riesgos que asumiría, menos lo que pagaría a la empresa.
figura: comparador-publico
confunde:
  - [costo-beneficio, "Esa va primero y dice si el proyecto vale la pena. Una obra inútil no mejora porque la haga una empresa."]
  - [pago-resultados, "Paga según lo que se logra. Aquí se elige quién construye y opera."]
---
## La idea
Una empresa ofrece construir y operar un hospital por veinte años a cambio de un pago anual. **¿Sale mejor que hacerlo con una obra pública?** Se comparan las dos en dinero de hoy:

- $C$ | **costo público** | construir, operar y mantener, por la vía normal |
- $R$ | **riesgo** | lo que se espera pagar de más por demoras y sobrecostos |
- $P$ | **pagos** | todo lo que recibiría la empresa |

El riesgo cuesta aunque no esté en el presupuesto. En la obra pública lo paga el Estado. En la concesión está incluido en el precio.

**Es también la parte más fácil de acomodar.** Casi siempre $C$ solo es menor que $P$, y la ventaja aparece al sumar $R$. Quien quiere la concesión pone un riesgo grande.

## Un ejemplo resuelto
Datos inventados, en millones de soles de hoy. La vía pública cuesta 100. Por experiencia se espera pagar 18 más. La empresa pide 110:
:::anota
$$\n{1}{100}+\n{2}{18}-\n{3}{110}=8$$
1 arriba | por la vía pública
2 abajo | sobrecostos esperados
3 arriba | pagos a la empresa
:::
La concesión ahorra 8. Con un riesgo de 10 en vez de 18 no habría ahorro.

En el informe va ese número: **desde qué riesgo conviene la concesión.** Quien lee puede juzgar si es razonable.

## Problemas
### Ahorro de una concesión
La vía pública cuesta 200, el riesgo se estima en 30 y la empresa pide 215. ¿Cuánto ahorra la concesión?
:::respuesta 15
Correcto.
:::
:::si -15
No contaste el riesgo.
:::
:::si -45
Restaste el riesgo. Es un costo de la vía pública.
:::
:::pista
Primero, cuánto cuesta de verdad la vía pública.
:::
:::solución
$200+30-215=15$.
:::
### Valor del riesgo
Una de cada cuatro obras parecidas termina costando 40 millones más. Las otras, lo previsto. ¿Cuántos millones se suman por ese riesgo?
:::respuesta 10
Correcto.
:::
:::si 40
Es lo que cuesta si ocurre.
:::
:::si 30
Usaste la parte de obras sin problema.
:::
:::pista
Es un valor esperado.
:::
:::solución
$0.25\cdot40=10$.
:::
### Tasa que cambia la respuesta
Con una tasa de 8 % conviene la concesión y con una de 4 %, la vía pública. ¿Por qué?
:::opciones
- Los pagos a la empresa están repartidos en el futuro, y una tasa alta los achica :: Correcto. La obra pública se paga al comienzo. Se muestran las dos cuentas.
- Porque la empresa cobra más con 4 % :: Cobra lo mismo. Cambia cuánto vale hoy.
- Porque hay un error :: Es lo esperable cuando una opción paga antes y la otra después.
:::
:::pista
¿Cuándo se paga cada una?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la empresa puede quebrar o pedir cambios al contrato,** el riesgo vuelve al Estado. Pasa a menudo.
- **Si no hay datos de obras parecidas,** el riesgo es una opinión.
- **Si la empresa paga impuestos y el Estado no,** hay que ajustarlo para comparar bien.
- **Si se elige la concesión porque no aparece como deuda,** la cuenta no es la razón. Los pagos comprometen igual.

## Para el informe
:::anota
"La concesión ahorra 8 millones {1:si los sobrecostos públicos llegan a 18}. {2:Deja de convenir si son menores de 10}."
1 arriba | el supuesto que decide
2 abajo | el límite, para que otros lo juzguen
:::

## Dónde leerlo
- Banco Mundial, <a href="https://ppp.worldbank.org/assessing-value-money-ppp" target="_blank" rel="noreferrer">Assessing value for money in PPPs</a>, en inglés. Los ajustes y las críticas. Dice que en el Perú faltaron datos para aplicarlo completo.
