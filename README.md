# ports

See what is holding a TCP port, free it, or find the next free one. One file, no dependencies, Node 18+.
Works on Windows, macOS and Linux and isn't tied to any project: copy `ports.mjs` anywhere.

```
node ports.mjs list [port...]          who is listening (everything if no ports given)
node ports.mjs free <port...> [--yes]  stop whatever holds those ports (asks first)
node ports.mjs next <port>             print the first free port at or above <port>
```

Use it without installing anything: copy `ports.mjs` and run `node ports.mjs ...`. Or clone this repo and run `npm link` to get a `ports` command (`ports list`, `ports free 8080`, `ports next 8080`).

Examples:

```
node ports.mjs free 8080 8089 4455 --yes
for /f %p in ('node ports.mjs next 8080') do set HTTP_PORT=%p     # cmd (use %%p in a .cmd file)
```

Safety: it never stops its own process, its parent shell, or Windows System/Idle (pid 0/4).
Without a terminal it refuses to stop anything unless `--yes` is given.
If a port stays busy after `free`, the process probably belongs to another user or service: re-run from an administrator shell (Windows) or with `sudo` (macOS/Linux).

Tested on Linux. The Windows path (netstat, tasklist, taskkill, PowerShell for the command line) has not been run on a real PC yet.
