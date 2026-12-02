---
title: Kavyr
summary: A deployment workspace for shipping a repo, watching it build, and rolling back when a release goes sideways.
category: Cloud infrastructure
repository: https://github.com/Tarang06go/CloudDeploy-Pro
order: 1
stack: [TypeScript, Docker, PostgreSQL, AWS Lambda]
---

## From a repo to a release

Paste a GitHub URL into Kavyr and the workspace follows that commit from build logs to a running application. Each release keeps its configuration, health checks and temporary HTTPS address together. If an update goes wrong, you can send traffic back to the previous release.

The build starts with the repository's Compose file or Dockerfile. For supported projects that have neither, Kavyr can generate a recipe. A small Flask service, for example, can deploy without its author having to write a container setup first.

## Taking the infrastructure down

The environment manager stays online between sessions. An administrator can bring up workload resources for a timed session and let them go when the work is done. The public playground replays a recorded deployment so anyone can explore that process without starting cloud resources.

[Read the deployment walkthrough on GitHub](https://github.com/Tarang06go/CloudDeploy-Pro#deploy-a-repository-online)
