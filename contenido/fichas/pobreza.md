---
en: poverty measures, FGT indices
simbolos: ["P₀", "P₁", "P₂", z]
alias: [pobreza monetaria, incidencia de pobreza, brecha de pobreza, severidad de la pobreza, línea de pobreza, foster greer thorbecke, fgt, headcount, poverty gap, pobreza extrema]
preguntas: ["¿Cómo se mide la pobreza monetaria?", "¿Qué diferencia hay entre incidencia, brecha y severidad?", "¿Cuánto costaría sacar a todos de la pobreza?"]
respuesta: "La incidencia dice cuántas personas gastan menos que la línea. La brecha dice cuánto les falta. La severidad da más peso a quienes les falta más."
formula: |
  $$\n{1}{P_\alpha}=\frac1N\n{2}{\sum_{i\,\text{pobre}}}\Bigl(\n{3}{\frac{z-y_i}{z}}\Bigr)^{\n{4}{\alpha}}$$
  1 abajo | el índice de pobreza
  2 arriba | solo quienes están bajo la línea
  3 abajo | qué parte de la línea le falta
  4 arriba | 0 cuenta personas, 1 suma lo que falta, 2 castiga lo lejano
  lee | por cada persona pobre, la parte de la línea que le falta, elevada a alfa; sumado y dividido entre toda la población.
figura: pobreza
apuesta:
  p: "Le das dinero a la persona más pobre y todavía queda bajo la línea. ¿Qué pasa con la incidencia?"
  o: ["Queda igual", "Baja un poco", "Sube"]
  x: "La incidencia solo cuenta quién está debajo, y esa persona sigue debajo. La brecha y la severidad sí bajan."
confunde:
  - [gini, "**\"Si baja la pobreza, baja la desigualdad.\"** Es falso como regla. Si todos ganan 10 % más, la pobreza baja y el Gini queda igual. La pobreza mira a quienes están bajo una línea. El Gini mira cómo se reparte todo."]
---
## Notación
Cuatro casas de una persona gastan 2, 4, 6 y 8 soles por día. La línea es 5.

- $z$ | **La línea de pobreza:** lo que cuesta vivir con lo mínimo. | 5
- $y_i$ | **El gasto por persona** en el hogar de $i$. | $2,4,6,8$
- $N$ | **Personas en total,** pobres o no. | 4
- $q$ | **Personas pobres:** gastan menos que la línea. | 2
- $g_i$ | **La brecha de $i$:** la parte de la línea que le falta. Vale 0 si no es pobre. | $0.6,\;0.2,\;0,\;0$
- $\alpha$ | **Alfa,** el exponente: 0, 1 o 2. |
- $P_0$ | **Incidencia:** parte de las personas que es pobre. | $0.50$
- $P_1$ | **Brecha:** promedio de las $g_i$, con los ceros. | $0.20$
- $P_2$ | **Severidad:** promedio de las $g_i$ al cuadrado. | $0.10$
- $W_k$ | **Parte de la población** que vive en la zona $k$. |
- $P_{\alpha k}$ | **El índice dentro de la zona $k$.** |

:::anota
$$P_1=\frac{\n{1}{0.6}+\n{2}{0.2}+\n{3}{0+0}}{4}=0.20$$
1 arriba | a la casa A le faltan 3 de 5
2 abajo | a la B, 1 de 5
3 arriba | quienes no son pobres también entran en el promedio
:::

## Definición y supuestos
**El gasto por persona** es el del hogar dividido entre sus miembros, y todos en la casa reciben el mismo. Muchos países usan gasto y no ingreso, porque cambia menos de un mes a otro y se declara mejor.

**La línea** suele calcularse por costo de necesidades básicas: el precio de una canasta de alimentos que cubre las calorías necesarias, más lo que gastan en lo demás los hogares que apenas llegan a esa canasta. Solo los alimentos dan la **línea extrema**. Según el INEI, en 2025 las líneas del Perú fueron 462 y 260 soles al mes por persona, y la incidencia, 25.7 %.

Se supone que:

- La línea es la misma para personas con el mismo costo de vida. Entre zonas cambia, porque los precios cambian.
- Los índices se calculan sobre **personas**. Cada hogar cuenta por su [[enaho|factor por sus miembros]].

## Teorema
### a. Suma por zonas
:::anota
$$P_\alpha=\sum_k\n{1}{W_k}\,\n{2}{P_{\alpha k}}$$
1 abajo | qué parte de la gente vive en la zona
2 arriba | el índice dentro de ella
:::
### b. Costo mínimo de cerrar la brecha
:::anota
$$\n{1}{N\,z\,P_1}=\n{2}{\sum_{i\,\text{pobre}}(z-y_i)}$$
1 arriba | personas, línea y brecha
2 abajo | todo lo que les falta, en soles
:::
### c. Error de una estimación
Con una muestra simple de $n$ personas,
:::anota
$$V(\hat P_\alpha)=\Bigl(1-\frac nN\Bigr)\frac{\n{1}{S^2_{g^\alpha}}}{n}$$
1 arriba | la varianza de las brechas elevadas a alfa, con los ceros
:::

