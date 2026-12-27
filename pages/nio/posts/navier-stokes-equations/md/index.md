---
layout: post
is_post: true
kind: writing
title: 'The Navier–Stokes Equations: Conservation, Flow, and Computation'
author: MLS
permalink: /nio/navier-stokes-equations/
category: 'Fluid mechanics'
description: "A derivation of fluid mass and momentum balances, Newtonian stress, and the assumptions behind common Navier–Stokes models."
date: 2026-12-27
thumbnail: /pages/nio/posts/navier-stokes-equations/assets/images/illustration.svg
---

The Navier–Stokes equations describe how a fluid's mass and momentum move under pressure, viscous stresses and external forces. They are not a single formula valid for every material and scale: conservation laws become a particular flow model only after constitutive assumptions, thermodynamic closure, initial data and boundary conditions are supplied. This distinction is essential in thermal-fluid and energy applications, where density changes, heat transfer and material properties may matter as much as velocity.

The sketch shows the balance behind a familiar benchmark: pressure drives fluid through a channel, viscosity transfers momentum toward stationary walls, and no-slip fixes the velocity there.

<figure>
  <img src="{{ '/pages/nio/posts/navier-stokes-equations/assets/images/illustration.svg' | relative_url }}" alt="A pressure-driven channel flow between stationary walls, with a parabolic velocity profile that is zero at each wall and largest at the centreline." loading="lazy">
  <figcaption>Pressure work drives the flow; viscous stress redistributes momentum and enforces the wall boundary condition.</figcaption>
</figure>

## 1. From a moving fluid to local balances

Let \(\rho(\mathbf{x},t)\) be mass per volume, \(\mathbf{u}(\mathbf{x},t)\) velocity, \(p\) thermodynamic pressure, and \(\boldsymbol{\sigma}\) the Cauchy stress tensor. A material volume moves with the fluid. Its mass cannot change, while its momentum changes through surface tractions and body forces. Applying the transport theorem to these integral statements and using the divergence theorem yields the local conservation equations.

For a fixed control volume \(V\) with boundary \(\partial V\) and outward normal \(\mathbf{n}\), mass conservation reads

$$
\frac{d}{dt}\int_V \rho\,dV + \int_{\partial V}\rho\mathbf{u}\cdot\mathbf{n}\,dA=0.
$$

Because this holds for arbitrary \(V\), the differential form is

$$
\frac{\partial \rho}{\partial t}+\nabla\cdot(\rho\mathbf{u})=0,
\qquad\text{or equivalently}\qquad
\frac{D\rho}{Dt}+\rho\nabla\cdot\mathbf{u}=0,
$$

where \(D/Dt=\partial_t+\mathbf{u}\cdot\nabla\) follows a fluid parcel. The equation says density changes along a parcel precisely when its motion expands or compresses its volume.

Let \(\mathbf{b}\) denote body force per unit mass (for example, gravitational acceleration). Linear momentum balance over \(V\), followed by the same localization, gives

$$
\frac{\partial(\rho\mathbf{u})}{\partial t}
+\nabla\cdot(\rho\mathbf{u}\otimes\mathbf{u})
=\nabla\cdot\boldsymbol{\sigma}+\rho\mathbf{b}.
$$

Using mass conservation, this becomes the material-acceleration form

$$
\rho\frac{D\mathbf{u}}{Dt}=\nabla\cdot\boldsymbol{\sigma}+\rho\mathbf{b}.
$$

The left side is inertia per unit volume; the right side is the net force per unit volume. These balances are general continuum statements. They do not yet specify how the fluid responds to deformation—that information enters through a constitutive law for stress.

## 2. Newtonian stress and the momentum equation

In a simple fluid, stress is separated into isotropic pressure and a viscous part:

$$
\boldsymbol{\sigma}=-p\mathbf{I}+\boldsymbol{\tau}.
$$

The minus sign reflects the convention that positive pressure is compressive. For an isotropic Newtonian fluid, viscous stress is linear in the rate of deformation

$$
\mathbf{D}=\frac{1}{2}\left(\nabla\mathbf{u}+\nabla\mathbf{u}^{T}\right):
\qquad
\boldsymbol{\tau}=2\mu\mathbf{D}+\lambda(\nabla\cdot\mathbf{u})\mathbf{I}.
$$

Here \(\mu\ge 0\) is dynamic shear viscosity and \(\lambda\) is the second viscosity coefficient; the coefficients can depend on temperature, pressure or composition. The symmetric gradient is used because rigid-body rotation does not create viscous deformation. In three dimensions the bulk viscosity is \(\zeta=\lambda+2\mu/3\). Setting \(\zeta=0\) is the Stokes hypothesis, an extra approximation rather than a universal identity.

