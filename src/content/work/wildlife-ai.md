---
title: Wildlife AI
summary: An audio workbench that listens for species in field recordings, even when several animals call at once.
category: Applied machine learning
repository: https://github.com/Tarang06go/wildlife-ai-studio
order: 2
stack: [Python, Perch V2, ONNX Runtime, FastAPI, React]
---

## What's making that sound?

A field recording might contain one clear bird call, a chorus of frogs, or just wind. Drop a clip into Wildlife AI Studio and it looks for a primary species, flags possible overlapping callers, and places their activity on a timeline.

## Knowing when to leave a clip unidentified

The decision layer compares specialist models with Google's Perch audio model. It considers which species each model covers, how far apart its leading candidates are, and whether a call repeats. When the evidence is thin, the interface can leave the main identification open.

That choice matters in a noisy recording. In one test with bird, frog and insect calls mixed together, the system missed two intended species. The evaluation includes that clip alongside successful matches, so you can see where the approach breaks down.

[Watch the recorded walkthrough](https://github.com/Tarang06go/Tarang06go/blob/main/wildlife-ai-studio/unified-v1.2.mp4) · [Explore the evaluation recordings and findings](https://github.com/Tarang06go/wildlife-ai-studio/blob/main/evaluation/final-stress-v1.2/REPORT.md)