## Demostración
**El plan.** Los tres índices son un promedio: a cada persona se le pone un número, que es 0 si no es pobre. De un promedio ya se sabe todo: se puede partir por grupos y se conoce su error.

### 1. El índice es un promedio
Pon a cada persona el número $g_i^\alpha$, y 0 a quien no es pobre. Entonces
:::anota
$$P_\alpha=\frac{\n{1}{\sum_{i=1}^Ng_i^\alpha}}{N}$$
1 arriba | suma a todos; los no pobres ponen 0
:::
:::cuenta En las cuatro casas
Con $\alpha=0$: $1,1,0,0$, promedio $0.50$. Con $\alpha=1$: $0.6,0.2,0,0$, promedio $0.20$. Con $\alpha=2$: $0.36,0.04,0,0$, promedio $0.10$.
:::
### 2. Se parte por zonas
Un promedio general es el promedio de los grupos, cada uno con su tamaño. **Queda probado (a).**
:::usa promedio-grupo
El promedio de todos es el de los grupos, pesado por cuánta gente hay en cada uno.
:::
:::cuenta En las cuatro casas
Zona 1, las casas A y C: brecha $(0.6+0)/2=0.3$. Zona 2, B y D: $(0.2+0)/2=0.1$. Cada zona es la mitad: $0.5\cdot0.3+0.5\cdot0.1=0.20$.
:::
### 3. De la brecha a los soles
Como $g_i=(z-y_i)/z$, multiplicar por $z$ devuelve soles, y multiplicar por $N$ quita el promedio:
:::anota
$$N\,z\,P_1=\sum_{i\,\text{pobre}}\n{1}{z\,g_i}=\sum_{i\,\text{pobre}}(z-y_i)$$
1 arriba | lo que le falta a $i$, en soles
:::
**Queda probado (b).**
:::cuenta En las cuatro casas
$4\cdot5\cdot0.20=4$ soles. A la casa A le faltan 3 y a la B, 1.
:::
### 4. Su error es el de un promedio
Como $\hat P_\alpha$ es el promedio de los $g_i^\alpha$ de la muestra, le toca la fórmula de siempre. **Queda probado (c).** Con estratos y conglomerados se usa la de [[ultimo|conglomerado último]], con esos mismos números.
:::usa error-estandar
El error del promedio sale de la varianza de los datos y del tamaño de la muestra.
:::
:::cuenta En las cuatro casas
Para la brecha, $S^2=0.24/3=0.08$. Con muestras de 2: $(1-\tfrac24)\cdot0.08/2=0.02$. Las seis muestras dan 0.4, 0.3, 0.3, 0.1, 0.1 y 0, y su varianza es esa.
:::

## Un ejemplo resuelto
Un distrito inventado tiene 10 000 personas y una línea de 450 soles al mes. El 70 % vive en zona urbana.

| Zona | Personas | Incidencia | Brecha |
|:--|:--|:--|:--|
| Urbana | 70 % | 20 % | 5 % |
| Rural | 30 % | 40 % | 14 % |

**En el distrito:** la incidencia es $0.7\cdot20+0.3\cdot40=26\,\%$ y la brecha, $0.7\cdot5+0.3\cdot14=7.7\,\%$.

**Costo mínimo por mes:**
:::anota
$$\n{1}{10\,000}\cdot450\cdot0.077=\n{2}{346\,500}$$
1 arriba | todas las personas, no solo las pobres
2 abajo | soles, si se supiera con exactitud cuánto le falta a cada uno
:::
Nadie lo sabe con esa exactitud, así que un programa real cuesta más.

**Zona donde pesa más el problema.** La rural pone el 46 % de los pobres ($0.12/0.26$) y el 55 % de la brecha ($0.042/0.077$). Si se reparte por número de pobres, le toca menos de lo que le falta.

