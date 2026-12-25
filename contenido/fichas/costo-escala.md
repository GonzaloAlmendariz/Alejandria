---
en: six-tenths rule, economies of scale
simbolos: ["C", "k"]
alias: [economías de escala, six-tenths rule, regla de los seis décimos, costo según tamaño, exponente de escala, planta más grande]
preguntas: ["¿Cuánto cuesta una planta del doble de tamaño?", "¿Por qué lo grande sale más barato por unidad?"]
respuesta: "Una planta del doble de tamaño no cuesta el doble. En muchas instalaciones cuesta cerca de 1.5 veces, así que cada unidad sale más barata."
formula: |
  $$\text{costo nuevo}=\n{1}{C}\cdot\n{2}{k}^{\n{3}{0.6}}$$
  1 abajo | costo de una planta conocida
  2 abajo | cuántas veces más grande es la nueva
  3 arriba | la regla de los seis décimos
  lee | el costo nuevo es el conocido, por las veces que crece el tamaño elevado a seis décimos.
figura: costo-escala
confunde:
  - [costo-anual, "Compara equipos que duran distinto. Aquí duran igual y cambia el tamaño."]
  - [escala, "**\"Si una planta grande abarata, un programa grande también.\"** Es falso como regla. Al ampliar un programa social suele bajar la calidad y subir lo que cuesta llegar a cada familia."]
---
## La idea
Un tanque con el doble de capacidad no usa el doble de metal: el volumen crece más rápido que las paredes. Tampoco necesita dos operadores ni dos cercos. **Por eso el costo sube menos que el tamaño.**

La regla resume eso para plantas de agua, fábricas y equipos parecidos. $C$ es lo que costó una conocida y $k$, cuántas veces más grande es la que se piensa hacer.

El 0.6 viene de la industria química y es un punto de partida. Con 1 no habría ventaja por tamaño. Si hay datos del propio tipo de obra, se usa el suyo.

| Tamaño | Costo total | Costo por unidad |
|:--|--:|--:|
| El doble | 1.52 veces | 24 % menos |
| El triple | 1.93 veces | 36 % menos |
| Cinco veces | 2.63 veces | 47 % menos |

**Cuidado con lo que rodea a la planta.** Una sola, más grande, queda más lejos de todos. Las tuberías y el transporte pueden comerse el ahorro.

## Un ejemplo resuelto
Datos inventados. Una planta para 1000 conexiones costó 2 millones. ¿Cuánto costaría para 3000?
:::anota
$$\n{1}{2}\cdot\n{2}{3}^{\n{3}{0.6}}=3.87$$
1 abajo | millones, la conocida
2 abajo | tres veces más grande
3 arriba | la regla
:::
Son 3.87 millones y no 6. Por conexión baja de 2000 a 1290 soles.

## Problemas
### Planta del doble
Una planta costó 5 millones. Con $2^{0.6}=1.52$, ¿cuántos millones costaría una del doble de tamaño?
:::respuesta 7.6
Correcto.
:::
:::si 10
Supusiste que el costo crece igual que el tamaño.
:::
:::si 6
Multiplicaste por 2 y por 0.6. El 0.6 es un exponente.
:::
:::pista
5 por 1.52.
:::
:::solución
$5\cdot1.52=7.6$.
:::
### Costo por unidad
Con el doble de tamaño el costo se multiplica por 1.52. ¿Cuánto por ciento baja el costo de cada unidad?
:::respuesta 24
Correcto.
:::
:::si 52
Es lo que sube el costo total.
:::
:::si 76
Es lo que queda. Piden cuánto baja.
:::
:::pista
1.52 entre 2.
:::
:::solución
$1-1.52/2=0.24$.
:::
### Planta grande y medio vacía
Se construye para 3000 conexiones porque sale más barata por unidad. En diez años hay 1200. ¿Qué pasó con el ahorro?
:::opciones
- Desapareció: cada conexión usada costó más que en una planta chica :: Correcto. La ventaja existe solo si se llena.
- Sigue ahí, porque la planta costó menos por unidad :: Por unidad construida, no por unidad usada.
- Se verá cuando se llene :: Puede tardar treinta años, y el dinero ya se gastó.
:::
:::pista
3.87 millones entre 1200, y compáralo con 2 millones entre 1000.
:::
:::solución
La primera. Salen 3222 soles por conexión en vez de 2000.
:::

## Cuándo no vale
- **Para tamaños muy distintos.** De una planta chica a una veinte veces mayor cambia la tecnología.
- **Para comparar años distintos,** primero se quita la inflación.
- **Para un presupuesto final.** Es una primera cifra, con un error grande.

## Para el informe
:::anota
"Una planta de 3000 conexiones costaría cerca de 3.9 millones, {1:estimada a partir de una de 1000 con la regla de los seis décimos}. {2:Sirve para comparar tamaños, no para contratar}."
1 arriba | de dónde sale
2 abajo | qué tan firme es
:::

## Dónde leerlo
- FAO, <a href="https://www.fao.org/4/v9922e/V9922E08.htm" target="_blank" rel="noreferrer">costos de tratamiento de aguas residuales</a>, en inglés. La regla, de dónde viene y para qué tamaño sirve.
