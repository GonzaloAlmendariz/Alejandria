---
en: Welch two-sample t test
simbolos: ["t", "ν", "s₁²/n₁"]
alias: [comparación de dos medias, prueba t para dos muestras, t de Welch, prueba de Welch, t de Student para dos grupos, diferencia de medias, t test]
preguntas: ["¿La diferencia entre dos grupos es real o es azar?", "¿Tengo que revisar si las varianzas son iguales?"]
respuesta: "Para comparar dos promedios se calcula su diferencia y el error de esa diferencia. Con la versión de Welch cada grupo conserva su propia varianza."
formula: |
  $$t=\frac{\n{1}{\bar y_1-\bar y_2}}{\sqrt{\n{2}{\dfrac{s_1^2}{n_1}}+\n{3}{\dfrac{s_2^2}{n_2}}}}$$
  1 arriba | la diferencia observada
  2 abajo | lo que aporta el grupo 1 al error
  3 abajo | lo que aporta el grupo 2
  lee | t es la diferencia de los dos promedios, entre la raíz de la suma de sus errores al cuadrado.
figura: dos-medias
calculadora: dos-medias
apuesta:
  p: "Dos grupos tienen la misma media. El de 25 personas varía cuatro veces más que el de 100. La prueba t clásica, que junta las varianzas, ¿cada cuánto ve una diferencia que no existe?"
  o: ["Cerca de 28 de cada 100", "5 de cada 100", "Cerca de 10 de cada 100"]
  x: "Al juntar las varianzas, el error sale casi a la mitad del real. La de Welch se queda cerca de 5."
confunde:
  - [intervalo, "**\"Los dos intervalos se tocan, así que no hay diferencia.\"** Es falso. El error de la diferencia es menor que la suma de los dos errores. Hay que calcular el intervalo de la diferencia."]
  - [t-no-z, "La otra ficha explica por qué se usa la t. Aquí el problema nuevo es que hay dos varianzas."]
  - [pareadas, "Si son las mismas personas medidas dos veces, no son dos grupos. Se comparan los cambios."]
---
## Notación
En las cuatro casas: A y B gastan 2 y 4 soles, y no tienen el programa. C y D gastan 6 y 8, y sí lo tienen. El programa es el grupo 1.
- $\bar y_1,\;\bar y_2$ | **Los dos promedios.** | $7$ y $3$
- $s_1^2,\;s_2^2$ | **Las dos varianzas,** cada una con los casos de su grupo. | $2$ y $2$
- $n_1,\;n_2$ | **Los casos de cada grupo.** | $2$ y $2$
- $\text{EE}$ | **El error estándar de la diferencia.** | $1.41$
- $t$ | **La diferencia, medida en errores estándar.** | $2.83$
- $\nu$ | **Los grados de libertad.** Se lee "nu". Dicen qué curva t usar. | $2$
- $s_p^2$ | **La varianza conjunta** de la prueba clásica: junta los dos grupos en una sola. | $2$

### Símbolos de fichas anteriores
- $\mu_1,\;\mu_2$ | **Las medias reales** de los dos grupos. |
- $\sigma_1^2,\;\sigma_2^2$ | **Las varianzas reales.** |
- $V(\,\cdot\,)$ | **Cuánto cambia** un resultado de una muestra a otra. |

## Definición y supuestos
El intervalo de la diferencia al 95 % es:
:::anota
$$(\bar y_1-\bar y_2)\ \pm\ \n{1}{t_{\nu}}\cdot\n{2}{\text{EE}}$$
1 abajo | cerca de 2, salvo con muy pocos casos
2 arriba | el error de la diferencia
:::

Se supone que:
1. Los dos grupos son independientes: nadie está en los dos, y elegir a uno no influye en el otro.
1. Dentro de cada grupo, las personas también son independientes.
1. Los promedios se acercan a una normal. Con grupos de 30 o más y sin valores extremos, suele alcanzar.

