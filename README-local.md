# Notes App + MongoDB + GitHub Actions + Local Kubernetes

This starter project gives you:
- an Express notes API
- MongoDB with authentication enabled
- a dedicated MongoDB app user
- Kubernetes manifests for a local `kind` cluster
- a GitHub Actions pipeline that tests on GitHub-hosted runners and deploys on your self-hosted runner

## 1. Local prerequisites

Install and verify:
- Docker
- kubectl
- kind
- GitHub self-hosted runner on the same machine as the cluster

Kind runs Kubernetes nodes as Docker containers, and it supports loading images with `kind load docker-image`. GitHub self-hosted runners automatically receive labels such as `self-hosted`, `linux`, and `x64`. citeturn482612search5turn482612search1turn482612search8

## 2. Create the cluster

```bash
kind create cluster --config kind/kind-config.yaml
kubectl cluster-info --context kind-homelab
```

The kind config maps host port `8080` to the node's `30080`, so the NodePort service will be reachable at `http://127.0.0.1:8080`. kind documents `extraPortMappings` as the cross-platform way to get traffic into a cluster. citeturn751874search0

## 3. Add GitHub repository secrets

Add these in **Settings → Secrets and variables → Actions**:
- `MONGO_ROOT_USERNAME`
- `MONGO_ROOT_PASSWORD`
- `MONGO_APP_USERNAME`
- `MONGO_APP_PASSWORD`

## 4. Add a self-hosted runner

In GitHub:
- open your repository
- go to **Settings → Actions → Runners**
- create a **Linux x64 self-hosted runner**
- install it on the same machine where kind is running

The machine only needs to communicate outbound with GitHub to receive jobs. citeturn482612search4turn482612search8

## 5. Push the project

```bash
git init
git add .
git commit -m "Initial secure notes app"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## 6. What the workflow does

- `build-and-test` runs on `ubuntu-latest`
- `deploy-local` runs on your self-hosted runner
- the deploy job builds the image locally, loads it into kind, creates Kubernetes secrets, applies manifests, and checks `/health`

## 7. Security choices in this starter

MongoDB’s official image recommends setting a root username and password if the instance could be exposed, and more complex user setup is supported through `/docker-entrypoint-initdb.d/`. This starter uses that pattern to create a dedicated application user for `notesdb`. citeturn482612search2turn751874search1

MongoDB itself binds to localhost by default in self-managed installs, but containers often change exposure depending on networking and published ports. Here, MongoDB is only exposed as a Kubernetes `ClusterIP`, not a public service. citeturn482612search11turn482612search15

## 8. Important limitation

This starter uses `emptyDir` for MongoDB to keep local deployment simple. That means notes do **not** survive Mongo pod recreation. For a stronger setup, switch MongoDB to a persistent volume next.
