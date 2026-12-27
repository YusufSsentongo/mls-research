---
layout: post
is_post: true
kind: writing
title: "The Heat Equation: Derivation, Solutions, and Computation"
description: "A self-contained treatment of the heat equation from conservation and Fourier's law through analytical solutions, the heat kernel, and numerical methods."
category: "Numerical and Industrial Optimization"
author: MLS
date: 2026-12-27
permalink: /nio/the-heat-equation/
thumbnail: /pages/nio/posts/the-heat-equation/assets/images/illustration.svg
---

The heat equation is one of the canonical models of diffusion. It describes how temperature fields smooth out when energy is conducted through a stationary material. The same mathematical structure appears in diffusion of dissolved substances, probability, and many optimization and inverse problems. Its apparent simplicity is useful: assumptions can be stated plainly, exact solutions can test computations, and the consequences of boundary conditions can be seen directly.

![Schematic of a conductive region, a temperature gradient, and a localized thermal profile spreading over time.]({{ '/pages/nio/posts/the-heat-equation/assets/images/illustration.svg' | relative_url }})

This article derives the model, explains its physical and mathematical meaning, develops representative analytical solutions, and gives practical guidance for computation. Unless stated otherwise, the central model is classical Fourier conduction in a fixed, homogeneous, isotropic material with constant properties. It is a continuum model, not a universal description of every heat-transfer process.

## 1. From energy conservation to the PDE

Let \(T(\mathbf{x},t)\) denote temperature at position \(\mathbf{x}\) and time \(t\) in a solid domain \(\Omega \subseteq \mathbb{R}^d\). Consider a small fixed control volume. The rate at which thermal energy stored in it changes equals net heat flowing into it plus any internal heat generation. In local form,

$$
\frac{\partial (\rho e)}{\partial t} + \nabla \cdot \mathbf{q} = \dot{Q},
$$

where \(\rho\) is mass density, \(e\) is internal energy per unit mass, \(\mathbf{q}\) is heat flux (energy per area per time, directed outward), and \(\dot{Q}\) is volumetric heat generation (energy per volume per time). This balance uses a fixed material with no bulk motion or mechanical work terms. For an incompressible solid over a temperature range in which heat capacity is effectively constant, changes in internal energy satisfy \(de \simeq c_p\,dT\). Fourier's constitutive law states that heat flows down the temperature gradient:

$$
\mathbf{q} = -k\nabla T,
$$

with thermal conductivity \(k>0\). Substituting it into the energy balance gives

$$
\rho c_p\frac{\partial T}{\partial t} = \nabla\cdot(k\nabla T)+\dot{Q}.
$$

If \(\rho\), \(c_p\), and \(k\) are constant, divide by the volumetric heat capacity \(\rho c_p\) and define thermal diffusivity

$$
\alpha = \frac{k}{\rho c_p}.
$$

Then

$$
\boxed{\frac{\partial T}{\partial t}=\alpha\nabla^2 T + s(\mathbf{x},t)},
\qquad s=\frac{\dot{Q}}{\rho c_p}.
$$

Here \(\nabla^2\) is the Laplacian: in Cartesian coordinates it is \(\sum_{j=1}^{d}\partial^2/\partial x_j^2\). With no internal generation, \(s=0\) and the equation is the homogeneous heat equation. In one spatial dimension, the familiar form is \(T_t=\alpha T_{xx}\). The units provide a quick consistency check: \(\alpha\) has dimensions length squared per time, so \(\alpha T_{xx}\) has units temperature per time.

For spatially varying conductivity, the divergence form \(\rho c_p T_t=\nabla\cdot(k\nabla T)+\dot Q\) should be retained; replacing it indiscriminately with \(\alpha(\mathbf{x})\nabla^2 T\) drops the term involving \(\nabla k\) and is generally wrong. If properties vary with temperature, the storage term and flux law can both become nonlinear. In a moving fluid, energy transport also includes advection, and a more complete energy equation is needed.

