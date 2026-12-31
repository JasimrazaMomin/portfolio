---
title: ML Accelerator
summary: A Python compiler and simulator for scheduling machine learning workloads.
status: Simulator
category: systems
order: 4
role: Compiler and simulator project
experiment: Choose a workload and memory limit, then see its computed schedule.
cover:
  path: /images/ml-accelerator.jpg
  alt: Concept diagram with data transfer, compute, and memory lanes
  caption: Illustration of a scheduling timeline. The layout is schematic.
---

## The problem

Running a model involves deciding when to move data, when to compute, and what can fit in memory. This project explores those decisions in software.

## What I built

The Python compiler takes supported Keras models and breaks their layers into smaller operations. The simulator schedules those operations on modeled compute units and tracks when data moves between SRAM and DRAM. That makes it possible to see how memory capacity and transfer time affect the schedule. I check the numerical outputs against NumPy and saved-model Keras predictions.

## Planned browser demo

The planned browser demo will let visitors choose a small workload and a memory limit, then see a computed schedule. Its output will be checked against the Python reference before the demo is linked here.
