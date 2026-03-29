# MongoDB Hardening Checklist

- [ ] MongoDB is not exposed with a public LoadBalancer.
- [ ] MongoDB is only reachable as a ClusterIP service inside Kubernetes.
- [ ] Root MongoDB credentials are stored as Kubernetes secrets, not committed to Git.
- [ ] The application uses a dedicated MongoDB account, not the root account.
- [ ] The application account is limited to the `notesdb` database.
- [ ] The Node.js application receives its MongoDB URI from a secret.
- [ ] GitHub Actions deploys only from `main`.
- [ ] Production deployment uses a self-hosted runner on the same machine as the cluster.
- [ ] The image is loaded into kind locally instead of pushing secrets into a public cluster.
- [ ] Access checks were verified with at least one allowed action and one denied action in MongoDB.

## Suggested proof commands

```bash
kubectl get svc -n notes-prod
kubectl get pods -n notes-prod
kubectl exec -it deploy/mongo -n notes-prod -- mongosh
```
