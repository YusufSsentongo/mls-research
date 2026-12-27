---
layout: post
is_post: true
kind: project
title: "Example project: A one-dimensional heat model"
description: "A self-contained example outline for defining, discretizing, and checking a simple transient conduction model."
category: "Example project"
date: 2026-12-27
author: Example content
permalink: /projects/one-dimensional-heat-model/
thumbnail: /pages/projects/projects/one-dimensional-heat-model/assets/images/thumbnail.svg
---

This is an **example project outline**, not a project Yusuf has completed and not a report of computed or measured results. It demonstrates a practical structure for a small thermal-modeling study.

![Example schematic of a one-dimensional solid divided into cells for a heat-conduction model.]({{ '/pages/projects/projects/one-dimensional-heat-model/assets/images/illustration.svg' | relative_url }})

## Model definition

Consider a flat solid of thickness $$L$$, with temperature varying along coordinate $$x$$. A basic transient model is



$$
\rho c_p \frac{\partial T}{\partial t} = k \frac{\partial^2 T}{\partial x^2}.
$$



A complete problem statement would specify the material properties, initial temperature, both boundary conditions, and the units and sign convention. Those inputs are deliberately not assigned here: they depend on the example one wants to study.

## A simple numerical plan

1. Divide the interval $$0 \leq x \leq L$$ into evenly spaced nodes.
2. Approximate the second spatial derivative with centered differences at interior nodes.
3. Advance the resulting system in time using a clearly stated time-stepping method.
4. Check that the boundary conditions are enforced and that temperature remains physically interpretable for the chosen inputs.

## Checks before interpreting

Compare results under a finer spatial grid and a smaller time step, and verify a simple limiting case or an energy balance where applicable. These are proposed checks, not completed validation. A useful project record would report the chosen assumptions and parameters alongside any future calculations, rather than presenting a plot without its setup.
