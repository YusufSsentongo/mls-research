---
layout: post
is_post: true
kind: project
title: "JRB-1 Downdraft Gasifier: OpenFOAM Simulation Study"
description: "An ongoing computational study of reacting flow in a porous bed, using the published JRB-1 gasifier study as a reference. No validated performance result is claimed."
category: "Ongoing study"
date: 2026-12-27
author: Ssentongo Yusuf
permalink: /projects/jrb-1-gasifier/
thumbnail: /pages/projects/projects/jrb-1-gasifier/assets/images/thumbnail.svg
---

This **ongoing OpenFOAM simulation study** of the JRB-1 downdraft gasifier described by Chawdhury and Mahkamov. It focuses on a reacting porous bed and on carefully comparing a computational setup with the published study. It is not presented here as a completed, validated reconstruction.

![Conceptual, not-to-scale flow diagram of a downdraft gasifier and reacting porous bed; it does not depict measured JRB-1 geometry or simulation results.]({{ '/pages/projects/projects/jrb-1-gasifier/assets/images/thumbnail.svg' | relative_url }})

## Project question

How can a reacting-flow model of a porous biomass bed be set up and examined so that its physical assumptions, solver implementation, and any later comparison with the JRB-1 reference are explicit and checkable?

The reference article is **“Development of a Small Downdraft Biomass Gasifier for Developing Countries”** by M. A. Chawdhury and K. Mahkamov (DOI: `10.3329/jsr.v3i1.5613`). It reports the design and testing of the JRB-1 unit. The numerical case is Yusuf’s computational work; it should not be assumed to reproduce the experimental device exactly merely because it uses JRB-1 as its reference.

## Work documented to date

- An OpenFOAM case for a downdraft gasifier has been under active development, with a reacting porous-bed region.
- The case has been examined against the Chawdhury–Mahkamov JRB-1 study, including discussion of ignition placement, species fields, chemical reactions, and how the solver applies reaction-rate expressions.
- Solver-specific checks matter: reaction coefficients, reaction orders, solid-phase rate laws, and any diffusion limitation must be interpreted from the exact solver and case files, not inferred from a reaction list alone.

These points describe work and questions documented in the project history. They do **not** establish that a final configuration has been independently reproduced, that all chemistry has been corrected, or that a final simulation has passed verification.

## Evidence versus model choices

### What the reference reports

The paper describes ignition with charcoal near the throat and also discusses later ignition arrangements. It does not give an exact coordinate for the ignition point, nor a precise seed size or seed temperature. Those omissions limit how literally an ignition patch in a numerical case can be matched to the experiment.

### What belongs to the numerical setup

Ignition regions, temperatures, and coordinates are model choices where the reference does not specify them. They should not be described as experimentally measured values.

Likewise, porous-bed porosity, initial species mass fractions, material properties, reaction kinetics, boundary conditions, and numerical controls are model inputs unless the reference explicitly supplies the corresponding quantity and definition. In particular, a gas-phase species mass fraction is not the same thing as the species mass per total volume of a bed: pore volume and the solver’s field definitions matter when interpreting a porous region.

## Current status and limits

The project is ongoing. The available record supports an active OpenFOAM modelling and review effort, but does not provide a complete reproducibility package, a documented final solver-and-chemistry configuration, quantified grid/time-step checks, or a validated match to experimental measurements. No gas composition, efficiency, temperature profile, conversion rate, or other performance result is claimed on this page.

Before interpreting outputs as predictive, the case needs a traceable record of the solver version and reaction implementation; mesh and boundary/initial conditions; units and definitions of porous-region fields; and numerical settings. Conservation checks, residual and time-step behavior, mesh sensitivity, and comparisons against clearly defined published observations should then be documented. A comparison is meaningful only where the experimental and model quantities, operating conditions, and averaging conventions are sufficiently alike.

## Possible next direction

Optimization or machine-learning analysis of simulation data has been discussed as a possible later extension, alongside wider interests in optimal transport and optimization for thermal-fluid and energy-system problems. These are **prospective directions**. This page does not claim that an optimization campaign, trained model, optimal design, or optimal-transport analysis has been completed.

## Reference

M. A. Chawdhury and K. Mahkamov, “Development of a Small Downdraft Biomass Gasifier for Developing Countries,” *Journal of Scientific Research*. DOI: `10.3329/jsr.v3i1.5613`.