No se supone que las varianzas sean iguales. La prueba clásica, llamada de Student, sí lo hace.

## Teorema
### a. Error de la diferencia
:::anota
$$V(\bar y_1-\bar y_2)=\n{1}{\frac{\sigma_1^2}{n_1}}+\n{2}{\frac{\sigma_2^2}{n_2}}$$
1 arriba | lo que puede fallar el primero
2 abajo | lo que puede fallar el segundo: se suma
:::
### b. Grados de libertad
:::anota
$$\nu\approx\frac{\n{1}{(a+b)^2}}{\n{2}{\dfrac{a^2}{n_1-1}+\dfrac{b^2}{n_2-1}}}$$
1 arriba | $a=s_1^2/n_1$ y $b=s_2^2/n_2$
2 abajo | manda el grupo que más error aporta
:::
### c. Efecto de juntar las varianzas
:::anota
$$\text{EE}^2_{\text{clásico}}\approx\n{1}{\frac{\sigma_1^2}{n_2}}+\n{2}{\frac{\sigma_2^2}{n_1}}$$
1 abajo | la varianza de uno, entre los casos del otro
2 arriba | y al revés
:::

## Demostración
**El plan.** El error de la diferencia sale de sumar dos varianzas. Al estimarlo aparece un número que también varía, y (b) busca la chi cuadrado que varía igual. Para (c) se escribe la varianza conjunta con muchos casos y se simplifica: los tamaños quedan cruzados.

### 1. Varianza de una resta
Los dos promedios son independientes. La varianza de la resta es la suma:
:::anota
$$V(\bar y_1-\bar y_2)=V(\bar y_1)\n{1}{+}V(\bar y_2)=\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}$$
1 arriba | más, aunque sea una resta
:::

**Queda probado (a).**
:::usa covarianza b
Con independencia, la covarianza es cero y las varianzas se suman.
:::
:::casas
$2/2+2/2=2$. El error estándar es $\sqrt2=1.41$.
:::
### 2. Grados de libertad que imitan al error
Con datos normales, $s^2$ con $n-1$ grados de libertad tiene varianza $2\sigma^4/(n-1)$. Entonces la varianza de $a+b$ es la suma de la izquierda. Una sola chi cuadrado con $\nu$ grados y el mismo promedio tendría la de la derecha:
:::anota
$$\n{1}{\frac{2a^2}{n_1-1}+\frac{2b^2}{n_2-1}}=\n{2}{\frac{2(a+b)^2}{\nu}}$$
1 abajo | lo que varía el error estimado
2 arriba | lo que variaría con $\nu$ grados de libertad
:::

Al despejar $\nu$ sale (b). Es una aproximación, y es muy buena. **Queda probado (b).**
:::usa ji-t-f ficha
Una chi cuadrado con $\nu$ grados de libertad tiene varianza $2\nu$.
:::
:::casas
$a=b=1$: $\nu=(1+1)^2/(1+1)=2$.
:::
### 3. Los tamaños cruzados
Con muchos casos, la varianza conjunta es el promedio de las dos, según cuántos casos tiene cada grupo. Al multiplicarla por $\tfrac1{n_1}+\tfrac1{n_2}$:
:::anota
$$\n{1}{\frac{n_1\sigma_1^2+n_2\sigma_2^2}{n_1+n_2}}\cdot\n{2}{\frac{n_1+n_2}{n_1n_2}}=\frac{\sigma_1^2}{n_2}+\frac{\sigma_2^2}{n_1}$$
1 abajo | la varianza conjunta
2 arriba | es $\tfrac1{n_1}+\tfrac1{n_2}$
:::

**Queda probado (c).** Si $n_1=n_2$, los cruces no importan y las dos pruebas dan el mismo error. Si el grupo chico es el que más varía, su varianza se divide entre el tamaño del grande, y el error sale demasiado chico.
:::cuenta Con 25 y 100 casos
Desviaciones 20 y 5. Real: $400/25+25/100=16.25$. Clásico: $400/100+25/25=5$. El error clásico es 2.24 y el real, 4.03.
:::

