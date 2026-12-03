# Book Plan: Parts Two and Three

This file is the working plan for Chapters 6 to 20 of *The Fourth Dimension*. It records what each chapter and each section is for, what it should contain, which interactive pieces it needs, and how it connects to the rest of the book. It is a planning document, not book text. The section files under `content/chNN/` are placeholders until they are written from this plan.

Section numbers and titles match `content/toc.json`. If you rename or reorder sections in `toc.json`, update this file too.

## Contents

1. How to use this plan
2. Conventions
3. Structure at a glance
4. Where the earlier Part 1 ideas went
5. Prerequisites and dependencies
6. Part Two: Exploration (Chapters 6 to 13)
7. Part Three: Applications (Chapters 14 to 20)
8. Interactive widget inventory
9. Items dropped or optional
10. Facts to verify before writing the final text
11. Suggested writing order

---

## 1. How to use this plan

Every section entry has the same fields.

- **Goal.** What the reader should understand or be able to do after the section.
- **Content.** The definitions, results, examples, and arguments to include. Results written in the plan are meant to be correct, but check each against a source or a computation before it goes into the book text.
- **Interactive.** Widgets (`js/widgets/*.js`) and runnable cells (`python run`, `js run`). A name in backticks, such as `slicer`, is a proposed widget file name under `js/widgets/`. Existing widgets are marked *(exists)*.
- **Links.** Sections that supply background or that reuse the material.

Tags used in headings:

- **[Core]** The section is part of the main line of the book.
- **[Optional]** The section can be skipped without breaking later chapters. Your idea list marks these.
- **[Remark]** A short, mostly descriptive section with no full proofs. Target 300 to 600 words.

If no tag appears, the section is [Core].

## 2. Conventions

### 2.1 Notation

- $\R^n$, $\bv{x}$, $\norm{\bv{x}}$, $\ip{\bv{x}}{\bv{y}}$, $\vol$ come from `js/macros.js`. Add new macros there rather than redefining them in text.
- $B^n$ is the closed unit ball in $\R^n$ and $S^{n-1}$ is the unit sphere in $\R^n$ (so $S^2$ is the ordinary sphere). Be consistent: the superscript on $S$ is the dimension of the sphere itself.
- $V_n=\vol(B^n)=\pi^{n/2}/\Gamma(\tfrac n2+1)$ and $S_{n-1}$ is the $(n-1)$-dimensional surface area of $S^{n-1}$, so $S_{n-1}=nV_n$.
- The unit cube is $[0,1]^n$ when diagonals and vertices are discussed (Chapters 8, 17, 20). The centered cube $[-1,1]^n$ is used when a ball sits inside it (8.2). State which one is in use at the start of each section that uses a cube.
- Schläfli symbols are written $\{p,q,\dots\}$.
- $f_k$ denotes the number of $k$-dimensional faces of a polytope. The vector $(f_0,\dots,f_{n-1})$ is the f-vector.
- $\mathbb{E}$ and $\operatorname{Var}$ for expectation and variance in Chapter 16.

### 2.2 Anatomy of a section

A typical section follows this shape. Not every section needs every step.

1. A concrete question or picture that motivates the idea.
2. The idea in dimensions 2 and 3, where intuition works.
3. The generalization to $n$ dimensions, with the argument that makes it true.
4. An interactive piece or runnable cell that lets the reader test it.
5. Boxes: `definition`, `theorem`, `example`, `remark`, and where fitting `exercise` with a hidden `solution`.
6. One or two sentences pointing forward or backward.

Length targets: [Core] sections 700 to 1500 words plus figures. [Remark] and [Optional] sections 300 to 800 words.

### 2.3 Exercises

Every chapter ends with an Exercises section of 12 to 20 problems. Mix four kinds:

- **Skill checks.** One-step computations that confirm the definitions.
- **Computations.** Multi-step calculations such as a volume, a count, or a distance.
- **Arguments.** Short proofs or explanations that ask for a reason.
- **Experiments.** Runnable code that asks the reader to test a claim and report what they see.

Solutions go in Appendix A. If Appendix A grows, split it into one section per chapter as the README suggests.

### 2.4 Code and numerics

- Python cells use only NumPy and, when needed, SciPy, which Pyodide loads on demand. Avoid anything that needs a download beyond Pyodide packages.
- Use fixed random seeds in cells so the printed numbers match the text.
- Every numeric claim in the text that came from a simulation is labeled as simulated, with the sample size.
- Sample data is generated in code. Do not depend on external datasets.

## 3. Structure at a glance

| Ch. | Title | Sections (before Exercises) |
|----:|-------|----:|
| 6 | Visualization Methods | 10 |
| 7 | Properties of Dimensions One Through Four | 10 |
| 8 | Strange Behavior in Higher Dimensions | 9 |
| 9 | The Shape of Space | 10 |
| 10 | Rotations and Mirror Images | 8 |
| 11 | Polytopes | 9 |
| 12 | Tilings and Filling Space | 9 |
| 13 | Special Dimensions | 8 |
| 14 | Calculus | 7 |
| 15 | Linear Algebra | 7 |
| 16 | Probability and Statistics | 8 |
| 17 | Graph Theory | 7 |
| 18 | Physics | 6 |
| 19 | Computer Science | 7 |
| 20 | Engineering | 5 |

Totals: 120 content sections plus 15 Exercises sections, 135 pages in all.

## 4. Where the earlier Part 1 ideas went

The Part 1 section list is fixed. These earlier ideas were not adopted there, and each has a home in Parts Two and Three.

