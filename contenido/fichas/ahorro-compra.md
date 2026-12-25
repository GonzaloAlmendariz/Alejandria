---
en: procurement savings
simbolos: ["R", "P"]
alias: [ahorro en compras, valor estimado, valor referencial, procurement savings, cuantía de la contratación, ahorro de la licitación]
preguntas: ["¿Cuánto ahorramos con la licitación?", "¿El ahorro de compras es real?"]
respuesta: "Es lo que bajó el precio frente a lo que se pensaba pagar. Si ese monto inicial estaba inflado, el ahorro también. Hay que decir contra qué se compara."
formula: |
  $$\text{ahorro}=\frac{\n{1}{R}-\n{2}{P}}{R}$$
  1 arriba | monto que se pensaba pagar
  2 arriba | precio que se pagó
  lee | el ahorro es el monto previsto menos el pagado, entre el previsto.
figura: ahorro-compra
confunde:
  - [gasto-evitable, "Usa el precio que pagan otros. Una compra puede tener 20 % de ahorro y aun así ser más cara que la del vecino."]
---
## La idea
El área de compras informa: "Se ahorró 20 %". Pensaba pagar 100 mil soles y pagó 80. **¿De dónde salió el 100?**

$R$ es el monto previsto y $P$, el pagado. $P$ es un hecho. $R$ es una estimación, casi siempre de la misma área que después informa el ahorro. **Si se empieza alto, se ahorra mucho.**

Antes de creer un ahorro se prueba con otras dos bases:

- Lo que se pagó el año pasado por lo mismo, en soles de hoy.
- Lo que pagan otras entidades este año.

## Un ejemplo resuelto
Servicio de vigilancia, en miles de soles por año. Datos inventados. Se previó 100 y se contrató por 80:
:::anota
$$\frac{\n{1}{100}-\n{2}{80}}{100}=0.20$$
1 arriba | lo previsto por el área
2 arriba | lo contratado
:::

| Comparado con | Base | Ahorro |
|---|---|---|
| Lo previsto | 100 | 20 % |
| El año pasado, en soles de hoy | 78 | −2.6 % |
| Lo que pagan tres vecinas | 75 | −6.7 % |

**Hay 20 % de ahorro en el papel y se paga más que el año pasado.** Los tres números son correctos. El informe tiene que decir cuál usa.

## Problemas
### Contra el año pasado
Un servicio se previó en 50 mil soles y se contrató en 42. El año pasado costó 40, ya en soles de hoy. ¿Cuál es el ahorro frente al año pasado, en porcentaje?
:::respuesta -5
Correcto.
:::
:::si 16
Es el ahorro frente a lo previsto.
:::
:::si 5
Faltó el signo: se pagó más.
:::
:::pista
Usa 40 como base.
:::
:::solución
$(40-42)/40=-5\,\%$. Se gastó más.
:::
### Ahorro de todo el año
En una compra de 10 mil soles se ahorró 40 %. En otra de 190 mil, 2 %. ¿Cuál fue el ahorro del total, en porcentaje?
:::respuesta 3.9
Correcto.
:::
:::si 21
Promediaste los porcentajes. Una compra es 19 veces más grande.
:::
:::pista
Pasa los dos a miles de soles.
:::
:::solución
$(4+3.8)/200=3.9\,\%$.
:::
### Meta de ahorro
La gerencia premia al área de compras si ahorra más de 15 % frente a lo previsto. ¿Qué es lo más fácil que pase?
:::opciones
- Que suba lo previsto :: Correcto. El área fija la base y se premia por la diferencia.
- Que bajen los precios :: Puede pasar. Es más trabajo que subir un número propio.
- Que nadie cambie nada :: Un premio mueve algo, y lo primero es lo más fácil.
:::
:::pista
¿Quién escribe $R$?
:::
:::solución
La primera. Es una [[trampas-meta|meta que se puede cumplir sin mejorar]]. Se arregla con una base que el área no controle.
:::

## Cuándo no vale
- **Si cambió el alcance.** Pagar menos por menos horas no es ahorro.
- **Si después hubo adicionales.** El precio que cuenta es el final. Ver [[costo-final|adicionales de un contrato]].
- **Si se dejó de comprar.** No gastar puede ser un servicio que no se dio.

## Para el informe
:::anota
"Se contrató en 80 mil soles, {1:20 % menos que lo previsto} y {2:2.6 % más que el año anterior, en soles de hoy}."
1 arriba | la base que elige el área
2 abajo | la base que no puede elegir
:::

## Dónde leerlo
- <a href="https://lpderecho.pe/ley-general-de-contrataciones-publicas-actualizada/" target="_blank" rel="noreferrer">Ley 32069</a>, artículo 5: el valor por dinero no es solo el menor precio.
- La cuenta y las tres bases son una explicación propia.
