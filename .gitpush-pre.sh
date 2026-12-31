# GITPUSH_INFO_VERSION=4.49
pnpm install --frozen-lockfile --prefer-offline
pnpm exec eslint .
pnpm exec tsc --noEmit --incremental false
