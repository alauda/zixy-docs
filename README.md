# Alauda Data Services Cache Proxy documentation

This repository contains the product documentation for **Alauda Data Services
Cache Proxy** (`zixy-operator`), built with `@alauda/doom`.

The companion operator source repository lives in the sibling directory
`../zixy-operator`. CRD schemas under `docs/shared/crds/` are kept in sync with
`../zixy-operator/config/crd/bases/`.

## Local development

Install Node.js and Yarn (`4.9.4`), then run:

```bash
yarn install
yarn dev
```

Other useful commands:

```bash
yarn lint
yarn build
yarn serve
```

Operator installation covers both the Alauda Container Platform Web Console
(`OperatorHub`) and the CLI. Gateway lifecycle and multi-site switchover
procedures are CLI-based (`kubectl`). See `STYLE_GUIDE.md` and `OUTLINE.md` for
authoring conventions and the site navigation map.
