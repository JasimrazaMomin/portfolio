---
title: ReproPack
summary: A prototype for investigating fleet health and incidents.
status: Prototype
category: systems
order: 3
role: Prototype developer
experiment: Investigate a fictional fleet incident and follow service health through recovery.
cover:
  path: /images/repropack.jpg
  alt: Concept diagram showing several fleet nodes feeding into one incident view
  caption: Concept illustration of a fleet investigation workflow.
---

## The problem

When something goes wrong across a fleet, the first challenge is often deciding where to look. ReproPack explores a workflow that starts with fleet health and leads into the events that might explain an incident.

## What I built

ReproPack uses distributed agents to run read-only health checks on services and web endpoints. A central hub collects those observations and groups failing checks into incidents. The dashboard shows the history of a check so I can trace when a service failed and when it recovered.

When an agent can’t reach the hub, it holds observations locally and retries delivery. That helps preserve evidence during a connection outage.

## Planned browser demo

The portfolio demo will use fictional hosts and events so visitors can investigate an incident without connecting to a real fleet.