### What the model assumes

The derivation relies on local thermal equilibrium (a meaningful temperature at each continuum point), Fourier's law (flux responds instantaneously and linearly to a local gradient), fixed geometry, and a material description with suitable effective properties. It commonly assumes no phase change, no bulk motion, and no important radiative or mechanical energy terms. These assumptions are often excellent at engineering scales, but may fail at very short times or lengths, in porous or strongly heterogeneous media, during melting, or when convection is significant. The equation is a model whose validity depends on scale and material—not a substitute for checking those conditions.

## 2. Geometry, initial data, and boundary conditions

A heat equation is not a complete initial-boundary-value problem until its domain, initial temperature, and boundary behavior are specified. Let \(\Omega\) be the region occupied by the body and \(\partial\Omega\) its boundary. An initial condition is

$$
T(\mathbf{x},0)=T_0(\mathbf{x}),\qquad \mathbf{x}\in\Omega.
$$

It describes the state at the chosen start time. Boundary conditions describe how the body exchanges heat with its surroundings. For the constant-coefficient equation, common choices are:

- **Prescribed temperature (Dirichlet):** \(T=T_b\) on a boundary portion. This idealizes contact with a large reservoir that maintains a known surface temperature.
- **Prescribed normal heat flux (Neumann):** \(-k\,\partial T/\partial n=q_{\mathrm{out}}\), where \(\mathbf{n}\) points outward and \(q_{\mathrm{out}}=\mathbf{q}\cdot\mathbf{n}\). Insulation is the special case \(q_{\mathrm{out}}=0\). The sign follows from Fourier's law: positive outward flux corresponds to a temperature decreasing in the outward normal direction.
- **Convection (Robin):** \(-k\,\partial T/\partial n=h(T_s-T_\infty)\), where \(T_s\) is surface temperature, \(T_\infty\) is ambient temperature, and \(h\) is a heat-transfer coefficient. The conductive outward flux at the surface is balanced by the convective loss to the fluid.

Mixed conditions can be imposed on different portions of the boundary. In a finite body, the boundary's type strongly affects the long-time behavior. A body with prescribed fixed temperatures may approach a nonuniform steady profile; a perfectly insulated body with no source conserves its total thermal energy and, under ordinary connected-domain conditions, approaches its spatial mean. A Robin boundary can remove energy at a rate determined by the surface-to-fluid coupling.

For a classical smooth solution, initial and boundary data should be compatible where they meet. For example, if the boundary temperature is fixed at \(T_b\) from time zero, a continuous initial profile should have the same boundary value there. In many idealized sudden-cooling problems the initial profile does not match the newly imposed boundary condition at the corner \(t=0\); a solution can still be defined for positive times, but it is not smooth at that corner. This distinction matters when interpreting derivatives and numerical error near the start.

## 3. Physical intuition and dimensionless scales

The sign in Fourier's law makes the heat equation smoothing. A local hot spot conducts energy toward cooler neighbors; a local cold spot receives energy from warmer neighbors. In the source-free equation, a smooth interior maximum cannot spontaneously rise above its earlier maximum, nor can a smooth interior minimum fall below its earlier minimum. This maximum-principle intuition explains why solutions tend to flatten. Diffusion is not transport at a fixed speed: the ideal heat equation has mathematically nonzero influence at every distance for any positive time, although that influence becomes exponentially tiny far away. This is a property of the parabolic continuum model, not a claim that heat physically travels instantaneously in a literal sense.

Over a length scale \(L\), the diffusion time scale follows by balancing \(T_t\) against \(\alpha T_{xx}\):

$$
t_d\sim\frac{L^2}{\alpha}.
$$

The square on length is important: doubling the characteristic distance makes diffusion time roughly four times as large. The **Fourier number** compares elapsed time to this diffusion time,

$$
\mathrm{Fo}=\frac{\alpha t}{L^2}.
$$