Substitution into momentum conservation gives the compressible Newtonian momentum equation:

$$
\frac{\partial(\rho\mathbf{u})}{\partial t}
+\nabla\cdot(\rho\mathbf{u}\otimes\mathbf{u})
=-\nabla p+\nabla\cdot\left[2\mu\mathbf{D}+\lambda(\nabla\cdot\mathbf{u})\mathbf{I}\right]+\rho\mathbf{b}.
$$

This divergence-of-stress form remains appropriate when viscosity varies in space. If \(\mu\) and \(\lambda\) are constant, it can also be written

$$
\rho\frac{D\mathbf{u}}{Dt}
=-\nabla p+\mu\nabla^2\mathbf{u}
+(\lambda+\mu)\nabla(\nabla\cdot\mathbf{u})+\rho\mathbf{b}.
$$

A frequently used incompressible, constant-density, constant-viscosity model is

$$
\nabla\cdot\mathbf{u}=0,
\qquad
\rho\left(\frac{\partial\mathbf{u}}{\partial t}+\mathbf{u}\cdot\nabla\mathbf{u}\right)
=-\nabla p+\mu\nabla^2\mathbf{u}+\rho\mathbf{b}.
$$

With kinematic viscosity \(\nu=\mu/\rho\), division by constant \(\rho\) gives acceleration terms and \(-\nabla p/\rho+\nu\nabla^2\mathbf{u}+\mathbf b\). The Laplacian simplification relies on constant viscosity and zero divergence. With variable viscosity, retain \(\nabla\cdot(2\mu\mathbf D)\); it is generally not just \(\mu\nabla^2\mathbf u\).

## 3. Compressible and incompressible are different closures

In a compressible flow, density is an evolving unknown and pressure generally depends on thermodynamic state. Mass and momentum alone are not a closed model: one needs an equation of state (for an ideal gas, for example, \(p=\rho R T\)) and usually a thermal-energy equation to determine temperature and pressure, together with material-property laws. Sound waves and density changes are part of the dynamics.

Incompressibility means material volumes do not change: \(D\rho/Dt=0\). The continuity equation then implies \(\nabla\cdot\mathbf u=0\). A common case is constant density everywhere and at all times, but incompressible models can also describe variable-density fluids if each parcel retains its density. Such models require appropriate transport and force terms; they are not automatically the constant-density equations above. The Boussinesq approximation, for example, neglects density variation in continuity and most inertia while retaining a small density dependence in buoyancy.

For incompressible flow, pressure is not found from a compressible equation of state. It acts as a constraint force that adjusts the velocity to remain divergence-free. Taking the divergence of the constant-\(\rho\), constant-\(\mu\) momentum equation gives

$$
\nabla^2p=-\rho\,\nabla\cdot\left[(\mathbf u\cdot\nabla)\mathbf u\right]
+\rho\nabla\cdot\mathbf b,
$$

where \(\nabla\cdot\partial_t\mathbf u=0\) and \(\nabla\cdot\nabla^2\mathbf u=0\). Boundary conditions for this pressure equation follow from the momentum and velocity boundary data; pressure is determined only up to an additive constant when only its gradient matters. This elliptic, domain-wide coupling is why pressure cannot be updated as a purely local thermodynamic variable in an incompressible solver.

## 4. Initial and boundary data are part of the model

A well-posed simulation specifies an initial velocity field (and density, temperature and composition for the relevant model) and boundary conditions on every part of the domain. Common choices include prescribed velocity at an inlet, no-slip velocity \(\mathbf u=\mathbf U_w\) at a solid wall moving with velocity \(\mathbf U_w\), prescribed traction or stress, and an outlet condition chosen to represent the physical downstream environment. For a stationary impermeable wall, no-slip gives \(\mathbf u=\mathbf 0\); it is a model of viscous-fluid/wall interaction, not a condition to impose blindly on every interface.

Thermal boundaries may prescribe temperature, heat flux, or a convective heat-transfer law. Initial and boundary data must be compatible with constraints such as incompressible \(\nabla\cdot\mathbf u=0\) and impermeability. At an interface, conservation and material physics determine which velocity, stress, temperature or heat-flux conditions apply. Poorly chosen outlet or pressure conditions can reflect disturbances or over-constrain the system even if the interior equations are correct.

## 5. Energy balance and thermal coupling

For a single-phase continuum with specific internal energy \(e\), total energy per mass is \(e+|\mathbf u|^2/2\). Let \(\mathbf q\) be conductive heat flux and \(r\) volumetric heating per unit mass. The total-energy balance is