## Un ejemplo resuelto
Un programa de capacitación se compara con un grupo sin programa:

| | Casos | Promedio | Desviación |
|:--|--:|--:|--:|
| Con programa | 40 | 62 | 10 |
| Sin programa | 60 | 57 | 14 |

:::anota
$$\text{EE}=\sqrt{\n{1}{\frac{100}{40}}+\n{2}{\frac{196}{60}}}=\sqrt{2.50+3.27}=2.40$$
1 abajo | con programa
2 arriba | sin programa, que varía más
:::

**La diferencia** es 5 puntos y $t=5/2.40=2.08$. Con 97 grados de libertad, el intervalo es $5\pm1.98\cdot2.40$: de 0.2 a 9.8 puntos.

La diferencia es difícil de atribuir al azar. Su tamaño, en cambio, se conoce mal: puede ser casi nada o casi 10. Que se deba al programa depende de cómo se formaron los grupos, no de esta cuenta.

## Problemas
### Error de la diferencia
Un grupo de 36 personas tiene desviación 6 y otro de 64 tiene desviación 8. ¿Cuál es el error estándar de la diferencia de sus promedios?
:::respuesta 1.41
Correcto.
:::
:::si 2
Sumaste los dos errores estándar. Se suman sus cuadrados y al final va la raíz.
:::
:::si 0
Restaste. Aunque se restan los promedios, los errores se acumulan.
:::
:::pista
$36/36$ y $64/64$.
:::
:::solución
$\sqrt{6^2/36+8^2/64}=\sqrt{1+1}=1.41$.
:::
### Grupo chico con más variación
El grupo 1 tiene 25 casos y desviación 20. El grupo 2 tiene 100 casos y desviación 5. ¿Cuál es el error estándar de la diferencia, sin juntar varianzas?
:::respuesta 4.03
Correcto. Casi todo viene del grupo chico.
:::
:::si 2.24
Ese es el de la prueba clásica, con los tamaños cruzados. Aquí es casi la mitad del real.
:::
:::si 16.25
Esa es la varianza. Falta la raíz.
:::
:::pista
Cada varianza va con los casos de su propio grupo.
:::
:::solución
$\sqrt{400/25+25/100}=\sqrt{16.25}=4.03$.
:::
### Intervalos que se tocan
El promedio de un grupo tiene intervalo de 10 a 14 y el del otro, de 13 a 17. Las muestras son grandes e independientes. ¿Hay una diferencia significativa al 5 %?
:::opciones
- Sí: el intervalo de la diferencia va de 0.2 a 5.8 :: Correcto. Cada margen es 2, y el de la diferencia es la raíz de 8, no 4.
- No, porque los intervalos comparten valores :: Comparar a ojo suma los dos márgenes. El de la diferencia es menor.
- No se puede saber sin los datos :: De cada intervalo salen el promedio y el error. Alcanza.
:::
:::pista
Los márgenes se suman al cuadrado.
:::
:::solución
La diferencia es 3 y su margen, $\sqrt{2^2+2^2}=2.83$. El intervalo va de 0.17 a 5.83 y no incluye el cero. Que dos intervalos no se toquen asegura una diferencia. Que se toquen un poco no la descarta.
:::
### Prueba previa de varianzas
Un analista prueba primero si las varianzas son iguales. Si la prueba no sale significativa, usa la t clásica; si sale, usa la de Welch. ¿Qué conviene?
:::opciones
- Usar Welch siempre, sin prueba previa :: Correcto. Con pocos casos, la prueba previa casi nunca detecta varianzas distintas, y deja pasar justo los casos peligrosos.
- Seguir así, porque revisa el supuesto :: No salir significativa no quiere decir que las varianzas sean iguales.
- Usar la clásica siempre, porque es más exacta :: Lo es solo si las varianzas son iguales, y entonces Welch pierde casi nada.
:::
:::pista
¿Qué se pierde con Welch si las varianzas son iguales?
:::
:::solución
Si son iguales, las dos dan casi lo mismo. Si no lo son, solo Welch mantiene el 5 % de falsos positivos. Es lo que hace `t.test` en R si no se le pide otra cosa.
:::
### Reparto de los casos
Los dos grupos tienen la misma desviación y hay $N$ casos en total. Demuestra que el error de la diferencia es el menor cuando cada grupo tiene $N/2$.
:::pista
$\tfrac1{n_1}+\tfrac1{n_2}=\tfrac{N}{n_1n_2}$.
:::
:::solución
La varianza es $\sigma^2N/(n_1n_2)$. Con $n_1=\tfrac N2+d$ y $n_2=\tfrac N2-d$, el producto es $\tfrac{N^2}4-d^2$, que es mayor cuando $d=0$. Alejarse un poco casi no cuesta: con 60 y 40, la varianza sube 4 %.
:::

