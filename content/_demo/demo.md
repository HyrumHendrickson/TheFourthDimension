This page only shows what the book engine can do. It is not part of the book: delete `content/_demo/` and the `extras` entry in `content/toc.json` when you no longer need it.

## Math

Inline math is written with single dollar signs: the plane is $\R^2$ and a point is $\bv{x}=(x_1,x_2)$. Display math uses double dollar signs:

$$
\norm{\bv{x}} = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}
$$

Aligned equations work too:

$$
\begin{aligned}
V_n &= \frac{\pi^{n/2}}{\Gamma\!\left(\tfrac{n}{2}+1\right)} \\
V_n &= \frac{2\pi}{n}\,V_{n-2}
\end{aligned}
$$

A literal dollar sign is written \$5. Shortcuts such as `\R`, `\norm`, and `\bv` live in `js/macros.js`.

## Boxes

::: definition Distance in the plane
The distance between $A=(a_1,a_2)$ and $B=(b_1,b_2)$ is $\sqrt{(b_1-a_1)^2+(b_2-a_2)^2}$.
:::

::: theorem Pythagorean theorem
In a right triangle with legs $a$, $b$ and hypotenuse $c$, we have $a^2+b^2=c^2$.
:::

::: proof
This text is a placeholder for a proof.
:::

::: example
Boxes are numbered automatically within each page.
:::

::: exercise
Show that $\norm{\bv{x}}\ge 0$ for every $\bv{x}\in\R^n$.

::: solution
This text is hidden until the reader clicks.
:::

:::

## Interactive graph

```widget distance-2d
{}
```

## Animation

```widget rotating-tesseract
{}
```

## A plot with controls

```widget ball-volume
{"max": 25}
```

## Programs

Readers can edit and run this Python in the browser (the first run downloads the Python runtime, which takes a few seconds). Press Shift+Enter in the box to run it.

```python run
import math

for n in range(1, 11):
    v = math.pi ** (n / 2) / math.gamma(n / 2 + 1)
    print(f"n = {n:2d}   V_n = {v:.5f}")
```

JavaScript cells run instantly:

```js run
let total = 0;
for (let n = 1; n <= 10; n++) total += n * n;
console.log("Sum of the first ten squares:", total);
```
