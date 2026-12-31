## Adaptive connectivity

Structural plasticity is a change in which connections exist or participate during learning. I’m interested in separating the effects of those structural changes from the effects of ordinary weight updates. A matched fixed-connectivity baseline would help distinguish topology changes from differences in capacity or training budget.

## Gradient interference

When two learning objectives produce updates that point in opposing directions on shared parameters, improving one objective can interfere with improving the other. I want to examine where that interference appears and whether changes in connectivity alter it.

## Emergent specialization

I’m also asking whether different units begin to contribute more to particular tasks without being assigned a role in advance. One way to probe this would be to compare activity across tasks and check whether temporarily removing a group of units affects some tasks more than others.

These are research questions and possible ways to test them. The work is in progress.