$$
\frac{\partial}{\partial t}\left[\rho\left(e+\frac{|\mathbf u|^2}{2}\right)\right]
+\nabla\cdot\left[\left(\rho\left(e+\frac{|\mathbf u|^2}{2}\right)+p\right)\mathbf u\right]
=\nabla\cdot(\boldsymbol{\tau}\cdot\mathbf u-\mathbf q)
+\rho\mathbf b\cdot\mathbf u+\rho r.
$$

This form assumes continuum mechanics with no additional electromagnetic, chemical, radiative or interfacial energy terms; add such terms when they matter. For Fourier conduction, \(\mathbf q=-k\nabla T\) with conductivity \(k>0\). An equivalent internal-energy equation is

$$
\rho\frac{De}{Dt}=-p\nabla\cdot\mathbf u+\boldsymbol{\tau}:\nabla\mathbf u-\nabla\cdot\mathbf q+\rho r.
$$

The terms represent compression/expansion work, viscous dissipation, heat conduction and volumetric heating. For an incompressible fluid with constant \(\rho,c_p,k\), \(e\simeq c_pT\) up to a reference constant, and no phase or composition changes, this reduces to

$$
\rho c_p\left(\frac{\partial T}{\partial t}+\mathbf u\cdot\nabla T\right)
=k\nabla^2T+\boldsymbol{\tau}:\nabla\mathbf u+\rho r.
$$

If viscous heating and internal heat generation are negligible, the familiar advection–diffusion equation remains. If also \(\mathbf u=0\), it reduces to the heat equation \(\rho c_p\partial_tT=k\nabla^2T\). Thus a thermal-flow model couples velocity to temperature through advection, conduction, viscous dissipation and often temperature-dependent density and viscosity.

## 6. Reynolds number: inertia compared with viscosity

Choose characteristic length \(L\), speed \(U\) and time \(L/U\), and scale pressure by \(\rho U^2\). For constant-property incompressible flow, the dimensionless momentum equation becomes

$$
\frac{\partial\mathbf u^*}{\partial t^*}
+\mathbf u^*\cdot\nabla^*\mathbf u^*
=-\nabla^*p^*+\frac{1}{\mathrm{Re}}\nabla^{*2}\mathbf u^*+\mathbf b^*,
\qquad
\mathrm{Re}=\frac{UL}{\nu}.
$$

Thermal transport supplies additional scale comparisons. With thermal diffusivity \(\alpha=k/(\rho c_p)\), the Prandtl number is \(\mathrm{Pr}=\nu/\alpha\) and the Péclet number is \(\mathrm{Pe}=UL/\alpha=\mathrm{Re}\,\mathrm{Pr}\). Small \(\mathrm{Pe}\) means conduction spreads heat efficiently relative to advection at the chosen scale; large \(\mathrm{Pe}\) means temperature is carried mainly with the moving fluid, though thin thermal boundary layers may still need resolution. For natural convection, the Richardson number \(\mathrm{Ri}=g\beta\Delta T L/U^2\) compares buoyancy with inertia when a thermal expansion coefficient \(\beta\) is meaningful; it helps reveal when buoyant forcing cannot be omitted. Compressible thermal flows also compare speed with sound speed using Mach number \(\mathrm{Ma}=U/c\). Low Mach number alone does not justify a constant-density model if heating, composition or imposed pressure changes cause appreciable density variation.

A small Reynolds number indicates viscous effects are strong relative to inertia at the selected scales; a large value indicates inertia is important and thin shear layers or unstable motions may occur. Reynolds number alone does not determine whether a flow is laminar or turbulent: geometry, disturbances, boundary conditions and the flow's history matter. Turbulence is a three-dimensional, irregular range of motions with interacting scales, not simply “large velocity.” Directly resolving those scales can be prohibitively expensive, motivating carefully chosen averaging, large-eddy or other turbulence models. Such closures add assumptions and model error; they do not turn unresolved turbulence into an exact solution.

## 7. An exact benchmark: plane Poiseuille flow

Consider steady, fully developed flow between infinite stationary parallel plates at \(y=\pm h\), driven along \(x\) by a constant pressure gradient \(dp/dx<0\). Assume an incompressible Newtonian fluid with constant \(\mu\), no slip at both walls, no streamwise variation, and velocity \(\mathbf u=(u(y),0,0)\); take no streamwise body force. Continuity is satisfied, and the convective acceleration vanishes. The streamwise momentum equation is

$$
0=-\frac{dp}{dx}+\mu\frac{d^2u}{dy^2}.
$$