It is the natural dimensionless time for transient conduction. To see this, set \(\mathbf{x}=L\mathbf{x}^*\) and \(t=(L^2/\alpha)t^*\). For a temperature scale \(\Delta T\), let \(\theta=(T-T_{\mathrm{ref}})/\Delta T\). The homogeneous equation becomes \(\theta_{t^*}=\nabla_*^2\theta\), with geometry and boundary data supplying the remaining dimensionless information.

For a convectively cooled body, the **Biot number**

$$
\mathrm{Bi}=\frac{hL_c}{k}
$$

compares resistance to internal conduction with resistance at the surface; the appropriate characteristic length \(L_c\) depends on the problem (often volume divided by exposed area in lumped-capacitance estimates). When \(\mathrm{Bi}\) is small, internal temperature gradients may be weak enough for a lumped model to be useful, but the criterion is an approximation, not an automatic guarantee. If volumetric generation is important, a useful scale is \(\dot Q L^2/(k\Delta T)\). Dimensionless groups help identify dominant effects and choose scales; they do not replace boundary conditions or material data.

## 4. Separation of variables on a finite interval

Consider a rod occupying \(0<x<L\), with fixed zero temperature at both ends, no source, and diffusivity \(\alpha\):

$$
T_t=\alpha T_{xx},\quad T(0,t)=T(L,t)=0,\quad T(x,0)=f(x).
$$

