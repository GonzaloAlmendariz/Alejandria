---
en: rearranging a formula
simbolos: []
alias: [despejar una fórmula, despejar una variable, resolver una ecuación, cambiar de lado, rearranging formulas, solve for]
preguntas: ["¿Cómo saco la muestra de la fórmula del margen?", "¿Cuándo pasa algo dividiendo o restando?"]
respuesta: "Despejar es deshacer las cuentas en orden contrario. Lo que se hace a un lado del igual se hace también al otro, y al final la letra queda sola."
formula: |
  $$26\,000=\n{1}{8000}+\n{2}{45}\,n\;\Rightarrow\;n=\n{3}{400}$$
  1 abajo | primero se resta
  2 abajo | después se divide
  3 abajo | entrevistas que se pueden pagar
  lee | veintiséis mil es ocho mil más cuarenta y cinco por ene. Entonces ene es cuatrocientos.
figura: despejar
confunde:
  - [sistemas, "Allí hay varias incógnitas y varias ecuaciones a la vez. Aquí, una sola letra que se quiere dejar sola."]
  - [cuanta-gente, "Esa ficha usa la fórmula ya despejada. Aquí se ve cómo se llega a ella."]
---
## La idea
Una igualdad es una balanza. **Si se hace lo mismo a los dos lados, sigue en equilibrio.** Eso es todo. "Pasar al otro lado" es un atajo para decirlo, y los errores vienen de usar el atajo sin saber qué se hizo.

Para dejar sola una letra:
1. Se mira **qué se le hizo,** en orden. A $n$ primero se la multiplicó por 45 y después se le sumó 8000.
1. Se **deshace al revés:** primero se resta 8000, después se divide entre 45.

| Lo que se hizo | Lo que lo deshace |
|:--|:--|
| Sumar 8000 | Restar 8000 |
| Multiplicar por 45 | Dividir entre 45 |
| Raíz cuadrada | Elevar al cuadrado |
| Dividir entre $n$ | Multiplicar por $n$ |
| $e^x$ | $\ln x$ |

Es como vestirse: las medias van antes que los zapatos, y al desvestirse los zapatos salen primero.

## Un ejemplo resuelto
Con porcentajes cercanos a 50 %, el margen en puntos es $98/\sqrt n$. ¿Qué muestra da un margen de 3?

| Paso | Queda |
|:--|:--|
| La fórmula | $3=98/\sqrt n$ |
| Se multiplica por $\sqrt n$ | $3\sqrt n=98$ |
| Se divide entre 3 | $\sqrt n=32.7$ |
| Se eleva al cuadrado | $n=1067$ |

:::anota
$$n=\Bigl(\frac{\n{1}{98}}{\n{2}{3}}\Bigr)^{\n{3}{2}}=1067$$
1 arriba | margen con un solo caso
2 abajo | margen que se quiere
3 arriba | deshace la raíz
:::

**Se comprueba siempre volviendo a la fórmula original:** $98/\sqrt{1067}=3.0$. Cuesta diez segundos y encuentra casi todos los errores.

## Problemas
### Entrevistas con un presupuesto
Un estudio cuesta 12 000 soles fijos más 60 por entrevista. Hay 48 000. ¿Cuántas entrevistas se pueden pagar?
:::respuesta 600 0 entrevistas
Correcto.
:::
:::si 800
Dividiste todo entre 60 sin restar primero los costos fijos.
:::
:::si 1000
Sumaste los costos fijos en vez de restarlos.
:::
:::pista
Primero se resta 12 000.
:::
:::solución
$(48\,000-12\,000)/60=600$. Al volver: $12\,000+60\cdot600=48\,000$.
:::
### Muestra para dos puntos
El margen es $98/\sqrt n$. ¿Qué $n$ da un margen de 2 puntos?
:::respuesta 2401 1
Correcto.
:::
:::si 49
Ese es $\sqrt n$. Falta elevar al cuadrado.
:::
:::pista
$\sqrt n=98/2$.
:::
:::solución
$49^2=2401$.
:::
### Una cancelación dudosa
En $\dfrac{a+b}{a}$ alguien tacha las dos $a$ y escribe $b$. ¿Está bien?
:::opciones
- No: con $a=2$ y $b=6$ da 4, no 6 :: Correcto. Solo se cancela lo que multiplica a todo lo de arriba.
- Sí, porque la $a$ está arriba y abajo :: Arriba está sumando. Al dividir, afecta a los dos: $1+b/a$.
- Sí, si $a$ no es cero :: No depende de eso. Con números se ve que falla.
:::
:::pista
Prueba con números.
:::
:::solución
$\frac{a+b}a=1+\frac ba$. Ante la duda, dos números fáciles contestan enseguida.
:::

## Cuándo no vale
- **No se divide entre algo que puede ser cero.**
- **Al elevar al cuadrado puede aparecer una solución de más.** $x^2=9$ tiene dos: 3 y $-3$.
- **En una desigualdad,** multiplicar por un número negativo cambia el sentido: [[desigualdades]].
- **Algunas fórmulas no se dejan despejar.** La computadora prueba valores hasta acertar, como en la [[si-no|regresión logística]].

## En R
```r
(26000 - 8000) / 45      # 400
(98 / 3)^2               # 1067.111
98 / sqrt(1067)          # 3.000156
uniroot(function(n) 98 / sqrt(n) - 3, c(1, 1e5))$root    # cerca de 1067, probando valores
```

## Para el informe
"Con el presupuesto disponible se pueden hacer 600 entrevistas, lo que da un margen de 4 puntos."

## Dónde leerlo
Los doctores de matemática explican <a href="https://www.themathdoctors.org/?p=1136" target="_blank" rel="noreferrer">cómo despejar una fórmula y qué revisar en cada paso</a>. En inglés.