Integrating twice gives \(u(y)=(1/(2\mu))(dp/dx)y^2+C_1y+C_2\). Symmetry about \(y=0\) gives \(C_1=0\), and no slip \(u(\pm h)=0\) fixes \(C_2=-(1/(2\mu))(dp/dx)h^2\). Therefore

$$
u(y)=-\frac{1}{2\mu}\frac{dp}{dx}(h^2-y^2),\qquad u_{\max}=u(0)=-\frac{h^2}{2\mu}\frac{dp}{dx},\qquad \bar u=\frac{1}{2h}\int_{-h}^{h}u(y)\,dy=-\frac{h^2}{3\mu}\frac{dp}{dx}=\frac{2}{3}u_{\max}.
$$

This parabolic profile is an analytical check for discretization, wall conditions and pressure-gradient sign. Its assumptions matter: finite-width sidewalls, developing flow, non-Newtonian rheology, slip, unsteadiness or temperature-dependent viscosity change the solution.

## 8. What computation must preserve

Numerical methods approximate the differential balances on a mesh. In finite volume, each cell stores a volume average; face fluxes are shared between neighboring cells, so internal mass, momentum and energy transfers cancel pairwise. This makes conservation a structural advantage, provided fluxes, source terms and boundary conditions are implemented consistently. Spatial reconstruction and time integration still affect accuracy and stability.

Finite elements multiply equations by test functions and integrate by parts, producing a weak formulation that can handle complex geometry and flexible approximation spaces. For incompressible velocity–pressure problems, the discrete spaces must satisfy a suitable stability condition (such as the inf-sup/LBB condition) or use a justified stabilization; otherwise nonphysical pressure modes may appear. Finite-volume and finite-element methods are families, not guarantees of accuracy by name alone.

In a projection method, a provisional velocity is advanced using known or predicted pressure, then a pressure Poisson problem is solved to correct the velocity to a divergence-free field. Other methods solve coupled velocity–pressure systems or use pressure-correction variants. Splitting can introduce time-step and boundary errors; the discrete pressure equation and wall conditions need careful construction. For compressible flow, pressure-density-energy coupling is handled through the equation of state and a suitable compressible formulation, often with acoustic waves included.

Explicit time stepping is commonly limited by a Courant–Friedrichs–Lewy (CFL) condition: information must not cross too many cells in one step for the chosen scheme. A typical advective scale is \(\Delta t\lesssim C\,\Delta x/U\); explicit viscous diffusion often imposes \(\Delta t\lesssim C_\nu\Delta x^2/\nu\). The constants depend on dimension, mesh, discretization and stability region, so these are not universal guarantees. Compressible explicit solvers also face an acoustic scale based on \(U+c\), where \(c\) is sound speed. Implicit schemes can relax linear stability limits, but do not remove accuracy requirements, nonlinear convergence difficulties or the cost of resolving fast physics.

A credible computation checks more than whether the solver runs. Verify the implementation with conservation residuals, manufactured solutions or analytical cases such as Poiseuille flow; refine the mesh and time step to demonstrate convergence of quantities of interest; check iterative-solver tolerances and sensitivity to boundary choices. Validate the model by comparing predictions with independent measurements under matched conditions, including uncertainty. Agreement with one benchmark is verification evidence, not broad validation. Report equations, properties, boundary conditions, mesh, time step, solver and convergence criteria so results can be reproduced. No numerical result is implied here.

## 9. Scope and mathematical status

The continuum Newtonian model is powerful when the fluid can be treated as a continuum and its constitutive assumptions are appropriate. It may require extensions for rarefied gases, non-Newtonian liquids, multiphase interfaces, reactive mixtures, strong compressibility, phase change or micro-/nanoscale effects. Even within its scope, a model's predictive quality depends on measured properties, boundary data and numerical resolution.

For three-dimensional incompressible Navier–Stokes with smooth divergence-free initial data, global-in-time weak (Leray–Hopf) solutions are known to exist in the standard setting. Whether such solutions are always smooth and unique for all time—or whether smooth initial data can develop a singularity—remains a famous open mathematical problem. This is not a claim that ordinary simulations routinely become singular, nor does it mean the equations lack useful solutions: local smooth solutions and extensive physically useful computations are established. The unresolved question concerns a general global regularity and uniqueness theorem in three dimensions.

The practical lesson is that Navier–Stokes is a conservation framework joined to constitutive physics, closure, data and computation. Keeping those ingredients explicit makes it possible to choose the right model, interpret its pressure and heat-transfer behavior, and tell a verified calculation from an attractive but unsupported picture.