## Cuándo no vale
- **En una encuesta con conglomerados o pesos,** el error se calcula con el diseño. La misma comparación se hace con `svyttest`.
- **Si las personas de los dos grupos están relacionadas** (parejas, hermanos, antes y después), van los datos [[pareadas|pareados]].
- **Con pocos casos y datos muy asimétricos,** el promedio todavía no es normal. Compara también con una [[permutacion|prueba de permutación]] o en logaritmos.
- **Si hay más de dos grupos,** hacer todas las comparaciones de a dos multiplica los falsos positivos: [[anova|análisis de varianza]].
- **Un valor extremo ensancha todo el margen.** Compara también con [[comparar-recortadas|medias recortadas]].

## En R
```r
a <- 100 / 40; b <- 196 / 60
ee <- sqrt(a + b); gl <- (a + b)^2 / (a^2 / 39 + b^2 / 59)
c(ee, 5 / ee, gl)                                  # 2.40 2.08 97.5
5 + c(-1, 1) * qt(0.975, gl) * ee                  # 0.23 9.77
# con los datos: t.test(puntaje ~ grupo, data = base)
# con el diseño: survey::svyttest(puntaje ~ grupo, diseno)
```

## Para el informe
:::anota
"Con programa, el puntaje fue {1:5.0 puntos mayor} ({2:IC 95 %: 0.2 a 9.8}; t de Welch, $p=0.04$)."
1 arriba | la diferencia, en la unidad original
2 abajo | incluye efectos muy chicos
:::

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inference-two-means" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 20, en inglés. Sobre por qué no hacer la prueba previa de varianzas: <a href="https://scispace.com/pdf/why-psychologists-should-by-default-use-welch-s-t-test-16csan7eqk.pdf" target="_blank" rel="noreferrer">Delacre, Lakens y Leys (2017)</a>, de acceso libre.

## Explícalo sin mirar
1. Por qué los errores se suman si los promedios se restan.
1. Cuándo se equivoca la prueba clásica y hacia qué lado.
1. Por qué dos intervalos que se tocan no descartan una diferencia.
1. Por qué no conviene probar antes si las varianzas son iguales.
:::modelo Cuándo se equivoca la prueba clásica y hacia qué lado.
La prueba clásica junta las dos varianzas en una. Si los grupos tienen el mismo tamaño, no pasa nada. Si uno es más chico y además varía más, su varianza queda mezclada con la del grande, que es menor. El error sale demasiado chico y se ven diferencias que no existen. Si el chico es el que varía menos, pasa lo contrario: se pierden diferencias reales.
- Importa la combinación de tamaño y variación.
- Grupo chico y muy variable: demasiados falsos positivos.
- Grupo grande y muy variable: se pierde poder.
falta | Decir que se equivoca siempre que las varianzas son distintas.
:::
