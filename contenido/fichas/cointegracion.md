---
en: cointegration, error correction
simbolos: []
alias: [cointegración, cointegration, series que se mueven juntas, corrección del error, error correction model, equilibrio de largo plazo, traspaso de precios]
preguntas: ["El precio en chacra y en el mercado se mueven juntos. ¿Cómo lo compruebo?", "Si la brecha se abre, ¿cuánto tarda en cerrarse?"]
respuesta: "Dos series pueden vagar sin rumbo y aun así no separarse. Entonces la diferencia entre ellas sí tiene un nivel al que vuelve."
confunde:
  - [paseo-azar, "Allí dos series sin relación parecen tenerla. Aquí la relación existe, y se nota en que la brecha no crece."]
  - [correlacion, "Dos series pueden tener correlación alta y alejarse para siempre."]
---
## La idea
Una persona pasea a su perro con correa. Cada uno camina a su antojo, y ninguno se aleja mucho del otro. El precio de la papa en la chacra y en el mercado funciona así: los dos suben y bajan sin un nivel fijo, y si se separan demasiado, los comerciantes compran donde está barata.

**Se comprueba mirando la brecha,** no las series:
1. Se ajusta una recta entre las dos.
1. Se prueba si lo que sobra vuelve siempre a cero. Si es un paseo al azar, no hay correa.

La prueba usa valores críticos más exigentes que los de siempre, porque la recta ya se eligió para que las diferencias fueran chicas.

**Después se mide la correa.** Cada mes se cierra una parte $a$ de la brecha:
:::anota
$$\text{brecha en }m\text{ meses}=\n{1}{\text{brecha}}\cdot(1-\n{2}{a})^m$$
1 arriba | la de hoy
2 abajo | parte que se cierra cada mes
:::

**Si las dos series tienen correa, usar solo los cambios desperdicia información:** cuando la brecha está abierta, se sabe hacia dónde se moverán.

## Un ejemplo resuelto
La papa cuesta normalmente 60 céntimos más en el mercado que en la chacra. Los datos son inventados. Una huelga sube la diferencia a 160, y se sabe que cada mes se cierra el 30 % de lo que sobra.

| Mes | 0 | 1 | 2 | 3 | 6 |
|:--|--:|--:|--:|--:|--:|
| Sobra | 100 | 70 | 49 | 34 | 12 |

:::anota
$$100\cdot(1-\n{1}{0.30})^3=34$$
1 arriba | lo que se cierra por mes
:::

**La mitad del golpe se va en menos de dos meses:** $\ln(0.5)/\ln(0.7)=1.9$.

## Problemas
### Brecha después de dos meses
La brecha está 20 céntimos sobre lo normal y cada mes se cierra la cuarta parte. ¿Cuánto sobra después de dos meses?
:::respuesta 11.25 0.01 céntimos
Correcto.
:::
:::si 10
Cada mes se cierra la cuarta parte de lo que queda, no de lo inicial.
:::
:::pista
$20\cdot0.75^2$.
:::
:::solución
$11.25$.
:::
### Tiempo para cerrar la mitad
Cada mes se cierra el 10 % de la brecha. ¿En cuántos meses se cierra la mitad?
:::respuesta 6.6 0.05 meses
Correcto.
:::
:::si 5
Serían cinco si se cerrara 10 % de la brecha inicial cada mes.
:::
:::pista
$0.9^m=0.5$.
:::
:::solución
$\ln(0.5)/\ln(0.9)=6.6$. Una correa tan floja dice que algo impide mover el producto.
:::
### Dos series con correlación alta
Dos precios tienen correlación de 0.95 en diez años, y la diferencia entre ellos creció sin parar. ¿Tienen correa?
:::opciones
- No, porque la brecha no vuelve a un nivel :: Correcto. Comparten una tendencia, que es otra cosa.
- Sí, porque 0.95 es muy alto :: Dos series que crecen tienen correlación alta aunque no se relacionen.
- Sí, porque las dos suben juntas :: Se están separando.
:::
:::pista
Mira la brecha.
:::
:::solución
La pregunta no es si van en la misma dirección, sino si algo las mantiene cerca.
:::

## Cuándo no vale
- **Con pocos años** la prueba casi no distingue. Importa cuánto tiempo cubren los datos, no si son diarios o mensuales.
- **Si cambió la relación,** por una carretera nueva o un impuesto, la brecha normal es otra.
- **No dice quién sigue a quién.** Puede ajustarse uno, el otro o los dos.

## En R
```r
sobra <- 100 * .7^(0:6); round(sobra)            # 100, 70, 49, 34, 24, 17 y 12
round(log(.5) / log(c(.7, .9)), 1)               # 1.9 y 6.6
# con dos series: r <- resid(lm(mercado ~ chacra)) y una prueba de raíz unitaria sobre r
```

## Para el informe
"Los precios en chacra y en mercado se mantienen unidos. Cuando la diferencia se aparta de lo normal, cada mes se corrige un 30 %, y la mitad desaparece en unos dos meses."

## Dónde leerlo
Una entrada del <a href="https://blog.stata.com/2016/09/06/cointegration-or-spurious-regression/" target="_blank" rel="noreferrer">blog de Stata</a> compara una relación falsa con una verdadera, con datos simulados. En inglés.
