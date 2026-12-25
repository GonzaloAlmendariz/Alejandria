---
en: worked case, seasonal series before and after a change
simbolos: []
alias: [caso resuelto de una serie mensual, antes y después con estación del año, reclamos por trimestre, efecto de un cambio en una serie, comparar con el mismo mes]
preguntas: ["Los reclamos subieron después de lanzar la aplicación. ¿Fue por la aplicación?", "¿Me muestras una serie analizada completa?"]
respuesta: "Los reclamos subieron de un trimestre al otro después de lanzar una aplicación. Al comparar con lo que se esperaba en esa época, en realidad bajaron 14 %."
confunde:
  - [series-interrumpidas, "Ajusta una recta antes y otra después, con muchos periodos. Aquí hay pocos, y se compara con el mismo trimestre del año anterior."]
  - [pronostico-simple, "Mira hacia adelante. Aquí el pronóstico sirve para saber qué habría pasado sin el cambio."]
---
## La idea
**El pedido.** Una empresa de agua lanzó en julio una aplicación para reportar problemas. Los reclamos por teléfono pasaron de 462 a 468 por trimestre. El gerente dice que no sirvió.

**La comparación con el trimestre anterior está mal elegida.** El tercer trimestre siempre tiene más reclamos: es cuando se hacen las obras. Hay que preguntarse qué habría pasado sin la aplicación.

| Paso | Ficha |
|:--|:--|
| Dibujar la serie completa | [[grafico]] |
| Separar la época del año y la tendencia | [[descomposicion-serie]] |
| Calcular lo esperable sin el cambio | [[contrafactual]] |
| Ver cuánto se aparta normalmente un trimestre | [[error-pronostico]] |
| Buscar qué más cambió en esa fecha | [[quiebre-serie]] |

## Un ejemplo resuelto
Reclamos por teléfono, en datos inventados:

| Año | T1 | T2 | T3 | T4 |
|:--|--:|--:|--:|--:|
| 2024 | 400 | 440 | 520 | 480 |
| 2025 | 420 | 462 | **468** | **432** |

**1. Lo que crece por año.** Antes de la aplicación, el primer trimestre pasó de 400 a 420 y el segundo, de 440 a 462. Los dos subieron 5 %.

**2. Lo esperable en el tercero.** El mismo trimestre de 2024, más ese 5 %:
:::anota
$$\n{1}{520}\cdot\n{2}{1.05}=546\qquad\frac{\n{3}{468}}{546}-1=-14\ \%$$
1 arriba | el tercero de 2024
2 abajo | lo que venía creciendo
3 arriba | lo que ocurrió
:::

**3. El cuarto** da lo mismo: se esperaban 504 y hubo 432, un 14 % menos. En los dos trimestres juntos son 150 reclamos menos.

**4. ¿Es más de lo normal?** En años anteriores, este cálculo se equivocó como mucho en 4 %. Una caída de 14 % dos veces seguidas no parece casual.

**5. Lo que falta comprobar.** Si los reclamos se fueron a la aplicación, el total no bajó: solo cambió la vía. Hay que sumar los que llegan por la aplicación. También puede haber habido menos obras.

## Problemas
### Valor esperado
En diciembre del año pasado hubo 800 ventas. Este año las ventas vienen 10 % por encima del año anterior. ¿Cuántas se esperan en diciembre?
:::respuesta 880 0
Correcto.
:::
:::si 810
Sumaste 10 ventas. Es 10 %.
:::
:::si 720
Restaste el 10 %. Las ventas vienen subiendo.
:::
:::pista
$800\cdot1.10$.
:::
:::solución
Se esperan 880. Compararlas con las de noviembre no sirve: diciembre es distinto.
:::
### Cambio frente a lo esperado
Se esperaban 250 accidentes y hubo 200. ¿En qué porcentaje cambió? Escribe el signo.
:::respuesta -20 0 %
Correcto.
:::
:::si -25
Dividiste entre lo que ocurrió. La referencia es lo esperado.
:::
:::si -50
Esos son los accidentes, no el porcentaje.
:::
:::pista
$200/250-1$.
:::
:::solución
$0.8-1=-0.20$.
:::
### Reclamos en la aplicación
En el tercer trimestre llegaron 468 reclamos por teléfono y 90 por la aplicación. Se esperaban 546 en total. ¿Qué se concluye?
:::opciones
- Que los reclamos no bajaron: parte cambió de vía :: Correcto. Suman 558, casi lo esperado.
- Que bajaron 14 % :: Bajaron los del teléfono.
- Que la aplicación aumentó los problemas :: Hay 12 más que lo esperado, dentro de lo normal.
:::
:::pista
Suma las dos vías.
:::
:::solución
$468+90=558$. Eso puede ser un éxito si atender por la aplicación cuesta menos. La pregunta del pedido no era esa.
:::

## Cuándo no vale
- **Con un solo año de historia** no se sabe qué es de la época y qué es crecimiento.
- **Si el año de comparación fue raro,** el esperado sale mal. Se usa más de un año.
- **Dos trimestres son poco** para calcular un margen. Se dice cuánto falló el método antes.
- **Sin una zona de comparación,** cualquier otro cambio de la misma fecha se confunde con la aplicación: [[did]].

## En R
```r
a24 <- c(400, 440, 520, 480); a25 <- c(420, 462, 468, 432)
crece <- sum(a25[1:2]) / sum(a24[1:2]); crece            # 1.05
espera <- a24[3:4] * crece; espera                       # 546 504
round(100 * (a25[3:4] / espera - 1), 1); sum(espera - a25[3:4])   # -14.3 -14.3; 150
```

## Para el informe
"Desde el lanzamiento, los reclamos por teléfono fueron 14 % menos que lo esperable para esos trimestres. Subieron frente al trimestre anterior porque el tercero siempre tiene más. Falta sumar los que llegan por la aplicación."

## Dónde leerlo
La separación entre tendencia y época del año está en [[descomposicion-serie]], y el análisis con más periodos, en [[series-interrumpidas]]. Los datos de este caso son inventados.