## Problemas
### Brecha de cinco personas
La línea es 400. Cinco personas gastan 200, 300, 380, 500 y 900. ¿Cuánto vale la brecha de pobreza?
:::respuesta 16 %
Correcto.
:::
:::si 26.7
Dividiste entre las tres personas pobres. La brecha se promedia entre las cinco.
:::
:::si 60
Esa es la incidencia: tres de cinco.
:::
:::pista
A la primera le falta la mitad de la línea: 0.50.
:::
:::solución
$$\frac{0.50+0.25+0.05+0+0}{5}=0.16$$
:::
### Costo mínimo
En un centro poblado de 2000 personas la línea es 400 soles al mes, la incidencia es 40 % y la brecha, 15 %. ¿Cuántos soles al mes faltan en total?
:::respuesta 120000 soles
Correcto.
:::
:::si 320000
Usaste la incidencia. Eso sería dar la línea completa a cada persona pobre.
:::
:::si 48000
Multiplicaste también por la incidencia. La brecha ya promedia con toda la población.
:::
:::pista
$N\cdot z\cdot P_1$.
:::
:::solución
$$2000\cdot400\cdot0.15=120\,000$$
:::
### Parte de una región
En la región A vive el 30 % de la gente y su incidencia es 50 %. En la B vive el 70 % y su incidencia es 20 %. ¿Qué porcentaje de los pobres del país vive en A?
:::respuesta 51.7 % 0.1
Correcto.
:::
:::si 30
Esa es su parte de la población. Entre los pobres pesa más, porque su incidencia es mayor.
:::
:::si 71.4
Comparaste las dos incidencias sin mirar cuánta gente hay en cada región.
:::
:::pista
De cada 100 personas del país, 15 son pobres de A.
:::
:::solución
$$\frac{0.30\cdot50}{0.30\cdot50+0.70\cdot20}=\frac{15}{29}=51.7\,\%$$
:::
### Meta de reducción
Un programa tiene un presupuesto fijo y su única meta es bajar la incidencia. ¿A quién le conviene atender para cumplirla?
:::opciones
- A quienes están justo debajo de la línea :: Correcto. Con poco dinero cruzan. Los más pobres no mueven el indicador aunque mejoren. Por eso la meta debe incluir la brecha.
- A los más pobres, porque lo necesitan más :: Es lo que conviene a la gente. A esa meta no le sirve, porque seguirían debajo de la línea.
- A todos por igual :: Repartido entre todos, pocos cruzarían la línea.
:::
:::pista
¿Quién cruza la línea con menos soles?
:::
:::solución
La primera. Un indicador mal elegido empuja a dejar fuera a quien más lo necesita.
:::

## Cuándo no vale
- **La línea es una decisión.** Con mucha gente cerca, moverla un poco cambia mucho la incidencia. Se prueba con otra línea y se mira si las conclusiones siguen.
- **Dentro del hogar no se reparte por igual.** El gasto por persona no ve eso.
- **Al comparar años,** cada línea se ajusta por los precios de ese año. Si cambió la canasta o la pregunta, la serie se corta.
- **El margen también cuenta.** Una baja de 1 punto con un margen de 1.2 puede ser solo la muestra.
- **$P_2$ es difícil de explicar.** Sirve para ordenar regiones y no para un titular.
- **Al comparar años,** los montos se pasan antes a soles de una misma fecha: [[deflactar|montos en soles de un mismo año]].
- **El porcentaje de pobres no dice si son las mismas personas** de un año a otro. Eso se ve en la [[matriz-transicion]]. Por qué bajó o subió, en [[crecimiento-reparto]].

## En R
```r
y <- c(2, 4, 6, 8); z <- 5; g <- pmax(0, (z - y) / z)
c(P0 = mean(y < z), P1 = mean(g), P2 = mean(g^2))   # 0.5 0.2 0.1
# con la ENAHO: d declarado con FACTOR07 * MIEPERHO
# d <- update(d, g = pmax(0, 1 - gasto_pc / linea), pobre = gasto_pc < linea)
# svymean(~pobre + g + I(g^2), d)
```

## Para el informe
:::anota
"El {1:26 %} de las personas vive con menos que la línea de pobreza. En promedio, a la población {2:le falta el 7.7 % de la línea}."
1 arriba | incidencia, en personas
2 abajo | brecha: los no pobres cuentan como cero
:::

## Dónde leerlo
- <a href="https://webapps.ilo.org/wcmsp5/groups/public/---americas/---ro-lima/---sro-port_of_spain/documents/presentation/wcms_304851.pdf" target="_blank" rel="noreferrer">Haughton y Khandker, capítulo 4 del manual del Banco Mundial</a>, abierto y en inglés. Compara los índices y sus defectos.
- <a href="https://documents1.worldbank.org/curated/en/488081468157174849/pdf/483380PUB0Pove101OFFICIAL0USE0ONLY1.pdf" target="_blank" rel="noreferrer">El manual completo</a>, abierto y en inglés. El capítulo 2 explica por qué el gasto y no el ingreso.

## Explícalo sin mirar
1. Qué mira cada uno de los tres índices.
1. Por qué la brecha se divide entre toda la población.
1. Por qué los índices se pueden sumar por zonas.
1. Qué problema tiene una meta que solo usa la incidencia.
:::modelo Qué problema tiene una meta que solo usa la incidencia.
La incidencia solo cambia cuando alguien cruza la línea. Conviene entonces ayudar a quien le falta poco. Quien está muy abajo puede mejorar bastante y el indicador no lo nota.
- La incidencia cuenta personas, no cuánto les falta.
- Lo más barato es atender a quien está cerca de la línea.
- La brecha sí baja cuando mejora el más pobre.
falta | Decir que la incidencia no sirve. Sirve para saber cuántos son, y se acompaña con la brecha.
:::
