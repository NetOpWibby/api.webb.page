default:
  @just --list

build: build-linux build-mac build-windows

build-linux:
  @echo "[INFO] Building Linux executable…"
  deno compile --allow-env --allow-net --allow-read --allow-run --allow-sys --allow-write --output build/linux/sona --target x86_64-unknown-linux-gnu --no-check --include ./dbschema --include ./schema --include .env --include gel.toml --include=version.txt entry.ts

build-mac:
  @echo "[INFO] Building macOS executable…"
  deno compile --allow-env --allow-net --allow-read --allow-run --allow-sys --allow-write --output build/mac/sona --no-check --include ./dbschema --include ./schema --include .env --include gel.toml --include=version.txt entry.ts

build-windows:
  @echo "[INFO] Building Windows executable…"
  deno compile --allow-env --allow-net --allow-read --allow-run --allow-sys --allow-write --output build/windows/sona --target x86_64-pc-windows-msvc --no-check --include ./dbschema --include ./schema --include .env --include gel.toml --include=version.txt entry.ts

clean:
  rm -rf build

deploy:
  ./deploy.sh

lint:
  deno lint

test:
  deno check

# run project for local development
dev:
  deno run --allow-env --allow-net --allow-read --allow-run --allow-sys --allow-write --watch entry.ts development

release: version clean build
  @echo "[INFO] Release versioned and built"

# run project for production
start:
  deno run --allow-env --allow-net --allow-read --allow-run --allow-sys --allow-write entry.ts

# generate version.txt
version:
  @echo "[INFO] Updating version.txt with ChronVer"
  @deno eval "const now = new Date(); const version = \`\${now.getFullYear()}.\${String(now.getMonth() + 1).padStart(2, '0')}.\${String(now.getDate()).padStart(2, '0')}\`; console.log(version); await Deno.writeTextFile('version.txt', version);"
  @echo "[INFO] Version updated: $(cat version.txt)"
