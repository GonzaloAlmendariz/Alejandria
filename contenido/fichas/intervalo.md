---
en: confidence interval
simbolos: [IC, CI, z]
alias: [nivel de confianza, rango de confianza, "1.96"]
preguntas: ["¿Cómo explico el 95 % de confianza?", "¿Entre qué valores está el resultado real?"]
respuesta: Es un rango calculado con un método que contiene el valor real en unas 95 de cada 100 muestras.
formula: |
  $$\n{1}{\bar y}{\n{2}{\pm}} \n{3}{z}\cdot\n{4}{\operatorname{SE}(\bar y)}$$
  1 arriba | el promedio de tu muestra
  2 abajo | hacia los dos lados
  3 arriba | cuánta confianza quieres: 1.96 para 95 %
  4 abajo | cuánto suele fallar un promedio
  lee | el promedio, más y menos $z$ veces su error estándar.
figura: redes
calculadora: intervalo
confunde:
  - [error-estandar, "**\"Hay 95 % de probabilidad de que el valor real esté entre 49 y 55.\"** Es falso una vez calculado el intervalo: contiene el valor real o no lo contiene. El 95 % cuenta en cuántas muestras acierta el método. El intervalo suma y resta unas dos veces el error estándar."]
---
## La idea
Imagina que lanzas una red alrededor de tu promedio. El valor real está quieto en algún sitio que no ves. Unas redes lo contienen y otras no. Con 95 % de confianza, si repitieras la encuesta muchas veces, unas 95 de cada 100 redes lo contendrían.

El ancho sale de la montaña de promedios. Si tiene forma de campana, el 95 % de las muestras cae a menos de 1.96 errores estándar del valor real. Y si tu promedio está a menos de 1.96 errores estándar del valor real, el valor real está a menos de 1.96 errores estándar de tu promedio:
:::anota
$$P\bigl(\n{1}{|\bar y-\bar y_{\mathcal U}|}\le\n{2}{1.96\operatorname{SE}}\bigr)\approx\n{3}{0.95}$$
1 arriba | a qué distancia cayó tu promedio del real
2 abajo | lo que alcanza la red
3 arriba | 95 de cada 100 muestras
lee | la probabilidad de que tu promedio caiga a menos de 1.96 errores estándar del real es casi 95 %.
:::
El número que multiplica se llama $z$. Es 1.645 para 90 %, 1.96 para 95 % y 2.576 para 99 %. Más confianza pide una red más ancha.

**El 95 % describe al método.** El valor real está quieto. Lo que cambia de una muestra a otra es la red. En las cuatro casas el promedio real es 5, y estas son todas las redes posibles con dos casas:

| Muestra | Red | Contiene el 5 |
|:--|:--|:--|
| A y B | 1.6 a 4.4 | No |
| A y C | 1.2 a 6.8 | Sí |
| A y D | 0.8 a 9.2 | Sí |
| B y C | 3.6 a 6.4 | Sí |
| B y D | 3.2 a 8.8 | Sí |
| C y D | 5.6 a 8.4 | No |

Cada una acierta o falla, y el porcentaje sale de contarlas: aquí son 4 de 6. Queda lejos del 95 % porque con dos casas el 1.96 se queda corto. La red de tu informe también acertó o falló, y no tienes cómo saberlo.

## Un ejemplo resuelto
En 400 hogares sorteados, el agua cuesta en promedio 52 soles al mes, con error estándar de 1.5.
:::anota
$$\n{1}{52}\pm\n{2}{1.96\cdot1.5}=52\pm2.94\;\Rightarrow\;\n{3}{(49.1,\;54.9)}$$
1 arriba | soles, en tus 400 hogares
2 abajo | el largo de la red a cada lado
3 arriba | desde dónde hasta dónde
:::
Con 99 % el margen sube a $2.576\cdot1.5=3.86$ y el intervalo va de 48.1 a 55.9.

