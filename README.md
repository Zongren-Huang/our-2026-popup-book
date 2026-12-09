# 《2026 的我们》

A digital pop-up book. Read `00 Start Here.md` first. It has the status, the decisions and the open points.

## Get it on a new device

The papercraft kit is a git submodule, so the clone needs one more flag:

```bash
git clone --recurse-submodules <this repository URL>
```

If the `papercraft-kit` folder is empty after a clone without the flag:

```bash
git submodule update --init
```

## Look at the book

Start a local server in this folder, then open `http://localhost:8765/book/`:

```bash
python -m http.server 8765     # macOS / Linux: python3
```

Why a server: the page loads its modules and the figure sheet over http. A double click on `index.html` does not work.

## Credits

The paper look comes from the papercraft kit of Shikhar, https://github.com/xikhar/papercraft (MIT license), in `papercraft-kit/`.
