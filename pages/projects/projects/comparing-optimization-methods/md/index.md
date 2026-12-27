---
layout: post
is_post: true
kind: project
title: "Example project: Comparing optimization methods"
description: "A reproducible example plan for comparing gradient descent and Newton’s method on a transparent quadratic objective."
category: "Example project"
date: 2026-12-27
author: Example content
permalink: /projects/comparing-optimization-methods/
thumbnail: /pages/projects/projects/comparing-optimization-methods/assets/images/thumbnail.svg
---

This is an **example project plan** only. No methods have been run here, and it does not claim completed work, performance results, or a preferred method by Yusuf.

![Example contour sketch of a quadratic objective with iterative paths toward its minimum.]({{ '/pages/projects/projects/comparing-optimization-methods/assets/images/illustration.svg' | relative_url }})

## Define the comparison

Use the illustrative objective $$f(x)=\tfrac12 x^T A x-b^T x$$, where $$A$$ is symmetric positive definite. Its gradient is $$Ax-b$$, and its unique minimizer solves $$Ax=b$$. A concrete comparison would state the actual matrix, starting point, stopping rule, and arithmetic precision before producing results.

Gradient descent updates the iterate using a step along the negative gradient; its behavior depends on the step-size rule. Newton’s method uses curvature information through the Hessian, which for this objective is $$A$$. On this quadratic, an exact Newton step reaches the minimizer in one update in exact arithmetic, provided the linear system is solved exactly. This is a mathematical property of the example, not a benchmark result.

## A fair experimental design

- Fix the same objective, initial point, stopping criterion, and precision for both methods.
- State the step-size or line-search rule for gradient descent and the linear solver used for Newton’s method.
- Record objective value, gradient norm, iteration count, and computational cost using a consistent convention.
- Repeat with more than one conditioning level if studying sensitivity, and explain how each test case was constructed.

The comparison would be meaningful only after those choices and actual runs are documented. This outline supplies a transparent question and method, not invented data or conclusions.