:::repite
- Promedio | 52 | 30 | 18 | 75
- Error estándar | 1.5 | 2 | 0.8 | 2.5
- Margen al 95 % :: 1.96 por el error estándar | 2.94 | 3.92 | 1.57 | [4.9]
- Desde :: el promedio menos el margen | 49.1 | 26.1 | [16.4] | [70.1]
- Hasta :: el promedio más el margen | 54.9 | [33.9] | [19.6] | [79.9]
si Desde | 50.50 | 28.0 | 17.20 | 72.50 | Restaste un solo error estándar. Van 1.96.
si Hasta | 53.50 | 32.0 | 18.80 | 77.50 | Sumaste un solo error estándar. Van 1.96.
:::

## Problemas
### Límite superior
Un promedio de 40 con error estándar de 2.5. ¿Hasta dónde llega por arriba el intervalo del 95 %?
:::respuesta 44.9 0.05
Correcto.
:::
:::si 42.5
Sumaste un solo error estándar. Para 95 % son 1.96.
:::
:::si 35.1
Ese es el límite de abajo.
:::
:::si 46.44
Usaste el 2.576 del 99 %.
:::
:::pista
Suma 1.96 veces el error estándar.
:::
:::solución
:::anota
$$40+\n{1}{1.96}\cdot\n{2}{2.5}=44.9$$
1 arriba | para 95 % de confianza
2 abajo | un error estándar
:::
:::
### Interpretación del 95 %
Tu intervalo del 95 % para el gasto promedio va de 49 a 55 soles.
:::opciones
- El método que usamos acierta en unas 95 de cada 100 muestras :: Correcto. El porcentaje describe al método.
- Hay 95 % de probabilidad de que el promedio real esté entre 49 y 55 :: Es la lectura más común y no es esta. El promedio real está quieto, y este intervalo ya lo contiene o no.
- El 95 % de los hogares gasta entre 49 y 55 soles :: Eso habla de hogares. El intervalo habla del promedio.
:::
:::pista
¿Qué cambia de una muestra a otra: el valor real o el intervalo?
:::
:::solución
La primera. Para poder decir que hay 95 % de probabilidad hace falta otro marco, el de [[conjugados|un intervalo bayesiano]], que parte de otros supuestos.
:::
### Ancho con 99 % de confianza
¿Por cuánto se multiplica el ancho al pasar de 95 % a 99 % con los mismos datos?
:::respuesta 1.314 0.006
Correcto: 31 % más ancho.
:::
:::si 1.042
Dividiste 99 entre 95. Se comparan los z.
:::
:::pista
Lo único que cambia es $z$.
:::
:::solución
:::anota
$$\frac{\n{1}{2.576}}{\n{2}{1.96}}=1.314$$
1 arriba | el $z$ de 99 %
2 abajo | el $z$ de 95 %
:::
:::

## Cuándo no vale
- **Con muestras chicas** el 1.96 se queda corto y se usa la t: [[t-no-z|distribución t]].
- **Con proporciones muy cercanas a 0 o a 100 %** la forma de campana deja de servir y el intervalo puede dar valores imposibles. Se usa el [[wilson|intervalo de Wilson]].
- **Para una sola persona** es demasiado angosto. Ahí va el [[prediccion|intervalo de predicción]].
- **Si la muestra está mal elegida,** todos los intervalos quedan lejos del valor real. El intervalo mide el azar del sorteo y no los demás errores.
- **Para comparar dos grupos** no basta con ver si sus intervalos se cruzan: [[intervalos-cruzados]].

## En R
```r
m <- 52; ee <- 1.5
m + c(-1, 1) * qnorm(0.975) * ee   # 49.06005 54.93995
```

## Para el informe
:::anota
"El gasto promedio es de {1:52 soles} ({2:IC 95 %: 49.1 a 54.9})."
1 arriba | lo que encontraste
2 abajo | hasta dónde puede estar equivocado
:::

## Dónde leerlo
@lohr(2.5), que construye los intervalos a partir de todas las muestras posibles.