| Earlier idea | Where it lives now |
|---|---|
| "Counting Faces" table carried chapter to chapter | 11.7 Counting Faces (formulas and the full table); 7.10 Comparison (dimensions 1 to 4) |
| Closing "Summary and Patterns" table with prediction exercises | 7.10 Comparison (table plus "predict the 5D entry" exercises) |
| Polygons and regular polygons | 11.2 Polygons and Polyhedra |
| Platonic solids and Euler's formula | 11.3 Platonic Solids; 17.5 Euler's Formula (graph version) |
| Induction | 8.9 Simplex Volume (induction proof of $1/n!$); 17.5 (induction proof of Euler's formula) |
| The Gamma function, stated not proved | 8.1 (stated and checked numerically); 14.7 (proved) |
| A first look at high-dimensional surprises | Chapter 8 in full |

## 5. Prerequisites and dependencies

Part Two assumes only Part 1. It states results about $V_n$ and the Gamma function without proof and defers the proofs to 14.5 and 14.7. Part Two does not need calculus beyond what Part 1 sets up, with two flagged exceptions: 10.5 to 10.6 use matrix notation and determinants informally, and 12.8 uses the idea of a limit of curves. State in the Introduction that the reader should be comfortable with first-year calculus and with matrices as arrays of numbers; Chapters 14 and 15 then develop what is needed in the $n$-dimensional setting.

Main dependencies:

- Chapter 6 is used by almost everything that follows (slices, projections, Schlegel diagrams).
- Chapter 8 depends on Part 1 and feeds Chapters 14, 16, and 19.
- Chapter 10 feeds Chapters 11 (symmetry), 13 (quaternions), 15 (orthogonal matrices), and 18 (spin).
- Chapter 11 feeds Chapters 12, 13, 17, and 20.
- Chapter 16 depends on 8 and on basic probability, which the chapter reviews briefly.
- Chapter 17 depends on 11.3 and on the hypercube from Part 1.
- Chapters 19 and 20 depend on 15 and 16.

Overlaps are resolved by assigning one section as the owner and having the others cite it:

| Topic | Owner | Cited by |
|---|---|---|
| Rotation matrices and rotation planes | 10.1 to 10.6 | 15.5, 18.5 |
| Ball volume formula | stated in 8.1, proved in 14.7 | 16.4, 18.3 |
| Sphere packing and kissing numbers | 12.6 | 19.6, 20.5 |
| PCA | derived in 19.4 | 15.7, 16.7 |
| Curse of dimensionality | geometric in Chapter 8, statistical in 16.2 to 16.4, algorithmic in 19.3 | 14.4, 20.3 |
| Hypercube graph and Hamming distance | 17.1 | 19.2, 19.6 |
| Symmetries of the cube | counted in 10.8 | 11.9, 17.1 |
| Euler characteristic and Euler's formula | 9.5 (surfaces), 11.3 (polyhedra), 17.5 (graphs) | 13.6 |

---

# Part Two: Exploration

Part Two is about building intuition and then testing it. Chapter 6 supplies tools for seeing. Chapters 7 to 9 survey what changes with dimension and what space itself can look like. Chapters 10 to 12 study symmetry, shapes, and filling space. Chapter 13 collects the dimensions that are special. The tone is exploratory: pictures and widgets first, proofs where they are short and illuminating, and clearly labeled statements where they are not.

---

## Chapter 6. Visualization Methods

**Purpose.** Give the reader a toolkit for thinking about objects they cannot see, and an honest account of what each tool hides. The tesseract is the running example: every method in the chapter is applied to it so the reader can compare methods on one object. Data visualization (6.7 to 6.9) shows the same ideas serving a practical purpose.

**Prerequisites.** Chapters 1 to 5, especially cubes, simplices, and rotations in Chapter 4.

**Main message.** We never see four dimensions directly. We see lower-dimensional pictures (slices, shadows, unfoldings, animations, encodings) and reason by analogy between them. Each picture loses something.

### 6.1 Flatland

**Goal.** State the dimensional analogy as a working method and show where it helps and where it can mislead.

**Content.** Abbott's *Flatland* (1884) as a device: a sphere passing through the plane appears to a Flatlander as a point that grows into a circle and shrinks again. A Flatlander cannot see inside a closed square, but we can; a four-dimensional visitor could see inside a cube. The chain point, segment, square, cube, tesseract (from Part 1) and the matching chain of what a being of each dimension would see. State the analogy as a rule of thumb: "$k$ to $k+1$ is like $k+1$ to $k+2$". Include a warning box: the analogy suggests, it does not prove (for example, knots exist in 3D but not 4D, so reasoning by analogy fails there; see 7.8).

**Interactive.** `flatland-sphere`: a slider moves a sphere through a plane and shows the circle seen by a flatlander.

**Links.** 6.2 (slicing makes the picture precise); 7.8 (limit of the analogy).

### 6.2 Cross Sections

**Goal.** Teach slicing by a hyperplane as the main way to see an object one dimension at a time.

**Content.** Slice $\{x_n=t\}$. Sphere slices are spheres of radius $\sqrt{1-t^2}$ (used in 14.5). Cube slices: parallel to a face, the slice is always a square; perpendicular to a main diagonal, the slice runs triangle, hexagon (regular in the middle), triangle. Tesseract slices: parallel to a cell, always a cube; perpendicular to a main diagonal $(1,1,1,1)$, the slices run point, tetrahedron, truncated tetrahedron, octahedron (at the middle, $x_1+x_2+x_3+x_4=2$), then back through the same shapes in reverse. Verify the vertex counts: the middle slice has the 6 vertices that are permutations of $(1,1,0,0)$. Slicing as a movie links to 6.6.

**Interactive.** `slicer`: choose a shape (cube, tesseract, ball) and a slicing direction; a slider moves the slice and the cross-section is drawn in 2D or 3D.

**Links.** 14.1 (level sets), 14.5 (volume by slicing), 12.4 (slicing honeycombs), 20.4 (hexagonal slice of the RGB cube).

### 6.3 Projections

**Goal.** Distinguish parallel from perspective projection and learn to read a shadow of a higher-dimensional object.

**Content.** A projection $P:\R^4\to\R^3$ such as $(x_1,x_2,x_3,x_4)\mapsto(x_1,x_2,x_3)$; perspective projection from a viewpoint at distance $d$ on the $x_4$ axis, $\bv{x}\mapsto\frac{d}{d-x_4}(x_1,x_2,x_3)$. Shadows of a cube: a square, a rectangle, or a hexagon. Shadows of a tesseract: cell-first perspective gives a cube inside a cube; vertex-first parallel projection gives a rhombic dodecahedron; a further projection to the plane can give the familiar octagonal picture whose outline is the Petrie polygon. Depth cues: edge thickness, color, transparency. Connect with "a shadow can have more symmetry than the object".

**Interactive.** `projection-explorer` (or extend `rotating-tesseract` *(exists)*): toggle parallel and perspective, choose the projection axis, rotate freely.

**Links.** 6.5, 6.9, 19.5 (perspective in graphics).

### 6.4 Nets

**Goal.** Show how to flatten the boundary of a solid and what the 4D analogue is.

**Content.** The cube has 11 distinct nets (up to rotation and reflection). The boundary of an $n$-cube consists of $2n$ cubes of dimension $n-1$, so the tesseract's boundary has 8 cubic cells and unfolds into a "cross" of 8 cubes in 3D. The tesseract has 261 distinct unfoldings. A remark that the unfolded tesseract has been the subject of well-known art (name the work, do not reproduce it). Count check: a net of an $n$-cube uses $2n$ pieces and $2n-1$ hinges connecting them in a tree.

**Interactive.** `net-folder`: animate the folding of a cube net; show the tesseract net as eight cubes in 3D with the hinges highlighted.

**Links.** 6.5 (a different way to see the same cells), 11.4.

### 6.5 Schlegel Diagrams

**Goal.** Introduce the picture that shows every cell of a 4D polytope without overlap.

**Content.** Project from a point just outside one facet. A cube becomes a square inside a square, joined at corners. A tesseract becomes a small cube inside a large cube: the outer cube is one cell, the inner cube is the opposite cell, and the six truncated pyramids between them are the other six cells. Schlegel diagrams of 3D polyhedra are planar graphs (this is why they appear in 7.3, 11.3, 17.4). Reading rules: what is distorted (sizes, angles) and what is preserved (which faces touch).

**Interactive.** `schlegel-viewer`: choose a polytope (cube, tetrahedron, octahedron, later the six regular 4-polytopes) and rotate it.

**Links.** 11.4 (all six regular 4-polytopes), 17.4.

### 6.6 Time and Animation

**Goal.** Use time as a stand-in for an extra spatial coordinate.

**Content.** A movie of slices (from 6.2) is a way to experience a 4D object as a 3D object that changes. Rotations in 4D, animated, reveal structure that a still image hides. Distinguish clearly between using time as a *picture device* (this chapter) and time as a physical dimension of spacetime (18.1); note that the two share a method but not a meaning.

**Interactive.** `rotating-tesseract` *(exists)* with added play/pause and a scrubbable slice position.

**Links.** 10.4 (what the rotation is), 18.1.

### 6.7 Color and Size

**Goal.** Show how extra coordinates can be encoded by visual channels.

**Content.** Position uses up to 3 coordinates; color, size, shape, and brightness can carry more. A 3D scatterplot with the fourth coordinate as color, the fifth as marker size. Order the channels by how accurately people read them (position best, then length, angle, area, color) and explain the practical consequence. Color-vision accessibility: use a perceptually uniform, color-blind-safe colormap, never red against green alone. Heat maps for slices of a function of three or four variables.

**Interactive.** `scatter-encodings`: a synthetic 5D point cloud; drop-down menus map each coordinate to x, y, z, color, or size.

**Links.** 6.8, 19.1, 20.4.

### 6.8 Plotting Data

**Goal.** Introduce the two standard ways to look at many numerical coordinates at once.

**Content.** A scatterplot matrix shows all $\binom n2$ pairs of coordinates (this is the same count as the rotation planes of 10.5, a good aside). Parallel coordinates draw each point as a polyline across $n$ parallel axes; a straight line in $\R^n$ becomes a family of crossing segments, and clusters show as bundles. Strengths and blind spots of each: a scatterplot matrix misses structure that needs three or more coordinates together; parallel coordinates depend on axis order. Brushing and linking: selecting points in one view highlights them in another.

**Interactive.** `scatter-matrix` and `parallel-coordinates`, sharing one synthetic dataset and a linked selection.

**Links.** 19.1, 16.7.

### 6.9 Rotating Projections

**Goal.** Show that the choice of viewpoint matters and that rotating the viewpoint can reveal hidden structure.

**Content.** Two clusters can overlap in every coordinate view and still be well separated along some diagonal direction. The grand tour (Asimov, 1985) moves smoothly through many projections; projection pursuit (Friedman and Tukey, 1974) searches for an informative one. Generate a random rotation by taking the QR decomposition of a Gaussian matrix and project to 2D. Show the same trick on the tesseract: a bad projection looks like a tangle, a good one shows the cube structure.

**Interactive.** `grand-tour`: play random rotations of a 4D or 5D dataset projected to the plane. A `python run` cell computes a random rotation and a 2D projection.

**Links.** 16.8 (random projections), 19.4 (PCA picks the best projection).

### 6.10 Limits

**Goal.** Be honest about what visualization cannot do.

**Content.** Every projection loses information; distances and angles are distorted; nearest neighbors in a picture need not be nearest in the data (a preview of 8.8 and 19.3). No picture shows four dimensions at once; the reliable tool is algebra, with pictures as a check. Offer a short guideline: use at least two different views before believing a pattern; use computation to confirm.

**Interactive.** A `js run` cell showing two points that are far apart in 4D yet project to nearly the same spot.

**Links.** 8.8, 19.3.

### 6.11 Exercises

12 to 18 problems. Suggested: count the nets of the cube by hand; find the slice of a cube that is a regular hexagon and prove it; list the vertices of the middle slice of a tesseract; compute the perspective image of a point of the tesseract; explain why a Schlegel diagram of a polyhedron is a planar graph; experiments with the grand tour on a given dataset.

---

## Chapter 7. Properties of Dimensions One Through Four

**Purpose.** Tour the first four dimensions and show, with concrete phenomena, that dimension is not just a number but a character: what can separate space, whether paths can avoid each other, whether a left hand can become a right hand, and whether a knot can exist. The chapter fills a comparison table that Chapter 11 and the later chapters extend.

**Prerequisites.** Chapters 1 to 4. Chapter 6 helps but is not required.

**Running device.** A table, one column per dimension, that grows through the chapter and is collected in 7.10.

### 7.1 Separation

**Goal.** Understand what it takes to separate one region of space from another.

**Content.** Removing a point disconnects a line. Removing a point does not disconnect a plane; a curve is needed. A surface separates 3-space. In general a wall must have dimension $n-1$ to separate $\R^n$ (codimension 1; recall flats from Part 1). A circle encloses a region of the plane, a sphere encloses a region of 3-space, and a 3-sphere $S^3$ would be needed in 4-space. A 2-sphere in 4-space does not enclose anything: a point inside can walk around it. State informally and check in examples; the Jordan curve theorem is saved for 7.3.

**Interactive.** `separation-demo`: a point tries to escape from an enclosure in dimensions 1 and 2, and the 3D version is rotated and inspected.

**Links.** 7.3, 7.8, 9.8.

### 7.2 Dimension 1

**Goal.** See what life on a line is like.

**Content.** Points on a line are ordered; to get from one to another you pass through everything in between; an obstacle cannot be avoided. Two particles on a line cannot swap places without colliding. This is the source of the intermediate value property (informally). Contrast with the plane, where a point can go around.

**Interactive.** Two sliding blocks on a track; the reader tries to swap them.

**Links.** 7.3, 16.6 (random walk on a line returns).

### 7.3 Dimension 2

**Goal.** Meet crossings, the Jordan curve theorem, and planar graphs.

**Content.** Two paths in the plane that must go between opposite sides of a barrier must cross. Jordan curve theorem, stated informally: a simple closed curve splits the plane into an inside and an outside. A practical test: cast a ray from a point and count crossings; odd means inside. Planar graphs: a graph drawn without crossing edges; $K_4$ is planar, $K_5$ and $K_{3,3}$ are not (Kuratowski's theorem stated informally). The three-houses-and-three-utilities puzzle. In 3-space every graph can be drawn without crossings, which is an early example of an extra dimension removing an obstruction.

**Interactive.** `planarity-game`: untangle a graph by dragging vertices. A `js run` cell implements ray casting for a polygon.

**Links.** 6.5, 17.4, 17.5.

### 7.4 Dimension 3

**Goal.** Meet handedness, solids, and the cross product.

**Content.** A left hand and a right hand are mirror images that cannot be rotated into each other. Orientation of an ordered basis: the sign of $\det[\bv{a}\ \bv{b}\ \bv{c}]$. The cross product $\bv{a}\times\bv{b}$: perpendicular to both, length equal to the area of the parallelogram, direction by the right-hand rule. The scalar triple product $\bv{a}\cdot(\bv{b}\times\bv{c})$ is the signed volume of the parallelepiped. Say that this cross product is special to dimension 3 (and 7, 13.1).

**Interactive.** `cross-product-3d`: drag two vectors and see the cross product, the parallelogram, and the triple product.

**Links.** 10.2, 10.3, 13.1, 15.4.

### 7.5 Knots

**Goal.** Define knots and show how to draw and compare them.

**Content.** A knot is a closed loop in 3-space that does not cross itself. The unknot, the trefoil, and the figure-eight knot. Knot diagrams with over- and under-crossings; diagrams are projections (6.3). Two diagrams show the same knot if one can be turned into the other by Reidemeister moves (three types, shown but not proved to be sufficient). Crossing number: the least number of crossings in any diagram; 0 for the unknot, 3 for the trefoil, 4 for the figure-eight. Prime knots by crossing number begin 3: 1, 4: 1, 5: 2, 6: 3, 7: 7.

**Interactive.** `knot-viewer`: rotate 3D trefoil and figure-eight knots with a toggle for their diagrams.

**Links.** 6.3, 7.6, 7.8.

### 7.6 Tricolorability

**Goal.** Give a first invariant that proves two knots are different.

**Content.** Color the arcs of a diagram with three colors so that at each crossing either all three colors meet or only one does, and at least two colors are used. The trefoil is tricolorable; the unknot is not. The property does not change under Reidemeister moves (check the three moves), so the trefoil is not the unknot. The figure-eight knot is not tricolorable, so it differs from the trefoil. Emphasize the logic: an invariant can show that two knots differ, never that they are the same.

**Interactive.** `tricolor`: click arcs to color them and check the rule at each crossing.

**Links.** 7.5, 9.10 (invariants of surfaces).

### 7.7 Links

**Goal.** Move from one closed loop to several, and introduce the linking number.

**Content.** The Hopf link (two rings clipped together) and the Borromean rings (three rings, no two linked, yet not separable; remove any one ring and the other two fall apart). The linking number of two oriented components is half the sum of the signs of the crossings between them; $\pm1$ for the Hopf link, 0 for an unlink. Show that the linking number alone is not enough: the Borromean rings have all pairwise linking numbers 0 and are not an unlink.

**Interactive.** `link-viewer` with the Hopf link and the Borromean rings, plus a crossing-sign counter.

**Links.** 7.8, 13.7 (fibers of the Hopf fibration link once).

### 7.8 Dimension 4

**Goal.** Explain why knots and links come undone in 4-space and enclosures fail.

**Content.** Dimension counting: a generic $a$-dimensional and a generic $b$-dimensional object in $\R^n$ meet in dimension $a+b-n$ (empty if negative). Two curves in 3-space generically miss each other, but a motion of one curve sweeps a surface, and curve plus surface in 3-space generically meet; a crossing change is exactly such a meeting. In 4-space a curve and a swept surface generically miss each other ($1+2-4<0$), so one strand can be lifted into the fourth direction, moved past the other, and put back. Every circle knot in 4-space can be undone, and linked circles can be separated. Enclosures: a 2-sphere in 4-space does not separate. Remark: not everything becomes easy. Knotted 2-spheres exist in 4-space, and a circle and a 2-sphere can be linked in 4-space (spheres of dimensions $p$ and $q$ link in $\R^n$ when $p+q=n-1$). Caution box: dimensional analogy (6.1) suggests but does not prove.

**Interactive.** `knot-4d`: animate a crossing change using color or thickness as the fourth coordinate of the strand.

**Links.** 6.1, 6.7, 7.1, 7.5.

### 7.9 Degrees of Freedom

**Goal.** Count the independent ways something can move.

**Content.** A point in $\R^n$ has $n$ degrees of freedom. A rigid body in $\R^n$ has $n$ translations plus $\binom n2$ rotations, in total $\frac{n(n+1)}{2}$: 1, 3, 6, 10 for $n=1,2,3,4$. Examples: a rod in the plane (3), a rigid body in space (6), a double pendulum (2). The count of rotation planes $\binom n2$ is taken up in 10.5.

**Interactive.** A `python run` cell tabulating $n(n+1)/2$ and the rotation count.

**Links.** 10.5, 18.2, 20.1.

### 7.10 Comparison

**Goal.** Collect the chapter in one table and invite prediction.

**Content.** Rows: separating dimension; curves must cross when separated (yes in 2D); knotted circles (no in 1D and 2D, yes in 3D, no in 4D); handedness meaningful (1D: no; 2D: yes in the plane; 3D: yes; 4D: mirror images become equivalent); number of coordinate rotation planes (0, 1, 3, 6); rigid-motion degrees of freedom (1, 3, 6, 10); facets of the cube (2, 4, 6, 8); regular polytopes (1, infinitely many, 5, 6; filled in more carefully in Chapter 11). End with prediction exercises: fill in column 5 before reading Chapters 8 to 13.

**Interactive.** The table itself, with a toggle that reveals the answers.

**Links.** Chapters 10, 11, and 13 extend it.

### 7.11 Exercises

12 to 18 problems. Suggested: show a graph with $K_{3,3}$ cannot be drawn in the plane; tricolor the trefoil; prove the unknot is not tricolorable; compute a linking number from a diagram; count degrees of freedom of a chain of rods; fill in the 5D column of the table with justification.

---

## Chapter 8. Strange Behavior in Higher Dimensions

**Purpose.** Demonstrate, with computations the reader can check, that familiar pictures stop working as $n$ grows: balls shrink, cubes become mostly corners, mass sits near surfaces and equators, and random vectors are nearly perpendicular. Each section ends with a simulation or a numeric table. Proofs that need calculus are deferred to Chapters 14 and 16; here the claims are stated, checked numerically, and, where easy, proved by elementary means.

**Prerequisites.** Part 1 (distance, cubes, balls, scaling, simplices, and the stated Gamma function formula).

**Main message.** Geometry in high dimension is governed by sums of many small terms, and these concentrate.

### 8.1 The Vanishing Ball

**Goal.** See that the volume of the unit ball peaks and then tends to zero.

**Content.** $V_n=\pi^{n/2}/\Gamma(\tfrac n2+1)$, stated. Recursion $V_n=\frac{2\pi}{n}V_{n-2}$ with $V_0=1$, $V_1=2$ (proved in 14.5), checked numerically against the Gamma formula. Values: $V_1=2$, $V_2=\pi\approx3.1416$, $V_3\approx4.1888$, $V_4\approx4.9348$, $V_5\approx5.2638$ (the maximum), $V_6\approx5.1677$, $V_7\approx4.7248$, $V_8\approx4.0587$, $V_{10}\approx2.5502$, $V_{20}\approx0.0258$. The surface area $S_{n-1}=nV_n$ peaks later, at $n=7$ ($S_6\approx33.07$). Explain why the ball shrinks: the formula contains $1/\Gamma(\tfrac n2+1)$ which grows faster than $\pi^{n/2}$.

**Interactive.** `ball-volume` *(exists)* plotting $V_n$ and $S_{n-1}$; a `python run` cell comparing the recursion with the Gamma formula.

**Links.** 14.5, 14.6, 14.7 (proofs); 8.2.

### 8.2 Ball in a Cube

**Goal.** Compare the ball with the cube that contains it.

**Content.** The ball in $[-1,1]^n$ has volume $V_n$; the cube has volume $2^n$. The ratio $V_n/2^n$ is $0.785$ at $n=2$, $0.524$ at $n=3$, $0.308$ at $n=4$, $0.164$ at $n=5$, and $0.0025$ at $n=10$, and tends to 0. Conclusion: nearly all of a high-dimensional cube lies outside the inscribed ball, in its corners. Consequence for sampling: hit-or-miss sampling of the ball inside the cube fails (16.1, 16.5).

**Interactive.** A Monte Carlo cell: sample points in the cube and report the fraction inside the ball for $n=2,\dots,20$.

**Links.** 8.6, 16.1.

### 8.3 Near the Surface

**Goal.** Show that most of a ball's volume lies in a thin shell next to its surface.

**Content.** Scaling gives $\vol(rB^n)=r^nV_n$, so the fraction of volume within distance $\epsilon$ of the surface is $1-(1-\epsilon)^n$. For $\epsilon=0.01$: $n=3$ gives about 3%; $n=100$ gives about 63%; $n=1000$ gives over 99.99%. An orange that is nearly all peel. Uses the scaling section of Part 1.

**Interactive.** `shell-fraction`: sliders for $n$ and $\epsilon$ with the fraction plotted.

**Links.** 8.4, 16.4.

### 8.4 Near the Equator

**Goal.** Show that most of a ball's volume lies near every equator.

**Content.** For any chosen "north pole", most of the ball lies within a thin slab $|x_1|\le c/\sqrt n$ around the equator $x_1=0$. Because every direction is as good as any other, the same holds for every equator simultaneously. By simulation: sample uniformly from the ball (draw a Gaussian vector, normalize it, multiply by $U^{1/n}$ where $U$ is uniform on $[0,1]$) and plot a histogram of $x_1$ for increasing $n$; the width shrinks like $1/\sqrt n$. The proof is deferred to 16.4 and 14.5.

**Interactive.** `high-dim-sampler`: histogram of one coordinate of random points in the ball and on the sphere; slider for $n$.

**Links.** 16.1, 16.4.

### 8.5 Cube Diagonals

**Goal.** Measure the cube's long diagonal and the angles it makes.

**Content.** In $[0,1]^n$ the diagonal from $\bv0$ to $\bv1$ has length $\sqrt n$ and makes angle $\theta$ with each axis where $\cos\theta=1/\sqrt n$. So $\theta=45^\circ$ for $n=2$, about $54.74^\circ$ for $n=3$, $60^\circ$ for $n=4$, and about $84.26^\circ$ for $n=100$: the diagonal is nearly perpendicular to every axis even though it connects opposite corners. More generally two vertices differing in $d$ coordinates are $\sqrt d$ apart.

**Interactive.** A `python run` cell tabulating the angle by $n$; `cube-diagonal` shows the diagonal in 2D and 3D.

**Links.** 14.3 (maximize $x_1+\dots+x_n$ on the sphere), 17.1.

### 8.6 Corner Spheres

**Goal.** Place spheres in the corners of a cube and see an inner sphere escape the cube.

**Content.** In the cube $[-2,2]^n$ place a unit ball at each of the $2^n$ points $(\pm1,\dots,\pm1)$. The ball centered at the origin that touches all of them has radius $r_n=\sqrt n-1$ (the distance from the origin to a corner-ball center is $\sqrt n$, minus 1). Values: $r_2\approx0.414$, $r_3\approx0.732$, $r_4=1$, $r_5\approx1.236$. The central ball reaches the faces of the cube when $r_n=2$, i.e. $n=9$, and pokes out of the cube for $n>9$. A 3D intuition says the central ball is small and hidden; in high dimension it is larger than the balls around it and escapes the box.

**Interactive.** `corner-spheres`: draw $n=2$ and $n=3$, and plot $r_n$ against $n$.

**Links.** 8.2, 12.6.

### 8.7 Nearly Perpendicular

**Goal.** Show that random directions are nearly perpendicular.

**Content.** Pick two random unit vectors in $\R^n$. Their dot product $\cos\theta$ is centered at 0 with spread about $1/\sqrt n$. By simulation, histograms of the angle for $n=2$ (uniform), 3, 10, 100, 1000 narrow around $90^\circ$. There is room for far more than $n$ directions that are nearly pairwise perpendicular (stated; see 16.3).

**Interactive.** A simulation cell and the `high-dim-sampler` widget in angle mode.

**Links.** 16.3, 19.5.

### 8.8 Random Distances

**Goal.** Show that the distance between two random points becomes almost constant.

**Content.** For two random points in $[0,1]^n$, $\mathbb{E}\norm{\bv{x}-\bv{y}}^2=n/6$, so typical distance is about $\sqrt{n/6}$, while the standard deviation of the distance approaches a constant (about 0.24) instead of growing. In relative terms all points become about equally far apart. Simulation for $n=2,10,100,1000$. Consequences for searching by distance are taken up in 19.3.

**Interactive.** Histogram of pairwise distances in a cell; slider for $n$.

**Links.** 16.2, 19.3.

### 8.9 Simplex Volume

**Goal.** Compute the volume of the corner simplex and see how thin it is.

**Content.** $\{\bv{x}\ge0,\ x_1+\dots+x_n\le1\}$ has volume $1/n!$. Proof by induction on $n$ (this is the induction promised from Part 1): slice at $x_n=t$ to get a simplex of dimension $n-1$ scaled by $(1-t)$. The cube $[0,1]^n$ is divided into $n!$ congruent simplices, one for each ordering $x_{\sigma(1)}\le\dots\le x_{\sigma(n)}$, which gives $1/n!$ again. For $n=3$ the dissection into 6 simplices.

**Interactive.** `cube-dissection`: explode the cube into its six simplices.

**Links.** 14.4 (iterated integral proof), 11.7.

### 8.10 Exercises

12 to 18 problems. Suggested: compute $V_n$ for several $n$ by recursion; find the $n$ at which $V_n/2^n<10^{-6}$; compute the fraction of a 50-dimensional ball within 2% of the surface; show the diagonal makes angle $\arccos(1/\sqrt n)$; find $r_n$ for the corner spheres in a cube with a different side length; a simulation asking the reader to estimate the spread of the dot product for several $n$.

---

## Chapter 9. The Shape of Space

**Purpose.** Show that "space" can have shapes other than a flat plane or a ball: it can wrap around, twist, and curve. Do this through gluing, which is concrete and visual, and arrive at the vocabulary of manifolds, Euler characteristic, orientability, and curvature.

**Prerequisites.** Chapters 1 to 4 and 7.1.

**Rigor level.** Informal. A "space" is a shape considered up to stretching without tearing or gluing. Point-set topology is not needed.

### 9.1 Gluing

**Goal.** Build spaces by identifying parts of simpler ones.

**Content.** A circle from an interval by gluing its ends. A cylinder from a square by gluing one pair of opposite sides. Edge-identification notation with arrows on a square. Why gluing matters: a creature living in the glued space cannot tell locally that it has been glued.

**Interactive.** `gluing-lab`: a square with edges labeled by arrows that the reader can flip; the tool shows the wraparound game view and traces a path.

**Links.** 9.2, 9.3, 9.9.

### 9.2 Möbius Strips

**Goal.** Meet a one-sided surface.

**Content.** Glue the ends of a strip with a half twist. It has one side and one edge; the cylinder has two sides and two edges. Cutting along the center line gives a single band with a full twist (which has two sides again); cutting at one third of the width gives two linked bands. Boundary components counted.

**Interactive.** 3D strip with a cutting animation.

**Links.** 9.4, 10.3.

### 9.3 Closed Surfaces

**Goal.** Meet the torus, the Klein bottle, and the projective plane, and the classification of closed surfaces.

**Content.** Square with both pairs of sides glued without a flip: torus. One pair flipped: Klein bottle. Both flipped: projective plane. The sphere as a square glued as $aa^{-1}$ (fold in half). State the classification theorem: every closed surface is a sphere, a connected sum of tori, or a connected sum of projective planes. Embedding: the torus and the sphere sit in 3-space; the Klein bottle and the projective plane need 4-space to be drawn without self-intersection (they can be shown in 3-space only with the surface passing through itself).

**Interactive.** 3D torus; the "figure-eight" immersion of the Klein bottle with a note on its self-intersection.

**Links.** 9.4, 9.5, 20.1 (the torus as joint space).

### 9.4 Orientability

**Goal.** Make "no mirror reversal" precise as a property of a space.

**Content.** A surface is orientable if a traveler who returns to the start always has the same handedness. The sphere and the torus are orientable; the Möbius strip, Klein bottle, and projective plane are not. Slide an asymmetric letter around a loop on a Möbius strip and watch it come back mirrored. Relation to 7.4 and 10.2: a left glove can become a right glove in a nonorientable space.

**Interactive.** `orientability-test`: drag a letter around loops on a Möbius strip and a Klein bottle game view.

**Links.** 7.4, 10.2, 10.3.

### 9.5 Euler Characteristic

**Goal.** Count holes with a formula.

**Content.** Decompose a surface into vertices, edges, and faces and compute $\chi=V-E+F$. It does not depend on the decomposition (check by subdividing). Values: sphere 2, torus 0, projective plane 1, Klein bottle 0. Orientable surface with $g$ handles: $\chi=2-2g$. Nonorientable with $k$ crosscaps: $\chi=2-k$. Connect with Euler's formula for polyhedra (11.3) and planar graphs (17.5) as the special case of the sphere.

**Interactive.** `euler-count`: triangulate the square with glued edges and compute $\chi$; a `python run` cell that computes $\chi$ from a face list.

**Links.** 11.3, 13.6, 17.5.

### 9.6 Wraparound Worlds

**Goal.** Experience flat but finite space.

**Content.** The video game in which leaving the screen on the right brings you back on the left is a torus; with both a flip it is a Klein bottle or a projective plane. Unfold the game space into an infinite tiling of copies: a ship appears in many places at once. On the torus a straight line closes up if its slope is rational and never closes (and fills the torus densely) if its slope is irrational. A creature inside cannot tell it is on a torus without traveling or looking for repeated images.

**Interactive.** `wraparound-game`: a ship in torus, Klein bottle, and projective plane arenas with a toggle for the tiling view.

**Links.** 9.9, 18.4.

### 9.7 Curvature

**Goal.** Distinguish flat, spherical, and hyperbolic geometry by measurements made inside the space.

**Content.** Angle sum of a triangle: $>180^\circ$ on a sphere, $=180^\circ$ on a plane, $<180^\circ$ on a hyperbolic plane. Circumference of a circle of radius $r$: $2\pi r$ in the plane, less on a sphere, more in the hyperbolic plane. Curvature is intrinsic (Gauss's Theorema Egregium, stated): it can be measured without leaving the surface. Gauss–Bonnet, stated: for a closed surface the total curvature is $2\pi\chi$, tying 9.5 to curvature. A flat torus exists intrinsically (the glued square) but a smooth closed surface in 3-space always has a point of positive curvature, so the flat torus cannot sit in 3-space smoothly.

**Interactive.** `triangle-angles`: draggable triangle on a sphere, a plane, and the hyperbolic (Poincaré disk) model with live angle sums.

**Links.** 12.9, 18.4.

### 9.8 Manifolds

**Goal.** Define the general notion of a space that looks like $\R^n$ locally.

**Content.** A manifold is a space in which every point has a neighborhood that looks like $\R^n$. Examples: circle, sphere, torus, $S^3$, the 3-torus. Non-examples: a figure-eight curve (the crossing point has a different neighborhood), a cross, a cone point. Charts and atlases through a world atlas: each page is a flat chart and overlaps are consistent. Dimension of a manifold equals the dimension of its charts. Manifolds with boundary. Configuration spaces (20.1) and rotation groups ($SO(3)$ is a 3-dimensional manifold) are manifolds.

**Interactive.** `atlas-demo` with stereographic charts of a sphere, and a `python run` cell implementing stereographic projection.

**Links.** 10.5, 20.1.

### 9.9 Higher Gluing

**Goal.** Extend gluing to three dimensions.

**Content.** The 3-torus: glue opposite faces of a cube; a ray leaving one face re-enters from the opposite face. Seen from inside it looks like a periodic lattice of copies of the cube (12.3). The 3-sphere $S^3$ as two solid balls glued along their boundary spheres, analogous to a 2-sphere as two disks glued along a circle, and as $\R^3$ plus one point at infinity. Twisted gluings give other 3-manifolds, including nonorientable ones. Remark: the Poincaré dodecahedral space, obtained by gluing opposite faces of a dodecahedron with a twist, has been proposed as a model of the universe (18.4).

**Interactive.** `flythrough-3torus`: a first-person view inside a cubical room with periodic repetitions (stretch goal).

**Links.** 11.3, 12.3, 18.4.

### 9.10 Invariants

**Goal.** Tell shapes apart by what stays the same under stretching.

**Content.** Connectedness, number of boundary components, orientability, Euler characteristic. For closed surfaces orientability together with $\chi$ is a complete invariant (the classification theorem of 9.3 gives the payoff). For 3-manifolds more is needed; loops give the fundamental group (a sphere is simply connected, a torus is not) as a remark. A decision procedure: from an edge-identification word such as $abab^{-1}$ compute orientability and $\chi$ and name the surface. Parallel with 7.6: invariants can show shapes differ.

**Interactive.** `surface-identifier`: enter an identification word and get orientability, $\chi$, and the surface name. A `python run` cell that computes the same.

**Links.** 7.6, 9.3, 9.5.

### 9.11 Exercises

12 to 18 problems. Suggested: draw the identification of a square that gives a Klein bottle and check its boundary; compute $\chi$ of a given triangulated torus; decide orientability from a word; find the angle sum of a spherical triangle with three right angles; show that a path with irrational slope on a torus never closes; describe the 3-torus as a lattice of cubes.

---

## Chapter 10. Rotations and Mirror Images

**Purpose.** Understand rotations and reflections in every dimension: what a rotation is when there is no axis, why mirror images are different in 3D but equivalent in 4D, and how many rotations and symmetries exist.

**Prerequisites.** Part 1 rotations in Chapters 2 to 5 and symmetry sections; 7.4 on handedness. Matrix notation is used lightly and formalized in Chapter 15.

**Main message.** A rotation turns a *plane*, not a line. The "axis of rotation" is a three-dimensional coincidence.

### 10.1 Rotations

**Goal.** Recall rotations in 2D and 3D and fix the definition used for all $n$.

**Content.** In the plane, rotation by $\theta$ has matrix $\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$. In space, rotations about the coordinate axes $R_x,R_y,R_z$ and Euler's rotation theorem (every rotation of 3-space is a rotation about some axis, proved in 10.6 for odd $n$). Definition for all $n$: a rotation is a distance-preserving linear map with determinant $+1$. Mention gimbal lock when rotations are described by three successive angles.

**Interactive.** `rotation-3d`: sliders for three Euler angles with a cube to rotate and a gimbal-lock warning.

**Links.** 15.5, 19.5.

### 10.2 Reflections

**Goal.** Define reflections in every dimension and relate them to rotations.

**Content.** Reflection across a line in 2D, a plane in 3D, a hyperplane in $\R^n$: $\bv{x}\mapsto\bv{x}-2\frac{\ip{\bv{x}}{\bv{u}}}{\ip{\bv{u}}{\bv{u}}}\bv{u}$ for a normal $\bv{u}$. Determinant $-1$; reflections reverse handedness. Two reflections in lines meeting at angle $\alpha$ compose to a rotation by $2\alpha$. Every distance-preserving map of $\R^n$ fixing the origin is a product of at most $n$ reflections (stated).

**Interactive.** `mirror-lines-2d`: two adjustable mirrors; a shape reflected twice shows the resulting rotation.

**Links.** 15.5.

### 10.3 Mirror Images

**Goal.** See why a mirror image is equivalent to the original once an extra dimension is available.

**Content.** In the plane, a letter F cannot be rotated into its mirror image, but lifting it into 3-space and flipping it over does the job. By the same reasoning, a left hand can be turned into a right hand by a rotation through four-dimensional space. Orientation: a map preserves orientation exactly when its determinant is positive. In dimension $n$ the map $-I$ (negate every coordinate) is a rotation when $n$ is even and a reflection-type map when $n$ is odd; in 3D it is the inversion through a point, which reverses handedness, and in 4D it is a double rotation by $180^\circ$ in two planes. Relation to nonorientable spaces in 9.4.

**Interactive.** `flip-through-3d`: an F in a plane is lifted, flipped over in 3D, and set down mirrored; the 4D hand version is described in text with a dimensional-analogy diagram.

**Links.** 6.1, 7.4, 9.4.

### 10.4 Double Rotations

**Goal.** Understand the generic rotation of 4-space.

**Content.** The $xy$-plane and $zw$-plane are orthogonal, and a rotation can turn both at once through independent angles $\alpha$ and $\beta$, with matrix $\operatorname{diag}(R_\alpha,R_\beta)$ in suitable coordinates. If both are nonzero the origin is the only fixed point, so there is no axis. If $\alpha=\pm\beta$ the rotation is isoclinic. Every point moves along a circle in a plane parallel to one of the two. Rotation by multiplication of quaternions $\bv{x}\mapsto p\bv{x}q$ (13.2) gives every 4D rotation, and left or right multiplication alone gives isoclinic rotations (13.7).

**Interactive.** `rotation-planes-4d` with two sliders for the double rotation, drawn on the tesseract.

**Links.** 6.6, 13.2, 13.7.

### 10.5 Rotation Planes

**Goal.** Count the independent rotations in $n$ dimensions.

**Content.** In $\R^n$ there is a coordinate rotation in each plane spanned by two coordinate axes, $\binom n2$ in all: 0, 1, 3, 6, 10 for $n=1,\dots,5$. Any rotation is a product of rotations in $\lfloor n/2\rfloor$ mutually orthogonal planes (canonical form, stated; proof via the spectral theorem in 15.6). The number $\binom n2$ is the number of independent parameters of a rotation. Proof of the count by constraints: an $n\times n$ matrix with $Q^TQ=I$ has $n^2$ entries and $\binom{n+1}{2}$ independent constraints, leaving $n^2-\frac{n(n+1)}{2}=\binom n2$ (15.5). In 3D, $\binom32=3=n$ is a coincidence that lets planes be replaced by their perpendicular lines, which is why "axis" works only there.

**Interactive.** `rotation-planes-4d` with all six plane sliders; a `python run` cell that builds the Givens rotation $G_{ij}(\theta)$ in NumPy and applies it.

**Links.** 6.8, 7.9, 13.1, 18.5.

### 10.6 Fixed Axes

**Goal.** Explain when a rotation has a fixed line.

**Content.** In odd dimension every rotation fixes a line (Euler's rotation theorem generalized). Proof: if $Q^TQ=I$ and $\det Q=1$ then $\det(Q-I)=\det(Q)\det(I-Q^T)=\det(I-Q)=(-1)^n\det(Q-I)$, so for odd $n$ we get $\det(Q-I)=0$, which means $Q$ fixes a nonzero vector. In even dimension this fails: a plane rotation, a 4D double rotation. Consequence: in odd dimensions every rotation is an honest "spin about an axis"; in even dimensions it need not be.

**Interactive.** A `python run` cell computing the fixed space of a rotation as the null space of $Q-I$ for random rotations in dimensions 2 to 7.

**Links.** 15.5, 15.6.

### 10.7 Composition

**Goal.** Show that the order of rotations matters.

**Content.** Rotations of the plane commute. Rotations of 3-space do not: a $90^\circ$ turn about $x$ followed by $90^\circ$ about $y$ differs from the opposite order (demonstrate with a book). Rotations are closed under composition and inverses. The same noncommutativity holds in every dimension $\ge3$. The group idea is introduced informally. Teaser: quaternions compose rotations in a way that is easy to compute (13.2, 19.5).

**Interactive.** `rotation-order`: apply two rotations in either order to a book and compare.

**Links.** 13.2, 15.3, 18.5.

### 10.8 Cube Symmetries

**Goal.** Count the symmetries of the $n$-cube.

**Content.** A symmetry of the cube $[-1,1]^n$ is a distance-preserving map that sends the cube to itself. Each such map permutes the coordinate axes ($n!$ ways) and may flip the sign of each coordinate ($2^n$ ways), so there are $2^n n!$ symmetries: 8, 48, 384 for $n=2,3,4$. Exactly half are rotations: $2^{n-1}n!$ (4, 24, 192). Second proof by orbit counting: the symmetries move any vertex to any of the $2^n$ vertices, and those fixing a vertex are exactly the $n!$ permutations of the edges at that vertex. Cross-check with the automorphisms of the hypercube graph.

**Interactive.** A `python run` cell generating all signed permutation matrices for $n\le5$ and counting those with determinant $+1$.

**Links.** 11.9, 17.1.

### 10.9 Exercises

12 to 18 problems. Suggested: compose reflections to build a rotation; show $-I$ is a rotation in $\R^4$ but not in $\R^3$; find the angles of a double rotation from a given matrix; verify $\binom n2$ against a constraint count; prove that a rotation of $\R^5$ has a fixed axis; count the rotations of the 5-cube; an experiment showing that random rotations in $\R^4$ rarely have a fixed vector.

---

## Chapter 11. Polytopes

**Purpose.** Study the polytopes that generalize polygons and polyhedra, with emphasis on the regular ones. The chapter ends the "counting faces" thread that began in Part 1 with a complete table, and explains why dimension 4 has six regular polytopes while every dimension from 5 up has only three.

**Prerequisites.** Part 1 (cubes, simplices), 6.5 (Schlegel diagrams), 10.8 (symmetry counting) as background.

### 11.1 Convexity

**Goal.** Define convex sets and polytopes.

**Content.** A set is convex if it contains the segment joining any two of its points. Convex hull. A polytope is the convex hull of finitely many points, equivalently a bounded intersection of finitely many half-spaces (stated). Faces of every dimension, from vertices to facets. Non-convex examples: a star, a ring. Intersection of convex sets is convex.

**Interactive.** `convex-hull-2d`: drag points and see the hull. A `python run` cell using SciPy's convex hull in any dimension.

**Links.** 20.2.

### 11.2 Polygons and Polyhedra

**Goal.** Introduce regular polygons and the idea of a regular polyhedron.

**Content.** The regular $k$-gon $\{k\}$ has interior angle $\pi-\frac{2\pi}{k}$. The sum of the interior angles of a convex $k$-gon is $(k-2)\pi$. A regular polyhedron has congruent regular polygons as faces with the same number $q$ meeting at each vertex; notation $\{p,q\}$. In the plane there are infinitely many regular polygons. Prepare the angle argument of 11.3.

**Interactive.** `polygon-angles`: choose $k$ and see the angles.

**Links.** 11.3, 12.1.

### 11.3 Platonic Solids

**Goal.** Prove there are exactly five Platonic solids and state Euler's formula.

**Content.** For $\{p,q\}$ to close up convexly, the angles at a vertex must total less than $2\pi$: $q\left(\pi-\frac{2\pi}p\right)<2\pi$, which is equivalent to $(p-2)(q-2)<4$. The solutions are $\{3,3\}$ tetrahedron, $\{4,3\}$ cube, $\{3,4\}$ octahedron, $\{5,3\}$ dodecahedron, $\{3,5\}$ icosahedron. Existence of each is checked by construction. Euler's formula $V-E+F=2$ for convex polyhedra, with a table. Note the pattern for later: $(p-2)(q-2)=4$ gives the flat tilings of 12.1 and $(p-2)(q-2)>4$ the hyperbolic tilings of 12.9.

**Interactive.** `platonic-viewer`; a `python run` cell listing all $(p,q)$ satisfying the inequality.

**Links.** 9.5, 12.1, 12.9, 17.5.

### 11.4 Regular 4-Polytopes

**Goal.** Meet the six regular convex polytopes of 4-space.

**Content.** The 5-cell $\{3,3,3\}$, tesseract $\{4,3,3\}$, 16-cell $\{3,3,4\}$, 24-cell $\{3,4,3\}$, 120-cell $\{5,3,3\}$, 600-cell $\{3,3,5\}$, with f-vectors:

| Polytope | $f_0$ | $f_1$ | $f_2$ | $f_3$ |
|---|---:|---:|---:|---:|
| 5-cell | 5 | 10 | 10 | 5 |
| tesseract | 16 | 32 | 24 | 8 |
| 16-cell | 8 | 24 | 32 | 16 |
| 24-cell | 24 | 96 | 96 | 24 |
| 120-cell | 600 | 1200 | 720 | 120 |
| 600-cell | 120 | 720 | 1200 | 600 |

Check Euler's relation $f_0-f_1+f_2-f_3=0$ for each. Coordinates: 16-cell is $(\pm1,0,0,0)$ and permutations; 24-cell is the permutations of $(\pm1,\pm1,0,0)$; 600-cell and 120-cell involve the golden ratio. The 24-cell has octahedral cells and has no analogue in any other dimension. State that there are exactly six (the proof is beyond the scope).

**Interactive.** `polytope-4d`: choose any of the six, view by Schlegel diagram, rotating projection, or slices.

**Links.** 6.2, 6.5, 13.4.

### 11.5 Higher Polytopes

**Goal.** Show that from dimension 5 on only three regular polytopes remain.

**Content.** The simplex $\{3,\dots,3\}$, the hypercube $\{4,3,\dots,3\}$, and the cross-polytope $\{3,\dots,3,4\}$ exist in every dimension. For $n\ge5$ these are the only regular convex polytopes (stated). Table: number of regular convex polytopes by dimension: $n=2$ infinitely many, $n=3$ five, $n=4$ six, $n\ge5$ three. Explain informally why dimension 4 is exceptional: more room for angles to fit, and extra symmetry coming from quaternions (13.4). Euler–Poincaré relation $\sum_{k=0}^{n-1}(-1)^kf_k=1-(-1)^n$ checked against all the examples so far.

**Interactive.** `polytope-table` listing counts and f-vectors for $n$ up to 8; a `python run` cell verifying Euler–Poincaré.

**Links.** 13.4.

### 11.6 Duality

**Goal.** Pair each polytope with a dual.

**Content.** Take the centers of the facets as vertices of a new polytope. Cube and octahedron are dual, dodecahedron and icosahedron are dual, the tetrahedron is self-dual. In 4D the tesseract and 16-cell are dual, the 120-cell and 600-cell are dual, the 5-cell and 24-cell are self-dual. Duality reverses the f-vector, $f_k\leftrightarrow f_{n-1-k}$, and reverses the Schläfli symbol. Polar dual stated: $K^\circ=\{\bv{y}:\ip{\bv{x}}{\bv{y}}\le1\ \forall\bv{x}\in K\}$.

**Interactive.** `dual-viewer`: morph a cube into its dual octahedron.

**Links.** 11.7.

### 11.7 Counting Faces

**Goal.** Give formulas for the f-vectors of the three families and fill the full table.

**Content.** $n$-cube: $f_k=\binom nk2^{n-k}$ (check the tesseract: $16,32,24,8$). Simplex: $f_k=\binom{n+1}{k+1}$. Cross-polytope: $f_k=2^{k+1}\binom{n}{k+1}$ (check the 16-cell: $8,24,32,16$). Generating-function view: the face counts of the cube are the coefficients of $(2+x)^n$. A full table for $n=1,\dots,8$. This is the table that Part 1 did not carry from chapter to chapter.

**Interactive.** `face-counter`: choose a family and $n$ and see the f-vector and Euler check.

**Links.** 8.9, 10.8.

### 11.8 Truncation

**Goal.** Build new polytopes from old ones by cutting corners.

**Content.** Truncate a polyhedron by slicing off each vertex. Sliding the cut from nothing to halfway turns a cube into a truncated cube and then a cuboctahedron, and further into an octahedron; the truncated tetrahedron and truncated octahedron (a space-filler, 12.3). Other constructions: prisms (a cube is a prism over a square, a tesseract is a prism over a cube) and pyramids. The thirteen Archimedean solids stated. Callback to 6.2: slices of the tesseract are truncated tetrahedra.

**Interactive.** `truncate-slider`.

**Links.** 6.2, 12.3.

### 11.9 Symmetry Counts

**Goal.** Count the symmetries of the regular polytopes.

**Content.** The symmetry group of the regular $k$-gon has $2k$ elements. For solids: tetrahedron 24, cube and octahedron 48, dodecahedron and icosahedron 120 (half of each are rotations). In 4D: 5-cell 120, tesseract and 16-cell 384, 24-cell 1152, 120-cell and 600-cell 14400. In general the number of symmetries of a regular polytope equals the number of flags (chains vertex, edge, face, ...). Check for the cube ($8\cdot3\cdot2=48$) and the 24-cell ($24\cdot48=1152$, the second factor being the flags of the cube vertex figure). Simplex: $(n+1)!$; cube and cross-polytope: $2^nn!$ (10.8).

**Interactive.** `flag-counter`.

**Links.** 10.8, 13.4.

### 11.10 Exercises

12 to 20 problems. Suggested: derive $(p-2)(q-2)<4$; verify the f-vector of the 24-cell by constructing it; show the 16-cell is the dual of the tesseract by coordinates; derive the face-count formula for the cross-polytope; compute the f-vector of the 5-cube; find the number of symmetries of a truncated cube; an experiment computing convex hulls of random points in dimensions 2 to 8 and counting facets.

---

## Chapter 12. Tilings and Filling Space

**Purpose.** Ask which shapes can fill space with no gaps and no overlaps, and how well spheres can pack. The chapter connects polytopes (Chapter 11), lattices, and the special dimensions of Chapter 13.

**Prerequisites.** Chapter 11; 9.7 for the hyperbolic remark.

### 12.1 Regular Tilings

**Goal.** Find all tilings of the plane by regular polygons of one kind.

**Content.** Tiling the line by segments is immediate. In the plane, $q$ regular $p$-gons meeting at a point fill $2\pi$ when $q\left(\pi-\frac{2\pi}p\right)=2\pi$, i.e. $(p-2)(q-2)=4$, giving $\{3,6\}$, $\{4,4\}$, $\{6,3\}$. Vertex configurations $3^6$, $4^4$, $6^3$. Compare with the inequality in 11.3.

**Interactive.** `tiling-viewer`; a `python run` cell solving $(p-2)(q-2)=4$.

**Links.** 11.3, 12.9.

### 12.2 Other Tilings

**Goal.** Survey tilings with more than one polygon and tilings with no repeating pattern.

**Content.** The eight semi-regular (Archimedean) tilings, each given by its vertex configuration: $3.6.3.6$, $3.4.6.4$, $4.8.8$, $3.12.12$, $4.6.12$, $3^3.4^2$, $3^2.4.3.4$, $3^4.6$. Together with the three regular tilings, eleven in all. Aperiodic tilings: Penrose tilings (1970s) have no translational symmetry and have local fivefold symmetry; a remark on Wang tiles and undecidability; remark on the 2023 discovery of a single aperiodic tile, the "hat".

**Interactive.** `tiling-viewer` with all eleven; `penrose-tiling` (stretch).

**Links.** 12.5.

### 12.3 Honeycombs in 3D

**Goal.** See which solids fill space.

**Content.** The cube gives the cubic honeycomb $\{4,3,4\}$, the only regular honeycomb in 3-space. Regular tetrahedra do not tile space (the dihedral angle is $\arccos\frac13\approx70.53^\circ$, which does not divide $360^\circ$); tetrahedra together with octahedra do. Other space-fillers: the truncated octahedron, the rhombic dodecahedron, the hexagonal prism. Remark on the Kelvin problem (truncated octahedra) and the Weaire–Phelan structure (1993) that beats it.

**Interactive.** `honeycomb-3d`: choose a solid and see it fill a box.

**Links.** 9.9, 11.8, 12.7.

### 12.4 Higher Honeycombs

**Goal.** Describe regular honeycombs in 4D and above.

**Content.** In 4-space there are three regular honeycombs: the tesseractic $\{4,3,3,4\}$, the 16-cell honeycomb $\{3,3,4,3\}$, and the 24-cell honeycomb $\{3,4,3,3\}$. In dimension 5 and above only the cubic honeycomb $\{4,3,\dots,3,4\}$ is regular. The 24-cell is a space-filler, one more place where dimension 4 stands out (13.4).

**Interactive.** A slicing animation of the 24-cell honeycomb (stretch goal) using the `slicer` machinery from 6.2.

**Links.** 6.2, 13.4.

### 12.5 Lattices

**Goal.** Introduce lattices as periodic point sets.

**Content.** A lattice is the set of integer combinations of a basis $\bv{b}_1,\dots,\bv{b}_n$ of $\R^n$. Fundamental parallelepiped; covolume $|\det B|$. Examples: $\Z^n$, the hexagonal lattice, the face-centered cubic lattice $D_3$ (integer vectors with even coordinate sum), more generally $D_n$, and $A_n$. Different bases give the same lattice. A preview of $E_8$ (13.5).

**Interactive.** `lattice-2d`: drag basis vectors and see the fundamental cell and its area; a `python run` cell computing a covolume.

**Links.** 13.5, 19.7.

### 12.6 Sphere Packing

**Goal.** Define packing density and kissing number and survey what is known.

**Content.** The density of a packing is the fraction of space covered. Dimension 1: 1. Dimension 2: hexagonal packing with density $\pi/\sqrt{12}\approx0.9069$. Dimension 3: face-centered cubic with $\pi/\sqrt{18}\approx0.7405$ (the Kepler conjecture, proved by Hales and collaborators). Dimension 8: $E_8$ with $\pi^4/384\approx0.2537$ and dimension 24: the Leech lattice with $\pi^{12}/12!\approx0.0019$, both proved optimal in 2016. Kissing number (spheres touching one sphere): 2, 6, 12 in dimensions 1, 2, 3, worked by hand; 24 in 4D; 240 in 8D; 196560 in 24D, stated. Link to 8.6: in high dimension there is more room in the "corners".

**Interactive.** `kissing-2d-3d`: arrange spheres around a central one.

**Links.** 8.6, 13.5, 19.6, 20.5.

### 12.7 Voronoi Cells

**Goal.** Cut space into the regions nearest to each point.

**Content.** The Voronoi cell of a point is the set of points closer to it than to any other point of the set. For a lattice all cells are congruent. Voronoi cells: of $\Z^n$ a cube; of the hexagonal lattice a hexagon; of the face-centered cubic lattice a rhombic dodecahedron; of the body-centered cubic lattice a truncated octahedron; of $D_4$ a 24-cell. Delaunay triangulation as the dual. Applications to nearest-neighbor classification (19.3).

**Interactive.** `voronoi-2d`: drag sites. A `python run` cell using SciPy's Voronoi.

**Links.** 12.3, 12.4, 19.3.

### 12.8 Space-Filling Curves

**Goal.** Show that a curve can fill a square.

**Content.** Peano (1890) and Hilbert (1891) curves are continuous maps from $[0,1]$ onto $[0,1]^2$, built as limits of piecewise curves. They are not one-to-one; a continuous one-to-one map from the interval onto the square does not exist (stated). Contrast: a bijection (without continuity) exists by Cantor (1877), so dimension is about continuity, not counting points. Locality-preserving ordering of cells, used in databases and graphics. Extension to $n$ dimensions.

**Interactive.** `hilbert-curve` with a level slider; a `python run` cell computing the Hilbert index.

**Links.** 17.3, 19.3.

### 12.9 Hyperbolic Tilings

**Goal.** [Remark] See that $(p-2)(q-2)>4$ gives tilings of the hyperbolic plane.

**Content.** For $\{p,q\}$ with $(p-2)(q-2)>4$ the polygons do not close up flat; the tiling exists in the hyperbolic plane, for example $\{7,3\}$, $\{5,4\}$. The Poincaré disk model draws infinitely many tiles in a bounded disk. Three regimes: spherical when the quantity is less than 4 (Platonic solids), flat when it equals 4, hyperbolic when greater. Mention (do not reproduce) Escher's *Circle Limit* prints.

**Interactive.** `poincare-tiling` (stretch goal).

**Links.** 9.7, 11.3, 12.1.

### 12.10 Exercises

12 to 18 problems. Suggested: show that regular pentagons do not tile the plane; find all vertex configurations with three polygons; compute the density of the square lattice packing and of the hexagonal packing; find the kissing number in the plane by a hand argument; compute the Voronoi cell of a given 2D lattice; describe the first three steps of the Hilbert curve; an experiment estimating the density of random sphere packings.

---

## Chapter 13. Special Dimensions

**Purpose.** Tell the story of the dimensions that stand out: 3 and 7 for the cross product, 1, 2, 4, 8 for number systems, 4 for polytopes and topology, 8 and 24 for lattices. The chapter is descriptive. Where a result needs deep machinery the text states it, gives the idea, and cites it.

**Prerequisites.** Chapters 10, 11, 12. Several sections are [Remark].

### 13.1 Cross Product

**Goal.** Explain why the cross product exists only in dimensions 3 and 7.

**Content.** In $\R^3$, $\bv{a}\times\bv{b}$ is bilinear, perpendicular to both, and $\norm{\bv{a}\times\bv{b}}^2=\norm{\bv{a}}^2\norm{\bv{b}}^2-\ip{\bv{a}}{\bv{b}}^2$. A product with these properties exists in $\R^n$ only for $n=3$ and $n=7$ (stated; 7D via octonions, as a remark). The reason the naive idea fails in 4D: the perpendicular complement of two vectors is a plane, not a line. What works in every dimension is the wedge product $\bv{a}\wedge\bv{b}$, which has $\binom n2$ components; in 3D $\binom32=3$ coincides with the dimension, the same coincidence as the rotation axis (10.5).

**Interactive.** A `python run` cell verifying the identity numerically in 3D.

**Links.** 7.4, 10.5, 15.4.

### 13.2 Division Algebras

**Goal.** Introduce complex numbers, quaternions, and octonions.

**Content.** Complex numbers as the plane with multiplication that rotates and scales. Quaternions $\mathbb{H}$: four dimensions, $i^2=j^2=k^2=ijk=-1$, noncommutative. Octonions: eight dimensions, not even associative (remark). In all three, $\norm{xy}=\norm{x}\norm{y}$. Unit quaternions form $S^3$, and $\bv{v}\mapsto q\bv{v}q^{-1}$ rotates 3-space, while $\bv{x}\mapsto p\bv{x}q$ gives all rotations of 4-space (10.4).

**Interactive.** `quaternion-rotation`; a `python run` cell with the Hamilton product.

**Links.** 10.4, 18.5, 19.5.

### 13.3 Why 1, 2, 4, 8

**Goal.** [Remark] State the theorem that the pattern stops.

**Content.** Hurwitz's theorem: a normed algebra over the reals in which every nonzero element has an inverse exists only in dimensions 1, 2, 4, and 8. The Cayley–Dickson doubling loses one property each time: ordering at 2, commutativity at 4, associativity at 8, and at 16 (the sedenions) nonzero elements multiply to zero. The same four dimensions give the Hopf fibrations (13.7). Among the spheres, only $S^1$, $S^3$, and $S^7$ (the unit spheres of $\mathbb{C}$, $\mathbb{H}$, $\mathbb{O}$) have a continuous choice of $n$ independent tangent directions at every point (stated).

**Interactive.** None.

**Links.** 13.7.

### 13.4 Dimension 4

**Goal.** Collect the oddities of 4-space.

**Content.** The 24-cell is self-dual and has no analogue elsewhere (11.4); it tiles space (12.4); its vertices are the 24 unit Hurwitz quaternions, and the 120 vertices of the 600-cell are the unit icosians. Rotations of 4-space are pairs of unit quaternions (10.4). Beyond the three families (simplex, cube, cross-polytope) dimension 4 has three exceptional regular polytopes (24-cell, 120-cell, 600-cell), more than any other dimension (dimension 3 has two). It is also the only dimension above 2 with extra regular honeycombs. Topologically special (13.8). Use this section as a hub that points to the earlier occurrences.

**Interactive.** `polytope-4d` set to the 24-cell.

**Links.** 10.4, 11.4, 12.4, 13.8.

### 13.5 Dimensions 8 and 24

**Goal.** [Remark] Describe $E_8$ and the Leech lattice.

**Content.** $E_8$: the lattice of vectors in $\Z^8\cup(\Z+\tfrac12)^8$ whose coordinates sum to an even integer. It has 240 shortest vectors: 112 of the form $(\pm1,\pm1,0^6)$ in any positions, and 128 of the form $(\pm\tfrac12)^8$ with an even number of minus signs. Kissing number 240 and densest packing in 8D. The Leech lattice in 24D has kissing number 196560, has no roots (no vectors of squared length 2, its shortest vectors having squared length 4 in the standard scaling), and is built from the binary Golay code (19.6). Descriptions only, no proofs. One sentence on the Monster group.

**Interactive.** `e8-projection`: the 240 roots projected to the plane in the Coxeter projection; a `python run` cell generating and counting the roots.

**Links.** 12.5, 12.6, 19.6.

### 13.6 Hairy Ball Theorem

**Goal.** State and illustrate the theorem informally.

**Content.** Every continuous tangent vector field on the 2-sphere vanishes somewhere; one cannot comb a hairy ball flat. The same holds for every even-dimensional sphere $S^{2k}$; it fails on $S^1$, $S^3$, $S^5$, and every odd sphere. On $S^3$, the field $\bv{x}\mapsto i\bv{x}$ (quaternion multiplication) never vanishes. Idea of why: the Euler characteristic of $S^{2k}$ is 2, not 0 (9.5), and a nowhere-zero field forces $\chi=0$ (Poincaré–Hopf, stated).

**Interactive.** `hairy-ball`: a combed sphere with the zero marked.

**Links.** 9.5, 13.2.

### 13.7 Hopf Fibration

**Goal.** [Optional] Show how $S^3$ is made of linked circles.

**Content.** The map $S^3\to S^2$ whose fibers (preimages of points) are great circles. Any two fibers are linked once (7.7). After stereographic projection to $\R^3$ the fibers become nested tori filled with linked circles (Villarceau circles). Isoclinic rotations (10.4) slide points along fibers. Three siblings from $\mathbb{C}$, $\mathbb{H}$, $\mathbb{O}$: $S^1\to S^3\to S^2$, $S^3\to S^7\to S^4$, $S^7\to S^{15}\to S^8$. The state space of a qubit is a Hopf fibration (18.6).

**Interactive.** `hopf-fibration`: pick a point on $S^2$ and see its fiber circle after stereographic projection.

**Links.** 7.7, 10.4, 18.6.

### 13.8 Exotic $\R^4$

**Goal.** [Remark] Explain why dimensions 3 and 4 are special in topology.

**Content.** Smooth structure versus topological structure. For $n\ne4$ there is essentially one smooth structure on $\R^n$; $\R^4$ has uncountably many (result built on work of Donaldson, Freedman, and Taubes). The Poincaré conjecture was proved in dimensions $\ge5$ by Smale (1961), in the topological category in dimension 4 by Freedman (1982), and in dimension 3 by Perelman (2003); the smooth 4D case is open. Milnor (1956) found exotic 7-spheres. Heuristic: in dimension $\ge5$ there is room to untangle; in dimension $\le3$ geometry is rigid; dimension 4 is neither. Keep it as a remark and avoid claims beyond the cited results.

**Interactive.** None.

**Links.** 13.4.

### 13.9 Exercises

12 to 18 problems. Suggested: verify the cross-product identity for given vectors; multiply two quaternions; show that unit quaternions are closed under multiplication; verify that the $E_8$ roots number 240; show that $q$ and $-q$ give the same rotation; show that $x\mapsto ix$ has no fixed point on $S^3$; an experiment generating the $E_8$ roots and computing all their pairwise inner products.


---

# Part Three: Applications

Part Three uses the geometry of Part Two to see why dimension matters in other subjects. Chapters 14 and 15 supply the calculus and linear algebra that the earlier chapters used informally and complete the proofs promised in Chapter 8. Chapters 16 to 20 are applications: probability, graphs, physics, computer science, and engineering. In every chapter the rule is the same: start from a geometric picture from Parts One and Two, show the question in an applied setting, and finish with something the reader can run.

Throughout Part Three, separate clearly what is established mathematics, what is standard practice, and what is speculation.

---

## Chapter 14. Calculus

**Purpose.** Develop the calculus of functions of several variables with just enough depth to find extreme values, integrate over regions of $\R^n$, and prove the volume and surface area formulas of Chapter 8.

**Prerequisites.** Single-variable calculus. 8.1 and 8.9 supply motivation.

### 14.1 Several Variables

**Goal.** Describe functions $f:\R^n\to\R$ with pictures that work in any dimension.

**Content.** The graph of a function of $n$ variables lives in $\R^{n+1}$; for two variables it is a surface, for three variables it cannot be drawn. Level sets $\{f=c\}$ have dimension $n-1$ and replace the graph. Examples: $f(\bv{x})=\norm{\bv{x}}^2$ (level sets are spheres), $f(\bv{x})=x_1x_2$ (hyperbolas, a saddle), $f(\bv{x})=x_1+\dots+x_n$ (parallel hyperplanes). Contour plots as slices of the graph.

**Interactive.** `contour-plot` with a 3D surface toggle.

**Links.** 6.2.

### 14.2 Gradients

**Goal.** Define partial derivatives and the gradient and see what the gradient means.

**Content.** Partial derivatives; the gradient $\nabla f$ as the vector of partials. The linear approximation $f(\bv{x}+\bv{h})\approx f(\bv{x})+\ip{\nabla f(\bv{x})}{\bv{h}}$. The directional derivative $D_{\bv{u}}f=\ip{\nabla f}{\bv{u}}$ is largest in the direction of $\nabla f$, so the gradient points in the direction of steepest ascent. The gradient is perpendicular to level sets (chain rule along a curve in the level set). Example: $\nabla\norm{\bv{x}}^2=2\bv{x}$.

**Interactive.** `gradient-field-2d`: a draggable point with its gradient arrow and level curve.

**Links.** 15.2, 20.3.

### 14.3 Optimization

**Goal.** Find maxima and minima, with and without constraints.

**Content.** Critical points $\nabla f=0$; second-derivative test through the Hessian (positive definite gives a minimum, with the eigenvalue meaning from 15.6). Lagrange multipliers: at an extreme point of $f$ on $\{g=c\}$, $\nabla f=\lambda\nabla g$. Examples: maximize $x_1+\dots+x_n$ on the unit sphere to get $\sqrt n$ (the cube diagonal of 8.5); maximize a product $x_1\cdots x_n$ with fixed sum to get the inequality of arithmetic and geometric means. Remark: in high dimension most critical points are saddles (19.6, 20.3).

**Interactive.** `lagrange-2d`: constraint curve and level curves that touch it.

**Links.** 8.5, 15.6, 20.3.

### 14.4 Multiple Integrals

**Goal.** Integrate over regions of $\R^n$.

**Content.** Iterated integrals and Fubini's theorem (stated). The volume of a region as the integral of 1. The corner simplex has volume $1/n!$ by iterating integrals, which matches 8.9. Change of variables: the Jacobian determinant is the local volume scaling (15.4). Example: the Gaussian integral over the plane by polar coordinates (prepares 14.7). A grid of $m$ cells per axis has $m^n$ cells, which explains why numerical integration in high dimension is hard (16.5).

**Interactive.** `riemann-boxes`: refine a grid in 1D, 2D, 3D and count cells.

**Links.** 8.9, 15.4, 16.5.

### 14.5 Volume by Slicing

**Goal.** Compute volumes by integrating the areas of slices and prove the ball recursion.

**Content.** Cavalieri: $\vol(K)=\int A(t)\,dt$. For the ball, the slice at height $t$ is a ball of dimension $n-1$ and radius $\sqrt{1-t^2}$, so $V_n=\int_{-1}^1V_{n-1}(1-t^2)^{(n-1)/2}dt$. A cleaner route slices by two coordinates at once: the slice over the point $(x,y)$ with $x^2+y^2\le1$ is an $(n-2)$-ball of radius $\sqrt{1-x^2-y^2}$, so
$$V_n=\int_{x^2+y^2\le1}V_{n-2}\,(1-x^2-y^2)^{(n-2)/2}\,dx\,dy=2\pi V_{n-2}\int_0^1(1-r^2)^{(n-2)/2}r\,dr=\frac{2\pi}{n}V_{n-2}.$$
This proves the recursion used in 8.1. Also the volume of cones and pyramids: $\frac1n\times$ base $\times$ height.

**Interactive.** A `python run` cell that integrates numerically and compares.

**Links.** 6.2, 8.1.

### 14.6 Hyperspherical Coordinates

**Goal.** [Optional] Describe $\R^n$ in coordinates adapted to spheres.

**Content.** $n-1$ angles and a radius; the volume element is $r^{n-1}\,dr\,d\sigma$ where $d\sigma$ is surface measure on $S^{n-1}$. Integrating the radial part gives $V_n=S_{n-1}/n$. Explicit formulas for $n=2,3$ and the general pattern with products of sines. The area $S_{n-1}$ peaks at $n=7$ (8.1).

**Interactive.** A `python run` cell estimating $S_{n-1}$ by Monte Carlo.

**Links.** 8.1, 18.3.

### 14.7 Gaussian Integral

**Goal.** [Optional] Prove the volume formula of the unit ball.

**Content.** $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$ by squaring and passing to polar coordinates. Then $\int_{\R^n}e^{-\norm{\bv{x}}^2}d\bv{x}=\pi^{n/2}$. Compute the same integral in hyperspherical coordinates: $S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}dr=\tfrac12S_{n-1}\Gamma(\tfrac n2)$. Equating, $S_{n-1}=\frac{2\pi^{n/2}}{\Gamma(n/2)}$ and $V_n=\frac{S_{n-1}}n=\frac{\pi^{n/2}}{\Gamma(\frac n2+1)}$. Properties of the Gamma function used: $\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}dt$, $\Gamma(s+1)=s\Gamma(s)$, $\Gamma(\tfrac12)=\sqrt\pi$. This completes the stated result of Chapter 5 and 8.1.

**Interactive.** A `python run` cell comparing the formula with SciPy.

**Links.** 8.1, 16.4.

### 14.8 Exercises

12 to 18 problems. Suggested: compute a gradient and a tangent plane; find the extreme values of a function on a sphere by Lagrange multipliers; use AM–GM via Lagrange; compute the volume of the corner simplex by integrating; derive the recursion for $V_n$; derive the formula for the volume of a pyramid; use the Gaussian integral to get $\Gamma(\tfrac12)$; an experiment estimating $V_{10}$ by Monte Carlo and by the formula.

---

## Chapter 15. Linear Algebra

**Purpose.** Present linear algebra as the geometry of $\R^n$: spans and dimension, angles, transformations, volumes, and rotations. This is a geometric tour, not a full course; it assembles the tools the rest of Part Three uses.

**Prerequisites.** Part One vectors; Chapter 10 for rotations.

### 15.1 Span and Dimension

**Goal.** Define dimension as the number of independent directions.

**Content.** Linear combinations, span, linear independence, basis. Dimension equals the size of any basis (stated). Subspaces: lines, planes, hyperplanes through the origin; flats from Part 1 are shifted subspaces. Coordinates relative to a basis. Spaces of other things also have dimension: polynomials of degree at most $n$ form a space of dimension $n+1$; signals sampled at $n$ points form $\R^n$ (20.5). Rank.

**Interactive.** `span-explorer`: pick vectors in $\R^3$ and see their span. A `python run` cell computing a rank.

**Links.** 19.1, 20.5.

### 15.2 Dot Product

**Goal.** Define angle and perpendicularity in $\R^n$.

**Content.** $\ip{\bv{x}}{\bv{y}}=\sum x_iy_i=\norm{\bv{x}}\norm{\bv{y}}\cos\theta$. The Cauchy–Schwarz inequality is what makes the angle formula meaningful. Projection onto a vector. Gram–Schmidt turns a basis into an orthonormal basis. The Pythagorean theorem generalizes to orthogonal vectors.

**Interactive.** A `python run` cell computing angles between vectors in dimensions 2 to 1000.

**Links.** 8.5, 8.7, 16.3, 19.2.

### 15.3 Matrices

**Goal.** See matrices as transformations.

**Content.** A matrix as a linear map; its columns are the images of the basis vectors. Composition is multiplication, which is not commutative (10.7). Scalings, rotations, reflections, shears, and projections as matrices. Image and kernel. Inverse. A matrix sends the unit cube to a parallelepiped and the unit ball to an ellipsoid.

**Interactive.** `matrix-playground`: edit a $2\times2$ or $3\times3$ matrix and watch the cube and ball transform.

**Links.** 10.7, 15.4.

### 15.4 Determinants

**Goal.** Interpret the determinant as signed volume scaling.

**Content.** $|\det A|$ is the factor by which volumes change; the sign records whether orientation is reversed (7.4, 10.3). $\det(AB)=\det A\det B$. A matrix with determinant 0 collapses space to lower dimension. The volume of a parallelepiped spanned by $k$ vectors in $\R^n$ is $\sqrt{\det(A^TA)}$. Hadamard's inequality: $|\det A|\le\prod\norm{\bv{a}_i}$, with equality for perpendicular columns, so among parallelepipeds with given edge lengths the cube has the largest volume. The ball $B^n$ is sent to an ellipsoid of volume $|\det A|V_n$.

**Interactive.** `matrix-playground` with area and volume readouts.

**Links.** 14.4, 7.4.

### 15.5 Orthogonal Matrices

**Goal.** Connect matrices to the rotations and reflections of Chapter 10.

**Content.** $Q^TQ=I$: columns orthonormal; $Q$ preserves dot products and lengths; $\det Q=\pm1$. The set $O(n)$ of orthogonal matrices contains the rotations $SO(n)$ ($\det=+1$) and reflections. The count of parameters $\binom n2$ (10.5). Householder reflections; QR decomposition.

**Interactive.** A `python run` cell producing random orthogonal matrices from the QR decomposition of a Gaussian matrix and checking $Q^TQ=I$.

**Links.** 10.1 to 10.6.

### 15.6 Eigenvalues

**Goal.** [Optional] Find the axes of a transformation and of a quadratic form.

**Content.** $A\bv{v}=\lambda\bv{v}$; characteristic polynomial. The spectral theorem: a symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors (stated with a sketch). The set $\{\bv{x}:\bv{x}^TA\bv{x}=1\}$ is an ellipsoid with axes along eigenvectors and semi-axes $1/\sqrt{\lambda_i}$ when $A$ is positive definite. Application to the second-derivative test (14.3). Rotations have complex eigenvalues $e^{\pm i\theta}$, which explains the block form of 10.5.

**Interactive.** `ellipse-eigen`: change a symmetric matrix and watch the ellipse axes.

**Links.** 10.5, 14.3, 16.7.

### 15.7 Singular Values

**Goal.** [Optional] Describe any matrix as rotate, stretch, rotate.

**Content.** $A=U\Sigma V^T$: the unit ball maps to an ellipsoid with semi-axes the singular values $\sigma_i$, and $|\det A|=\prod\sigma_i$. Best rank-$k$ approximation (Eckart–Young, stated). Singular vectors give PCA (19.4). Image compression by truncating the SVD of a small generated image.

**Interactive.** `svd-ellipse`; a `python run` cell for compression.

**Links.** 16.7, 19.4.

### 15.8 Exercises

12 to 18 problems. Suggested: find a basis for a given subspace; compute an angle in $\R^5$; compute a volume as a determinant; show $\det$ of an orthogonal matrix is $\pm1$; find the principal axes of a quadratic form; verify Hadamard's inequality numerically; an experiment on the angles between random vectors.

---

## Chapter 16. Probability and Statistics

**Purpose.** Turn the simulations of Chapter 8 into theorems about random points and show how they shape statistics and numerical integration.

**Prerequisites.** Basic probability (expectation, variance, independence); the chapter reviews what it uses. Chapter 8; 14.7 for 16.4.

### 16.1 Random Points

**Goal.** Sample uniformly from the cube, the ball, and the sphere, and see why naive sampling fails.

**Content.** In the cube, draw independent uniform coordinates. On the sphere, draw a Gaussian vector and normalize; this works because the Gaussian density depends only on the length. In the ball, scale a sphere point by $U^{1/n}$, because the fraction of volume within radius $r$ is $r^n$. Rejection sampling (sample in the cube, keep points in the ball) accepts with probability $V_n/2^n$ (8.2), which collapses in high dimension.

**Interactive.** `high-dim-sampler`.

**Links.** 8.2, 8.4.

### 16.2 Distance Concentration

**Goal.** Prove the distance statements of 8.8.

**Content.** For independent uniform points in $[0,1]^n$, each coordinate difference $z$ has $\mathbb{E}z^2=\tfrac16$ and $\mathbb{E}z^4=\tfrac1{15}$, so $\mathbb{E}\norm{\bv{x}-\bv{y}}^2=\tfrac n6$ and $\operatorname{Var}\norm{\bv{x}-\bv{y}}^2=n\left(\tfrac1{15}-\tfrac1{36}\right)=\tfrac{7n}{180}$. The relative fluctuation shrinks like $1/\sqrt n$. Chebyshev's inequality gives the rigorous form. Consequence: ratio of nearest to farthest distance tends to 1.

**Interactive.** Histogram of distances by $n$.

**Links.** 8.8, 19.3.

### 16.3 Random Directions

**Goal.** Prove near-orthogonality.

**Content.** For independent uniform unit vectors $\bv{u},\bv{v}$, by symmetry $\mathbb{E}\ip{\bv{u}}{\bv{v}}=0$ and $\mathbb{E}\ip{\bv{u}}{\bv{v}}^2=\tfrac1n$. Chebyshev: $P(|\ip{\bv{u}}{\bv{v}}|>\epsilon)\le\frac1{n\epsilon^2}$. Stated: with a stronger tail bound one can place exponentially many vectors in $\R^n$ that are pairwise nearly perpendicular. Link to word embeddings (19.5).

**Interactive.** Angle histograms from 8.7.

**Links.** 8.7, 19.5.

### 16.4 Gaussian Shell

**Goal.** Show that a standard Gaussian in high dimension lives on a thin spherical shell.

**Content.** For $\bv{G}\sim N(0,I_n)$, $\norm{\bv{G}}^2=\sum G_i^2$ has mean $n$ and variance $2n$, so $\norm{\bv{G}}\approx\sqrt n$ with fluctuation of order 1 (standard deviation tends to $1/\sqrt2$). The density is largest at the origin, but the probability of being near the origin is tiny: the volume of the shell at radius $r$ grows like $r^{n-1}$, which beats the density's decrease; the radial density $r^{n-1}e^{-r^2/2}$ peaks at $\sqrt{n-1}$. Same integral as 14.7.

**Interactive.** Histogram of $\norm{\bv{G}}$ for $n=1,\dots,1000$.

**Links.** 8.3, 14.7, 20.5.

### 16.5 Monte Carlo

**Goal.** Compare random sampling with grids for integration.

**Content.** The Monte Carlo estimate of $\int_{[0,1]^n}f$ is the average of $f$ at $N$ random points. Its error is about $\sigma/\sqrt N$ regardless of $n$ (central limit theorem). A grid with $m$ points per axis has $N=m^n$ points; for smooth integrands the trapezoid-rule error is of order $N^{-2/n}$, so the two rates are equal at $n=4$ and Monte Carlo wins beyond. Example: estimating $\pi$ and $V_n$ by hit-or-miss, and why the latter fails in high dimension (8.2).

**Interactive.** `monte-carlo-vs-grid`: a race between the two methods.

**Links.** 8.2, 14.4.

### 16.6 Pólya's Walk

**Goal.** Show that dimension decides whether a random walker comes home.

**Content.** A simple random walk on $\Z^d$ returns to the origin with probability 1 for $d=1,2$ and with probability less than 1 for $d\ge3$ (about 0.3405 for $d=3$). Heuristic: the probability of being at the origin at time $2m$ decays like $m^{-d/2}$, and $\sum m^{-d/2}$ diverges exactly when $d\le2$. By simulation: run many walks and report the fraction that return within $N$ steps. The saying that a drunk man finds his way home but a drunk bird may be lost (attributed to Kakutani).

**Interactive.** `random-walk-d`: animate walkers in 1D, 2D, 3D with return statistics.

**Links.** 7.2, 17.1.

### 16.7 Multivariate Gaussians

**Goal.** [Optional] Describe correlated Gaussian data.

**Content.** Mean and covariance matrix $\Sigma$. Density $\propto\exp\!\left(-\tfrac12(\bv{x}-\bv\mu)^T\Sigma^{-1}(\bv{x}-\bv\mu)\right)$ with ellipsoidal level sets whose axes are the eigenvectors of $\Sigma$ (15.6). Linear maps of Gaussians are Gaussian. Whitening. Principal components are the eigenvectors of the covariance matrix (19.4). Remark: with fewer samples than dimensions the sample covariance is singular.

**Interactive.** `gaussian-2d`.

**Links.** 15.6, 19.4.

### 16.8 Johnson–Lindenstrauss

**Goal.** [Remark] State the surprising dimension-reduction result.

**Content.** For any $N$ points in $\R^n$ and any $\epsilon>0$ there is a linear map into dimension $k=O(\epsilon^{-2}\log N)$ that changes all pairwise distances by factors within $1\pm\epsilon$; a random Gaussian matrix scaled by $1/\sqrt k$ works with high probability. The proof idea uses the concentration of 16.4. The target dimension depends on $N$ and $\epsilon$ but not on $n$.

**Interactive.** A `python run` cell projecting 1000 points and reporting the largest distortion.

**Links.** 6.9, 19.4.

### 16.9 Exercises

12 to 18 problems. Suggested: derive $\mathbb{E}z^2=\tfrac16$ and $\mathbb{E}z^4=\tfrac1{15}$; show $\mathbb{E}\ip{\bv{u}}{\bv{v}}^2=\tfrac1n$; find the median radius of a Gaussian in 100 dimensions; compare errors of Monte Carlo and a grid in dimension 6; simulate return probabilities of the walk in dimensions 1 to 4; an experiment on Johnson–Lindenstrauss distortion versus $k$.

---

## Chapter 17. Graph Theory

**Purpose.** Study the discrete skeleton of the cube and of other polytopes and use it to introduce graph vocabulary, counting, planarity, coloring, and codes.

**Prerequisites.** Cubes from Part 1; 11.3. Graph terms (vertex, edge, path, cycle, connected) are defined on first use.

### 17.1 Hypercube Graphs

**Goal.** Define $Q_n$ and relate its distance to Hamming distance.

**Content.** Vertices are bit strings of length $n$ ($2^n$ of them); two are adjacent if they differ in one bit. Each vertex has degree $n$, so there are $n2^{n-1}$ edges. These are exactly the vertices and edges of the cube $[0,1]^n$. Graph distance equals Hamming distance (the number of positions where the strings differ); Euclidean distance is its square root (8.5). Recursive construction: two copies of $Q_{n-1}$ joined by a perfect matching.

**Interactive.** `hypercube-graph`: view $Q_1,\dots,Q_5$ and highlight a Hamming ball; a `python run` cell building $Q_n$ and checking the counts.

**Links.** 8.5, 10.8, 19.2.

### 17.2 Shortest Paths

**Goal.** Count shortest paths in the hypercube.

**Content.** Between two vertices at Hamming distance $d$ there are exactly $d!$ shortest paths (flip the differing bits in any order). The diameter is $n$. The number of vertices at distance $k$ from a given vertex is $\binom nk$ and the Hamming ball of radius $r$ contains $\sum_{i\le r}\binom ni$ vertices. Breadth-first search to confirm for small $n$.

**Interactive.** A `python run` cell that counts shortest paths by breadth-first search.

**Links.** 17.7.

### 17.3 Gray Codes

**Goal.** Visit every vertex of the cube once, one bit at a time.

**Content.** A Gray code lists all $n$-bit strings so that consecutive strings differ in one bit; it is a Hamiltonian cycle on $Q_n$ for $n\ge2$. The reflected binary construction: list the code for $n-1$ with a 0 in front, then the same list reversed with a 1 in front. Closed form: the $i$-th code word is $i\oplus(i\gg1)$. Uses: rotary encoders, the Tower of Hanoi, Karnaugh maps. Relation to 12.8 (a locality-preserving order).

**Interactive.** `gray-code-walk`: animate the walk on the cube.

**Links.** 12.8.

### 17.4 Polytope Graphs

**Goal.** Connect polytopes to graphs and planarity.

**Content.** The graph of a polytope consists of its vertices and edges. For a 3D polytope this graph is planar (draw its Schlegel diagram, 6.5) and 3-connected; Steinitz's theorem (stated) says every 3-connected planar graph arises this way. $Q_3$ is planar and $Q_4$ is not: $Q_4$ has 16 vertices and 32 edges, and a bipartite planar graph has at most $2V-4=28$ edges (17.5). Balinski's theorem (stated): the graph of a $d$-dimensional polytope is $d$-connected.

**Interactive.** `planarity-game` from 7.3.

**Links.** 6.5, 7.3, 17.5.

### 17.5 Euler's Formula

**Goal.** Prove Euler's formula for planar graphs and draw consequences.

**Content.** For a connected plane graph $V-E+F=2$. Proof by induction on the number of edges: a tree has $V-E=1$ and one face; otherwise remove an edge on a cycle, which lowers $E$ and $F$ each by 1. Consequences: $E\le3V-6$ for planar graphs with $V\ge3$; so $K_5$ (10 edges, bound 9) is not planar; a bipartite planar graph has $E\le2V-4$ so $K_{3,3}$ (9 edges, bound 8) is not planar. Connection to 11.3 and the surface version in 9.5.

**Interactive.** `euler-counter`: draw a graph and count $V-E+F$.

**Links.** 9.5, 11.3.

### 17.6 Coloring

**Goal.** Color the hypercube and see what coloring means.

**Content.** A graph is bipartite exactly when it has no odd cycle. $Q_n$ is bipartite: color a string by the parity of its number of 1s. Each color class has $2^{n-1}$ vertices. A perfect matching exists (pair strings that differ in the first bit). The four color theorem for planar graphs, stated (Appel and Haken, 1976).

**Interactive.** `graph-colorer`.

**Links.** 17.1.

### 17.7 Far-Apart Vertices

**Goal.** Choose vertices far apart as the idea of an error-correcting code.

**Content.** A code is a set $C\subseteq\{0,1\}^n$; its minimum distance is the least Hamming distance between two code words. A code with minimum distance $d$ corrects $t=\lfloor(d-1)/2\rfloor$ errors, because the Hamming balls of radius $t$ around the code words do not overlap. The Hamming bound $|C|\sum_{i\le t}\binom ni\le2^n$. The $[7,4]$ Hamming code has $|C|=16$, $d=3$, $t=1$ and $16\cdot(1+7)=128=2^7$, so the balls fill the cube exactly: a perfect code. Sphere packing in the cube (12.6). Lead-in to 19.6.

**Interactive.** `hamming-ball-packing`; a `python run` cell building the Hamming code and checking $d=3$.

**Links.** 12.6, 19.6, 20.5.

### 17.8 Exercises

12 to 18 problems. Suggested: count edges of $Q_n$; show $Q_n$ has no odd cycles; count shortest paths between antipodal vertices; construct a Gray code for $n=4$; prove $E\le3V-6$; show $K_5$ is not planar; verify the Hamming bound for the Hamming code; an experiment finding the diameter and the number of shortest paths by breadth-first search.

---

## Chapter 18. Physics

**Purpose.** Show where dimension does real work in physics: the geometry of spacetime, the dimension of the space of states, extra dimensions as a proposal, the shape of the universe, and rotations and spin. Keep established physics and speculation clearly apart.

**Prerequisites.** Chapters 9, 10, 13. Matrix notation from Chapter 15 is helpful.

### 18.1 Spacetime

**Goal.** Describe special relativity as geometry in four dimensions with a different distance.

**Content.** Events have coordinates $(t,x,y,z)$. The interval $ds^2=-c^2\,dt^2+dx^2+dy^2+dz^2$ is not a Euclidean distance: it can be zero for distinct events (light cones), and its sign separates timelike, spacelike, and null separations. Lorentz transformations preserve the interval; in one space dimension a boost acts like $\begin{pmatrix}\cosh\phi&\sinh\phi\\ \sinh\phi&\cosh\phi\end{pmatrix}$, a hyperbolic rotation. Time dilation derived from the invariance of the interval. Time is the fourth coordinate of spacetime, not the fourth spatial dimension of this book (6.6).

**Interactive.** `minkowski-diagram`: a boost slider with light cones; a `python run` cell computing proper time (the twin problem).

**Links.** 6.6, 10.1.

### 18.2 Phase Space

**Goal.** Describe the state of a system as a point in a high-dimensional space.

**Content.** The configuration space of a system has one dimension per degree of freedom (7.9); $N$ particles in 3D give $3N$. Phase space adds momenta: $6N$ dimensions. A trajectory is a curve in phase space, and conserved quantities such as energy confine it to a hypersurface. Harmonic oscillator and pendulum phase portraits. Liouville's theorem (stated): Hamiltonian flow preserves phase-space volume, which ties to determinants (15.4).

**Interactive.** `phase-portrait`: a pendulum with adjustable energy; a `python run` cell integrating motion.

**Links.** 7.9, 20.1.

### 18.3 Extra Dimensions

**Goal.** Present the Kaluza–Klein idea and state what is and is not established.

**Content.** A long thin cylinder looks like a line from far away (9.1); a tiny extra dimension curled into a circle might be invisible at low energy. Kaluza (1921) and Klein (1926) showed that gravity in 5 dimensions with one dimension curled into a circle looks, in 4 dimensions, like gravity plus electromagnetism. String theory in its standard formulations needs 10 dimensions (superstrings) or 26 (the bosonic string), and M-theory 11. Status: none of this has experimental confirmation, and experiments set limits on the size of extra dimensions. Side note: the inverse-square law of gravity follows from the surface area of a sphere growing like $r^{n-1}$ (14.6), and in more than three large spatial dimensions the force law changes; Ehrenfest (1917) argued that stable orbits and atoms single out three.

**Interactive.** `compactified-cylinder`: shrink a cylinder's radius and watch it become a line.

**Links.** 9.1, 14.6.

### 18.4 Shape of the Universe

**Goal.** Ask what the geometry and topology of space might be.

**Content.** Three constant-curvature candidates: flat (like $\R^3$), spherical (like $S^3$), hyperbolic (9.7). Observations are consistent with space being nearly flat, with the measured curvature parameter close to zero (check the current numbers before publishing). Curvature does not settle topology: a flat universe could be a 3-torus (9.9) of finite volume. A small multiply connected universe would create matching circles in the cosmic microwave background, and searches have not found them. The observable universe versus the whole universe. Keep the tone honest: this is an open question.

**Interactive.** `universe-wrap`: a 2D torus universe with repeated images, reusing the widget of 9.6.

**Links.** 9.6, 9.7, 9.9.

### 18.5 Rotations in Physics

**Goal.** Link rotations to angular momentum, the electromagnetic field, and spin.

**Content.** Rotation generators: three in 3D, six in 4D (10.5). They do not commute (10.7), which is the content of the angular-momentum commutation relations. The electromagnetic field has six components, $\bv{E}$ and $\bv{B}$, because it is an antisymmetric $4\times4$ object with $\binom42=6$ entries, and a Lorentz boost mixes them. Spin-$\tfrac12$: rotating by $2\pi$ changes the sign of the quantum state, so the relevant group is $SU(2)$, the unit quaternions, which doubly covers $SO(3)$ (13.2); the belt trick as a demonstration.

**Interactive.** `belt-trick` (stretch goal); a `python run` cell showing that $q$ and $-q$ give the same rotation.

**Links.** 10.5, 10.7, 13.2.

### 18.6 Bloch Sphere

**Goal.** [Remark] Show the state space of a qubit as a sphere.

**Content.** A qubit state $\alpha|0\rangle+\beta|1\rangle$ with $|\alpha|^2+|\beta|^2=1$ is a point of $S^3\subset\mathbb{C}^2$. Forgetting the overall phase gives a point on $S^2$, the Bloch sphere; this is the Hopf fibration (13.7). Quantum gates act as rotations of the sphere. The state space of $n$ qubits has complex dimension $2^n$.

**Interactive.** `bloch-sphere`: apply gates X, Y, Z, H and see the state vector rotate.

**Links.** 13.7.

### 18.7 Exercises

12 to 18 problems. Suggested: compute the interval between two events and classify it; derive time dilation; find the dimension of the phase space of a double pendulum; derive the force law for $n$ spatial dimensions from flux through a sphere; show that a Lorentz boost preserves $ds^2$; find the Bloch vector of a given state.

---

## Chapter 19. Computer Science

**Purpose.** Show how high-dimensional geometry governs data, search, compression, graphics, and coding.

**Prerequisites.** Chapters 8, 15, 16, 17.

### 19.1 Data as Points

**Goal.** See datasets as point clouds in $\R^n$.

**Content.** A record with $n$ numeric features is a point in $\R^n$. Examples: a $28\times28$ image is a point in $\R^{784}$; a document as a vector of word counts; one-hot categories as coordinate axes (vertices of a simplex). Rescale features so units do not dominate distances. Data often lies near a lower-dimensional shape (intrinsic dimension versus ambient dimension, 9.8).

**Interactive.** `image-as-point`: draw an $8\times8$ image and see its 64 coordinates.

**Links.** 6.7, 6.8, 9.8.

### 19.2 Distance and Similarity

**Goal.** Compare ways of measuring closeness.

**Content.** Euclidean distance $\ell_2$, Manhattan $\ell_1$, Chebyshev $\ell_\infty$, and their unit balls (in 3D: octahedron, ball, cube; in $n$ dimensions: cross-polytope, ball, cube, 11.5). Cosine similarity and angle (15.2). Hamming distance for bit strings (17.1). The metric axioms and the triangle inequality. Which measure to use depends on the data.

**Interactive.** `lp-balls`: slide $p$ and see the unit ball of the $\ell_p$ norm.

**Links.** 11.5, 15.2, 17.1.

### 19.3 Nearest Neighbors

**Goal.** Explain why nearest-neighbor search gets hard in high dimension.

**Content.** Brute force costs $O(Nn)$ per query. A k-d tree answers queries quickly in low dimension, but in high dimension it degrades toward brute force unless the number of points is exponential in $n$. Reasons: distance concentration (16.2, 8.8) makes nearest and farthest distances similar, and Voronoi cells have many neighbors (12.6, 12.7). Approximate methods: locality-sensitive hashing with random hyperplanes (two vectors at angle $\theta$ land on the same side of a random hyperplane with probability $1-\theta/\pi$). Summary of the three faces of the curse of dimensionality: geometric (Chapter 8), statistical (16.2 to 16.4), algorithmic (this section).

**Interactive.** `nn-race`: count distance evaluations of brute force and a k-d tree as $n$ grows.

**Links.** 8.8, 12.7, 16.2.

### 19.4 PCA

**Goal.** Reduce dimension by finding the best low-dimensional view of the data.

**Content.** The first principal component is the direction of maximum variance, the second is the best direction perpendicular to it, and so on. Equivalently, the best-fit subspace in the least-squares sense. Computation by the singular value decomposition of the centered data (15.7) or the eigenvectors of the covariance matrix (16.7). Explained variance and the scree plot. Random projection (16.8) as a cheaper alternative. Limitation: PCA is linear; mention that nonlinear methods exist for curved data (the Swiss roll).

**Interactive.** `pca-2d`; a `python run` cell on a synthetic dataset.

**Links.** 6.9, 15.7, 16.7.

### 19.5 Computer Graphics

**Goal.** Show where a fourth coordinate earns its keep in graphics.

**Content.** Homogeneous coordinates $(x,y,z)\mapsto(x,y,z,1)$ turn translation, which is not linear in $\R^3$, into multiplication by a $4\times4$ matrix; a 2D translation is a shear of the plane $w=1$ in 3D. Perspective projection (6.3) as a $4\times4$ matrix followed by division by $w$. Rotations by unit quaternions: $\bv{v}\mapsto q\bv{v}q^{-1}$ avoids gimbal lock (10.1), composes cheaply, and interpolates smoothly (slerp). Rotating a model repeatedly needs the quaternion to be renormalized to stay of unit length.

**Interactive.** `homogeneous-translate`; a `python run` cell building $4\times4$ matrices and implementing slerp.

**Links.** 6.3, 10.1, 13.2.

### 19.6 Error-Correcting Codes

**Goal.** Connect codes, lattices, and sphere packings.

**Content.** The $[7,4]$ Hamming code is a perfect packing of Hamming balls in the 7-cube (17.7). The extended $[8,4,4]$ code gives the $E_8$ lattice by taking all integer vectors that reduce mod 2 to a code word and scaling (13.5). The binary Golay code $[24,12,8]$, and its perfect relative $[23,12,7]$: $2^{12}\left(1+23+\binom{23}2+\binom{23}3\right)=2^{12}\cdot2048=2^{23}$, so the balls of radius 3 exactly fill the 23-cube. The Leech lattice comes from the Golay code (13.5).

**Interactive.** `hamming74-demo`: flip a bit in a received word and watch it be corrected; a `python run` cell computing syndromes.

**Links.** 12.6, 13.5, 17.7.

### 19.7 Lattice Cryptography

**Goal.** [Remark] Explain why high dimension makes some problems hard.

**Content.** In a lattice (12.5) the shortest vector problem asks for the shortest nonzero vector, and the closest vector problem asks for the lattice point nearest a target. With a good basis they are easy in two dimensions; with a bad basis of high dimension the best known algorithms take exponential time. The LLL algorithm (1982) improves a basis in polynomial time but only approximately. This hardness underlies post-quantum cryptography based on Learning With Errors (Regev, 2005); NIST standardized lattice-based schemes in 2024 (check the current standard names before publishing).

**Interactive.** `lattice-bases-2d`: a good basis and a bad basis of the same lattice, with Gauss reduction.

**Links.** 12.5.

### 19.8 Exercises

12 to 18 problems. Suggested: compute $\ell_1$, $\ell_2$, $\ell_\infty$ distances; show the unit ball of $\ell_1$ in $\R^n$ is the cross-polytope; build the $4\times4$ matrix for a translation followed by a rotation; verify the perfection of the Golay $[23,12,7]$ code count; an experiment on how the ratio of nearest to farthest distance changes with $n$; an experiment on PCA of a dataset with hidden structure.

---

## Chapter 20. Engineering

**Purpose.** Show configuration spaces, optimization, color, and signal geometry at work in robotics, planning, display, and communication.

**Prerequisites.** Chapters 9, 11, 14, 15, and 16.4 for the last section.

### 20.1 Robotics

**Goal.** Describe a robot arm's motion as a path in a configuration space.

**Content.** A planar arm with two joints has configuration $(\theta_1,\theta_2)\in S^1\times S^1$, a torus (9.3); an arm with $n$ joints lives on the $n$-torus. Forward kinematics maps joint angles to the position of the hand; inverse kinematics can have several solutions or none. Singularities occur where the Jacobian loses rank (14.2, 15.4). Obstacles in the workspace become forbidden regions in the configuration space, which is why path planning is a search in a high-dimensional space. A rigid body in 3D has six degrees of freedom: its configuration space is $\R^3\times SO(3)$ (7.9, 9.8).

**Interactive.** `two-link-arm`: drag the arm and watch the point move on the torus in a side-by-side view.

**Links.** 7.9, 9.3, 9.8, 14.2.

### 20.2 Linear Programming

**Goal.** Optimize a linear function over a polytope.

**Content.** Constraints $A\bv{x}\le\bv{b}$ define a convex polytope (11.1). A linear objective attains its optimum at a vertex (stated with a picture). The simplex method walks from vertex to vertex along edges (17.4). A polytope can have exponentially many vertices (the cube has $2^n$, 11.7), yet the method is fast in practice; interior-point methods travel through the interior instead. Remark: the Hirsch conjecture about the diameter of polytope graphs was disproved (Santos, 2010).

**Interactive.** `lp-2d`: drag constraints and the objective direction; a `python run` cell using SciPy's `linprog`.

**Links.** 11.1, 11.7, 17.4.

### 20.3 Gradient Descent

**Goal.** Minimize a function by walking downhill.

**Content.** $\bv{x}_{k+1}=\bv{x}_k-\eta\nabla f(\bv{x}_k)$ (14.2). On the quadratic $f(\bv{x})=\tfrac12\bv{x}^TA\bv{x}$ it converges when $\eta<2/\lambda_{\max}$ and slows when the condition number $\lambda_{\max}/\lambda_{\min}$ is large, because the level sets are long thin ellipsoids (15.6) and the iterates zigzag. Momentum as a remedy. Models with millions of parameters are optimized in millions of dimensions; saddle points, not local minima, are the main obstacle (14.3).

**Interactive.** `gradient-descent-2d`: step-size slider on adjustable ellipses; a `python run` cell.

**Links.** 14.2, 14.3, 15.6.

### 20.4 Color Spaces

**Goal.** See color as a three-dimensional geometry problem.

**Content.** An RGB color is a point in the cube $[0,1]^3$ (Chapter 3 cubes). The gray axis is the diagonal from black to white, of length $\sqrt3$ (8.5). Slicing the cube perpendicular to that diagonal gives triangles and, in the middle, a regular hexagon (6.2), which is why the color wheel has six primary hues. CMY is the point reflection $\bv{x}\mapsto\bv{1}-\bv{x}$. HSV reorganizes the cube into a cone or cylinder. Perceptual spaces such as CIE Lab are built so that Euclidean distance approximates how different two colors look, while RGB distance does not. Three dimensions because the eye has three kinds of cone cells.

**Interactive.** `rgb-cube`: rotate the cube and slice it perpendicular to the gray diagonal.

**Links.** 6.2, 8.5.

### 20.5 Signal Space

**Goal.** Think of signals as points and noise as a sphere.

**Content.** A signal sampled at $n$ times is a point in $\R^n$; its energy is the squared length. Added Gaussian noise of variance $\sigma^2$ per sample moves the signal by a vector of length about $\sigma\sqrt n$ (the Gaussian shell, 16.4), so each transmitted point is smeared over a thin sphere. To communicate reliably, choose signal points so that these noise spheres do not overlap, which is a sphere-packing problem (12.6); Shannon's geometric argument (1949). The capacity per real dimension is $\tfrac12\log_2(1+\mathrm{SNR})$ bits (stated). The Fourier basis gives another orthonormal basis for the same space (15.5). Codes and lattices (19.6) as practical packings.

**Interactive.** `constellation-noise`: a 2D signal constellation with adjustable noise and measured error rate; a `python run` cell.

**Links.** 12.6, 15.5, 16.4, 17.7, 19.6.

### 20.6 Exercises

12 to 18 problems. Suggested: parametrize the workspace of a two-link arm and find its singular configurations; solve a small linear program by hand and by computer; run gradient descent on an ill-conditioned quadratic and plot the zigzag; find the mid-slice of the RGB cube and prove it is a regular hexagon; compute the energy of a sampled signal; an experiment measuring the norm of Gaussian noise versus $n$.

---

## 8. Interactive widget inventory

Widgets live in `js/widgets/<name>.js` and are loaded through `js/widgets.js`. Three exist already. The rest are proposed. Size is a rough build estimate: S under a day, M a few days, L about a week or more. Code cells (`python run`) need no widget file.

**Existing:** `distance-2d`, `rotating-tesseract`, `ball-volume`.

| Widget | Sections | Size | Notes |
|---|---|:-:|---|
| `flatland-sphere` | 6.1 | S | Canvas. |
| `slicer` | 6.2, 12.4 | L | Three.js; shared by several chapters. |
| `projection-explorer` | 6.3 | M | May extend `rotating-tesseract`. |
| `net-folder` | 6.4 | M | Three.js. |
| `schlegel-viewer` | 6.5, 11.4 | M | |
| `scatter-encodings`, `scatter-matrix`, `parallel-coordinates` | 6.7, 6.8 | M | Share one synthetic dataset generator. |
| `grand-tour` | 6.9 | M | |
| `separation-demo` | 7.1 | S | |
| `planarity-game` | 7.3, 17.4 | M | |
| `cross-product-3d` | 7.4 | M | |
| `knot-viewer`, `tricolor`, `link-viewer`, `knot-4d` | 7.5 to 7.8 | L | Knot geometry data needed. |
| `shell-fraction`, `high-dim-sampler`, `cube-diagonal`, `corner-spheres`, `cube-dissection` | 8.3 to 8.9, 16.1 | S to M | Mostly canvas plots. |
| `gluing-lab`, `wraparound-game`, `orientability-test`, `euler-count`, `triangle-angles`, `atlas-demo`, `surface-identifier`, `flythrough-3torus` | Chapter 9 | M to L | `gluing-lab` and `wraparound-game` are the flagships. |
| `rotation-3d`, `mirror-lines-2d`, `flip-through-3d`, `rotation-planes-4d`, `rotation-order` | Chapter 10 | M | `rotation-planes-4d` extends `rotating-tesseract`. |
| `convex-hull-2d`, `polygon-angles`, `platonic-viewer`, `polytope-4d`, `polytope-table`, `dual-viewer`, `face-counter`, `truncate-slider`, `flag-counter` | Chapter 11 | S to L | `polytope-4d` is the large one. |
| `tiling-viewer`, `honeycomb-3d`, `lattice-2d`, `voronoi-2d`, `hilbert-curve`, `kissing-2d-3d`, `poincare-tiling`, `penrose-tiling` | Chapter 12 | M | The last two are stretch goals. |
| `quaternion-rotation`, `e8-projection`, `hairy-ball`, `hopf-fibration` | Chapter 13 | M to L | `hopf-fibration` is a flagship. |
| `contour-plot`, `gradient-field-2d`, `lagrange-2d`, `riemann-boxes` | Chapter 14 | S to M | |
| `span-explorer`, `matrix-playground`, `ellipse-eigen`, `svd-ellipse` | Chapter 15 | M | |
| `monte-carlo-vs-grid`, `random-walk-d`, `gaussian-2d` | Chapter 16 | S to M | |
| `hypercube-graph`, `gray-code-walk`, `euler-counter`, `graph-colorer`, `hamming-ball-packing` | Chapter 17 | S to M | |
| `minkowski-diagram`, `phase-portrait`, `compactified-cylinder`, `universe-wrap`, `belt-trick`, `bloch-sphere` | Chapter 18 | M | |
| `image-as-point`, `lp-balls`, `nn-race`, `pca-2d`, `homogeneous-translate`, `hamming74-demo`, `lattice-bases-2d` | Chapter 19 | S to M | |
| `two-link-arm`, `lp-2d`, `gradient-descent-2d`, `rgb-cube`, `constellation-noise` | Chapter 20 | M | `two-link-arm` is a flagship. |

Suggestion: build the shared infrastructure first (a seeded random generator, a synthetic dataset helper, a Three.js scene helper) and add each widget when its section is drafted.

## 9. Items dropped or optional

- **State-space control** was dropped from Chapter 20 per the idea list. If you want a short geometric version, add it as 20.5 (state space and trajectories as curves in $\R^n$, stability through eigenvalues) and move Signal Space to 20.6.
- **Optional sections.** The idea list marks these optional: 13.7 (Hopf fibration), 14.6 (hyperspherical coordinates), 14.7 (Gaussian integral), 15.6 (eigenvalues), 15.7 (singular values), 16.7 (multivariate Gaussians). `toc.json` has no optional flag. Mark them in the section text with an opening note ("This section can be skipped on a first reading").
- **Remarks.** These are intended as short descriptive sections: 7.8's remark on knotted spheres, 12.9, 13.3, 13.5, 13.8, 16.8, 18.6, 19.7. Several remarks inside other sections: the 7D cross product and octonions in 13.1 and 13.2.
- **Stretch goals.** `flythrough-3torus`, `poincare-tiling`, `penrose-tiling`, `belt-trick`, and the 24-cell honeycomb slicer can wait until the text is complete.

## 10. Facts to verify before writing the final text

The numbers and claims below are from memory of standard sources and should be checked against a reference before they go into the book. Items marked (current) can change.

1. Values of $V_n$ and $S_{n-1}$ in 8.1, and the ratios in 8.2 (recompute by code).
2. Number of nets of the tesseract (261) and of the cube (11), 6.4.
3. Statement of which cross sections of the tesseract appear in 6.2, by computing the slices.
4. Prime knot counts by crossing number, 7.5.
5. Linking number and Borromean rings details, 7.7; the claim about $p+q=n-1$ in 7.8.
6. Densities and kissing numbers in 12.6, and the attribution of proofs; the status of the 4D kissing number.
7. The 2023 aperiodic monotile and its authors, 12.2 (current).
8. Hurwitz's theorem, the Hopf fibrations, and the statement about tangent frames on spheres, 13.3 and 13.7.
9. Status of the smooth 4D Poincaré conjecture and the exotic $\R^4$ attribution, 13.8 (current).
10. Observational bounds on spatial curvature and the status of cosmic topology searches, 18.4 (current).
11. Status of extra-dimension searches, 18.3 (current).
12. NIST post-quantum standards and their names, 19.7 (current).
13. Santos's counterexample to the Hirsch conjecture, 20.2.
14. Pólya's constant for $d=3$ and the rates in 16.5 and 16.6.

## 11. Suggested writing order

Write in an order that lets finished pieces feed later ones and keeps visible progress.

1. **Chapter 8** first. It is concrete, the `ball-volume` widget exists, and its simulations make good test cases for the shared widget infrastructure.
2. **Chapter 11** next, since polytopes feed Chapters 12, 13, 17, and 20, then **Chapter 10**.
3. **Chapter 6**, once the shared 3D and slicing widgets exist.
4. **Chapters 7 and 9**, the two chapters with the most new widgets.
5. **Chapters 12 and 13.**
6. **Chapters 14 and 15**, which finish the proofs promised in Chapter 8.
7. **Chapters 16 and 17**, then **19 and 20**, then **18**.
8. Last: the Introduction, the Conclusion, Appendix A (solutions), and a pass to remove `content/_demo/` and the `extras` entry, as the README says.
