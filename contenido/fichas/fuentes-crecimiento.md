---
en: growth accounting
simbolos: []
alias: [contabilidad del crecimiento, growth accounting, residuo de Solow, productividad total de los factores, PTF, TFP, capital y trabajo]
preguntas: ["¿Crecimos por invertir más o por trabajar mejor?", "¿Qué es la productividad total de los factores?"]
respuesta: "Al crecimiento se le resta lo que explican más máquinas y más trabajadores. Lo que sobra se llama productividad total, y es todo lo que no se pudo medir."
confunde:
  - [aporte-crecimiento, "Allí se reparte el crecimiento entre sectores. Aquí, entre lo que se usó para producir."]
  - [mediacion, "Tampoco es una prueba de causas. Es una cuenta que depende de sus supuestos."]
---
## La idea
Un país puede producir más porque tiene más máquinas, porque trabaja más gente, o porque hace mejor las cosas con lo mismo. Las dos primeras se miden. **La tercera se obtiene por descarte:**
:::anota
$$\n{1}{A}=g-\n{2}{\alpha}\,g_K-(1-\alpha)\,g_L$$
1 arriba | productividad total
2 abajo | parte del ingreso que va al capital
:::

- $g$, $g_K$ y $g_L$ son los crecimientos del producto, del capital y del trabajo.
- $\alpha$ suele estar entre 0.3 y 0.5. Se toma de cuánto del ingreso son ganancias y no sueldos.

**El sobrante no es "tecnología".** Es todo lo que quedó fuera: mejor organización, trabajadores más preparados, fábricas usadas a medias, y cualquier error al medir las máquinas. Un economista lo llamó la medida de nuestra ignorancia.

**Por trabajador** la cuenta es más corta: crecimiento por trabajador menos $\alpha$ por el crecimiento del capital por trabajador.

## Un ejemplo resuelto
Un país inventado creció 5 % al año. Su capital creció 6 % y su empleo, 2 %. La parte del capital es 0.4.
:::anota
$$5-\n{1}{0.4\cdot6}-\n{2}{0.6\cdot2}=1.4$$
1 abajo | máquinas: 2.4 puntos
2 arriba | trabajo: 1.2 puntos
:::

| Viene de | Puntos | Parte |
|:--|--:|--:|
| Más capital | 2.4 | 48 % |
| Más trabajo | 1.2 | 24 % |
| Lo que sobra | 1.4 | 28 % |

**Si $\alpha$ fuera 0.5,** el capital explicaría 3 puntos, el trabajo 1 y quedaría 1. La conclusión depende de un número que no se conoce con precisión. Conviene mostrar los dos.

## Problemas
### Productividad total
El producto creció 4 %, el capital 3 % y el empleo 1.5 %. La parte del capital es 0.4. ¿Cuántos puntos quedan para la productividad total?
:::respuesta 1.9 0.005 puntos
Correcto.
:::
:::si -0.5
Los crecimientos se multiplican por su parte antes de restar.
:::
:::pista
$4-1.2-0.9$.
:::
:::solución
$1.9$ puntos, casi la mitad del crecimiento.
:::
### Cuenta por trabajador
El producto por trabajador creció 2 % y el capital por trabajador, 3 %. La parte del capital es 0.4. ¿Qué porcentaje del crecimiento queda sin explicar?
:::respuesta 40 0.5 %
Correcto.
:::
:::si 60
Esa es la parte que explica el capital.
:::
:::pista
El capital explica $0.4\cdot3=1.2$ puntos de los 2.
:::
:::solución
Quedan $0.8$ de 2 puntos: 40 %.
:::
### Lectura del sobrante
En una recesión, el sobrante cae 4 puntos. ¿El país olvidó cómo producir?
:::opciones
- No; las fábricas siguieron ahí y se usaron menos, y la cuenta lo toma como productividad :: Correcto. El capital se mide por lo que existe, no por lo que se usa.
- Sí, la tecnología retrocedió :: En un año es muy poco creíble.
- Sí, los trabajadores se esforzaron menos :: Puede haber algo de eso, y la cuenta no lo distingue.
:::
:::pista
¿Se mide cuánto se usan las máquinas?
:::
:::solución
Por eso se mira en periodos largos, de cinco o diez años.
:::

## Cuándo no vale
- **No dice por qué creció.** Si la productividad atrae inversión, parte de lo que se anota como capital viene de ella.
- **Medir el capital es difícil.** Se suma la inversión de décadas y se supone cuánto se gasta cada año.
- **Usar la parte del ingreso como $\alpha$** supone mercados competitivos.

## En R
```r
f <- function(g, k, l, a) c(capital = a * k, trabajo = (1 - a) * l, sobra = g - a * k - (1 - a) * l)
f(5, 6, 2, .4); f(5, 6, 2, .5); f(4, 3, 1.5, .4)
```

## Para el informe
"Del crecimiento de 5 % anual, cerca de la mitad corresponde a mayor inversión. Entre 1 y 1.4 puntos no se explican por capital ni empleo."

## Dónde leerlo
Unas <a href="https://eml.berkeley.edu/~jsteinsson/teaching/GrowthAccounting.pdf" target="_blank" rel="noreferrer">notas de clase de Jón Steinsson</a> desarrollan la cuenta y discuten por qué no es una explicación causal. En inglés.