Look for a separated solution \(T(x,t)=X(x)G(t)\). Substitution gives \(G'/(\alpha G)=X''/X=-\lambda\), a constant. The boundary-value problem \(X''+\lambda X=0\) with \(X(0)=X(L)=0\) has nonzero solutions only for \(\lambda_n=(n\pi/L)^2\) and \(X_n=\sin(n\pi x/L)\), with positive integers \(n\). Each spatial mode decays in time at its own rate:

$$
G_n(t)=\exp\!\left[-\alpha\left(\frac{n\pi}{L}\right)^2t\right].
$$

By superposition, sufficiently regular initial data can be expanded in the sine basis, giving

$$
T(x,t)=\sum_{n=1}^{\infty} b_n\sin\!\left(\frac{n\pi x}{L}\right)
\exp\!\left[-\alpha\left(\frac{n\pi}{L}\right)^2t\right],
\qquad
b_n=\frac{2}{L}\int_0^L f(x)\sin\!\left(\frac{n\pi x}{L}\right)\,dx.
$$

At positive time, high-frequency modes are damped especially quickly because their decay rate scales as \(n^2\). This both explains smoothing and often makes the series converge rapidly for \(t>0\). The formula also emphasizes that spatial shape and temporal decay separate only because the domain, coefficients, and boundary conditions make a linear eigenvalue problem.

### Two checks by exact solutions

If \(f(x)=A\sin(\pi x/L)\), the initial condition is a single eigenmode and the solution is exactly

$$
T(x,t)=A\sin\!\left(\frac{\pi x}{L}\right)e^{-\alpha\pi^2 t/L^2}.
$$

It satisfies both endpoint conditions, reproduces \(f\) at \(t=0\), and substitution gives \(T_t=\alpha T_{xx}\). This is an especially useful test case for numerical codes because its solution is known at every point and time.

As a second example, suppose the rod is initially at uniform temperature \(T_i\) and its ends are suddenly held at zero for \(t>0\). The sine coefficients are

$$
b_n=\frac{2T_i}{L}\int_0^L\sin\!\left(\frac{n\pi x}{L}\right)dx
=\frac{2T_i}{n\pi}\bigl(1-(-1)^n\bigr).
$$

Thus even modes vanish, and the positive-time solution is

$$
T(x,t)=\frac{4T_i}{\pi}\sum_{m=0}^{\infty}\frac{1}{2m+1}
\sin\!\left(\frac{(2m+1)\pi x}{L}\right)
\exp\!\left[-\alpha\left(\frac{(2m+1)\pi}{L}\right)^2t\right].
$$

The initial constant profile does not equal the imposed boundary values at the two endpoints, so this solution has a corner incompatibility at \(t=0\). The Fourier series recovers the initial value in the interior (in the usual pointwise or mean-square sense) while satisfying zero endpoints for every \(t>0\). It should not be interpreted as a smooth solution at those two space-time corners.

With insulated ends, the eigenfunctions are cosines, including the constant mode \(n=0\). That mode does not decay: it represents the conserved mean temperature. The other modes decay like \(e^{-\alpha(n\pi/L)^2t}\). This is the spectral form of energy conservation and equilibration. For nonzero constant boundary temperatures, one can first subtract a steady solution to convert the transient problem to homogeneous boundary conditions.

## 5. The whole-space heat kernel

On all of \(\mathbb{R}^d\) with constant diffusivity, the fundamental solution is the Gaussian heat kernel

$$
K(\mathbf{x},t)=\frac{1}{(4\pi\alpha t)^{d/2}}
\exp\!\left(-\frac{|\mathbf{x}|^2}{4\alpha t}\right),\qquad t>0.
$$

For each positive time, it is nonnegative and its integral over space is one:

$$
\int_{\mathbb{R}^d}K(\mathbf{x},t)\,d\mathbf{x}=1.
$$

The prefactor is essential: it normalizes the Gaussian, so the kernel redistributes unit total mass rather than creating or destroying it. The variance in each coordinate is \(2\alpha t\); equivalently, the characteristic spread grows like \(\sqrt{\alpha t}\). Direct differentiation verifies \(K_t=\alpha\nabla^2K\) for \(t>0\). As \(t\downarrow0\), the kernels converge to a Dirac delta in the distributional sense: for a suitable test function \(\varphi\), \(\int K(\mathbf{x},t)\varphi(\mathbf{x})d\mathbf{x}\to\varphi(\mathbf{0})\). The delta is a limiting initial condition, not an ordinary finite-valued temperature field.

For an initial field \(f\) on the whole space, the solution is convolution:

$$
T(\mathbf{x},t)=(K(\cdot,t)*f)(\mathbf{x})
=\int_{\mathbb{R}^d}K(\mathbf{x}-\mathbf{y},t)f(\mathbf{y})\,d\mathbf{y}.
$$

Under standard conditions—such as integrable initial data, or suitable bounded data interpreted through the heat semigroup—this formula solves the initial-value problem for \(t>0\) and approaches the initial data in the appropriate sense as \(t\downarrow0\). The kernel preserves constants and, for integrable data, total integral. It is not by itself the solution formula for a finite rod or a body with arbitrary boundary conditions; those require the domain's eigenfunctions, a boundary-adapted Green's function, or a numerical solution.

For a source \(s(\mathbf{x},t)\) on whole space, Duhamel's principle superposes the response to source introduced at each earlier time:

$$
T(\mathbf{x},t)=(K(\cdot,t)*T_0)(\mathbf{x})
+\int_0^t\bigl[K(\cdot,t-\tau)*s(\cdot,\tau)\bigr](\mathbf{x})\,d\tau.
$$

This formula assumes the constant-coefficient whole-space operator and source regularity sufficient for the integral to make sense. In bounded domains, the same idea holds with the appropriate domain Green's function, not automatically with the free-space Gaussian.

## 6. Numerical solutions

When geometry, coefficients, sources, or boundary conditions prevent a useful closed form, discretization approximates the PDE. A numerical method should preserve the problem's physical structure as much as possible: enforce the intended boundary conditions, account for energy balance, and use enough spatial and temporal resolution to resolve the relevant gradients and time scales.

### Explicit forward-time, centered-space (FTCS)

For a uniform one-dimensional grid with spacing \(\Delta x\) and time step \(\Delta t\), let \(T_i^n\) approximate \(T(x_i,t_n)\). Centered differences in space and a forward difference in time give

$$
T_i^{n+1}=T_i^n+r\bigl(T_{i+1}^n-2T_i^n+T_{i-1}^n\bigr),
\qquad r=\frac{\alpha\Delta t}{\Delta x^2}.
$$

This scheme is first-order accurate in time and second-order accurate in space for smooth solutions on a uniform grid. A Fourier-mode stability analysis gives the amplification factor \(g=1-4r\sin^2(\xi\Delta x/2)\); requiring \(|g|\le1\) for every grid frequency yields \(0\le r\le1/2\) in one dimension. On a Cartesian grid with equal spacing in \(d\) dimensions, the corresponding condition is \(r\le1/(2d)\). For unequal spacings, a sufficient condition is \(\alpha\Delta t\sum_j1/\Delta x_j^2\le1/2\). Stability is not accuracy: an allowed time step can still be too large to resolve a transient. The restriction also means refining \(\Delta x\) by two typically requires about four times as many time steps for a fixed duration.

At a prescribed-temperature boundary, set boundary nodes to the given value at every time level. For insulated or Robin boundaries, the discrete boundary flux must be derived consistently; merely copying an interior value is not a general substitute for imposing zero normal flux. The interior FTCS formula can be conservative when formulated in flux form, but its boundary treatment determines whether the intended global energy balance is actually respected.

### Implicit and semi-implicit methods

The backward-time centered-space method (BTCS) uses the centered spatial difference at the new time level:

$$
-rT_{i-1}^{n+1}+(1+2r)T_i^{n+1}-rT_{i+1}^{n+1}=T_i^n.
$$

At each step it solves a linear system. For the standard one-dimensional diffusion operator, BTCS is unconditionally stable in the linear stability sense, but it is only first-order accurate in time; unconditional stability does not mean arbitrary steps give accurate or physically well-resolved answers. Crank–Nicolson (CN) averages the spatial operator at the old and new times and is second-order accurate in time and second-order in space for smooth solutions. For this linear diffusion problem it is unconditionally stable in the von Neumann sense. However, CN is not strongly damping for the highest-frequency modes; for very large time steps or nonsmooth initial data, those modes can appear as temporal oscillations. Backward Euler damps such modes more strongly. A common practical strategy is to use one or more backward-Euler half-steps before switching to CN when startup data are rough.

For multidimensional or variable-property problems, finite-volume discretization is often attractive because it computes face fluxes and makes discrete conservation transparent. Finite elements handle complex geometries and weak formulations naturally. Whatever the method, boundary fluxes and material interfaces require special care; discontinuous conductivity should generally be represented through flux continuity rather than an unexamined pointwise second derivative.

### Verification and interpretation

A credible computation needs tests, not just a plausible plot. Useful checks include:

1. **Analytic mode:** initialize the single sine mode above and compare with its exact exponential decay. This checks the operator, time stepping, and boundary conditions together.
2. **Manufactured solutions:** choose a smooth function such as \(T(x,t)=e^{-t}\sin(\pi x)\), substitute it into the PDE to derive the source and boundary data, then test whether the code recovers the chosen solution. The source must be derived for the exact coefficients and domain being tested.
3. **Grid refinement:** reduce time and space errors in a controlled way and compare solutions on a common grid or against an exact solution. In the asymptotic regime, halving \(\Delta x\) at fixed sufficiently small temporal error should reveal second-order spatial behavior for centered differences; halving \(\Delta t\) alone should reveal first-order FTCS/BTCS or second-order CN behavior. Do not infer order while one error dominates the other.
4. **Physical invariants:** for insulated boundaries and no source, the integrated temperature weighted by \(\rho c_p\) should remain constant in a conservative discretization. With fixed-temperature boundaries, energy may enter or leave; track boundary flux rather than expecting conservation within the body.
5. **Limiting and unit checks:** test a uniform field with zero flux and no source (it should remain uniform), verify the sign of a cooling flux, and ensure that diffusivity, length, time, and temperature units are consistent.

A numerical method can be stable and still solve the wrong problem—for example, through an incorrect flux sign or an unintended boundary condition. Mesh refinement and an independent analytic benchmark are especially important before interpreting results as physical evidence.

## 7. A complete runnable FTCS example

The following Python script solves \(T_t=\alpha T_{xx}\) on \(0<x<L\) with zero endpoint temperatures and initial state \(T(x,0)=\sin(\pi x/L)\). The exact solution is \(e^{-\alpha\pi^2 t/L^2}\sin(\pi x/L)\). The script chooses a stable FTCS step, compares the computed profile with that exact solution, prints a numerical error for this run, and plots both curves. The printed error is generated by running the code; it is not a pre-reported experimental result.

```python
import numpy as np
import matplotlib.pyplot as plt

# Model and grid
alpha = 1.0
L = 1.0
final_time = 0.1
nx = 101
dx = L / (nx - 1)
x = np.linspace(0.0, L, nx)

# FTCS stability requires r <= 1/2 in one dimension.
r = 0.4
dt = r * dx**2 / alpha
nt = int(np.ceil(final_time / dt))
dt = final_time / nt  # land exactly at final_time
r = alpha * dt / dx**2

# Initial condition and fixed-temperature boundaries.
T = np.sin(np.pi * x / L)
T[0] = 0.0
T[-1] = 0.0

for _ in range(nt):
    old = T.copy()
    T[1:-1] = old[1:-1] + r * (
        old[2:] - 2.0 * old[1:-1] + old[:-2]
    )
    T[0] = 0.0
    T[-1] = 0.0

T_exact = np.exp(-alpha * np.pi**2 * final_time / L**2) * np.sin(
    np.pi * x / L
)
max_error = np.max(np.abs(T - T_exact))
print(f"steps={nt}, r={r:.4f}, max error={max_error:.6e}")

plt.plot(x, T, "o", markevery=5, label="FTCS")
plt.plot(x, T_exact, "-", label="exact mode")
plt.xlabel("x")
plt.ylabel("Temperature (dimensionless here)")
plt.title(f"Heat equation at t={final_time:g}")
plt.legend()
plt.tight_layout()
plt.show()
```

The error in this comparison combines spatial and temporal discretization errors. Changing the grid while leaving the time-step strategy uncontrolled can obscure the convergence rate; for a clean study, track both contributions and respect the stability condition. The dimensionless temperature is intentional: this example checks a mathematical solver and does not claim to represent a particular material or measurement.

## 8. Choosing and using a heat model

The heat equation is most useful when its domain, coefficients, initial state, and boundary exchanges correspond to the situation of interest. A model may need extensions for temperature-dependent properties, anisotropic conductivity (a tensor replacing scalar \(k\)), distributed or localized sources, surface radiation, contact resistance, phase change, or advection. Melting and solidification introduce latent heat and a moving or diffuse phase interface; replacing these effects with a constant heat capacity can be inaccurate unless an effective-heat-capacity model is justified. At very small scales or very short times, Fourier conduction can require a non-Fourier constitutive model.

A good workflow is therefore: identify the material and geometry; choose a control volume and state variable; state the conservation law and constitutive assumptions; define initial and boundary data with sign conventions; estimate the diffusion time and relevant dimensionless groups; solve analytically where possible or choose a discretization consistent with conservation and geometry; then verify with a benchmark, limiting case, or refinement study. The analytical eigenmodes and Gaussian kernel are not merely classroom formulas—they are diagnostic tools for testing the numerical solution and understanding which spatial scales decay fastest.

In summary, conservation fixes the energy balance, Fourier's law supplies the diffusive flux, and initial and boundary conditions specify the physical problem. On simple domains, eigenfunction expansions or the whole-space heat kernel reveal the solution structure. In computation, explicit stability limits, implicit accuracy, flux-consistent boundaries, and independent verification all matter. Keeping those pieces together is what turns a familiar PDE into a reliable thermal model.
