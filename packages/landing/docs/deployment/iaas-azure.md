# Deploy to Azure

**Azure Container Apps** is the best fit: managed containers with native support
for **Azure Files** mounts — persistent storage for `/data` without managing
VMs.

## Azure Container Apps + Azure Files

### 1. Resource group + storage

```sh
az group create -n rg-open-base -l eastus
az storage account create -n stopen-base$RANDOM -g rg-open-base \
  --sku Standard_LRS
az storage share create -n open-base-data \
  --account-name <storage-account> --quota 1
```

### 2. Container App

```sh
az containerapp env create -n cae-open-base -g rg-open-base \
  --location eastus

az containerapp create -n open-base -g rg-open-base \
  --environment cae-open-base \
  --image ghcr.io/hieudoanm/open.base:latest \
  --target-port 8080 \
  --ingress external \
  --min-replicas 1 --max-replicas 1 \
  --cpu 0.5 --memory 1Gi \
  --env-vars JWT_SECRET="$(openssl rand -hex 32)" PORT=8080 OPEN_BASE_DATA=/data \
  --volumes open-base-data=/data \
  --volume-mounts /data=open-base-data
```

For the volume you must first create an **Azure Files-backed volume** on the
environment and grant the environment's managed identity
`Storage File Data Privileged Contributor` on the share — the portal flow
(Container App → Volumes → Azure Files) walks through it; the CLI equivalent
uses `az containerapp env storage set`.

Alternatively deploy from source with the repo `Dockerfile`:

```sh
az containerapp up -n open-base -g rg-open-base \
  --environment cae-open-base --source . \
  --target-port 8080 --ingress external
```

(`az containerapp up` builds the Dockerfile in Azure and can attach storage
interactively.)

## Health & TLS

- Ingress terminates TLS automatically on the `*.azurecontainerapps.io` domain;
  map a custom domain if needed.
- Health probe: set the readiness path to `/api/health` in the portal or via
  `--probes` in Bicep/Terraform.

## AKS / VM alternative

For anything beyond a single instance, run the image on **AKS** with an Azure
Disk (RWO) or **Azure Files** (RWX) PVC mounted at `/data` — standard Kubernetes
`PersistentVolumeClaim` + the `ghcr.io` image.

## Terraform

See [Terraform](with-terraform.md) — the `azurerm` provider covers
`azurerm_container_app`, `azurerm_storage_share`, and the environment in one
apply.
