# READ ME FIRST: rules for any chat working on the AKHIvex website

Read this file before you run any prompt or change anything. Owner: Badawy.

## 1. Where things live
- **GitHub repo `badawycs26/Akhivex`, branch `main`, is the source of truth for the site code.** It is a flat folder: `index.html` at the root, plus `ai-readiness/`, the four service pages, `privacy/`, `gen/gen.py` and the shared files.
- **The Project folder `akhivex-site/`** holds the same files so every chat can read them, plus `TASKS.md` (the task log) and `README.md` (how the site and the assessment work). `TASKS.md` lives only in the Project.
- The live site is akhivex.com (Cloudflare Worker `cold-disk-08a6`). A deploy config (`wrangler.jsonc`) is on `main`, so **a push to `main` may publish the site**. Check the live site after pushing; if it did not update, send Badawy a zip to upload in the Cloudflare dashboard.

## 2. Before you start
1. Read `akhivex-site/TASKS.md` (what is done, what is waiting, decisions not to revisit) and `akhivex-site/README.md` (structure, rules, assessment scoring).
2. Get the code: add the repo with the `add_repo` tool (owner `badawycs26`, repo `Akhivex`, access `push`), then clone it. If it is already cloned in this session, run `git pull` first.
3. Obey the "Decided not to do" list in `TASKS.md` and the decisions in `README.md`. If a request conflicts with one, tell Badawy before changing it.
4. `og-image.png` is binary. It is in the repo and the zip, not in the Project.

## 3. Making a change
- **Work directly on `main` and push to it once tests pass (Badawy's standing instruction, 2026-12-05). Do not create a branch unless Badawy asks for one.** If Badawy asks to review first for a task, do that.
- To get push access, use `add_repo` with access `push`. If the session's permission check blocks a push, do not work around it: tell Badawy exactly that and ask how to proceed.
- Make the change in the cloned repo, test it (desktop and a 320px phone width, English, Arabic and French where text changed), then commit with a clear message and push to `main`.
- Service pages are generated: edit `gen/gen.py` and rerun it. Do not hand-edit those four `index.html` files.
- Keep the site simple, plain files, no database, no Worker, no build step.
- Never commit secrets. The Web3Forms access keys in `contact.js` and `ai-readiness/assessment.js` are public by design; do not add any other keys.

## 4. After the change (always)
1. Update the matching files in the Project folder `akhivex-site/` so other chats see the same code (read the doc first, then write the full file back).
2. Update `akhivex-site/TASKS.md`: add or update the task and its status, with the date. Do not mark live behaviour as done until Badawy has uploaded the zip and tested it.
3. Build a flat zip of the site (without `.git`, `README.md`, `READ-ME-FIRST.md` and `gen/` is fine to include or leave out) as `akhivex-site-vN.zip` when Badawy needs to upload, and send it to him.
4. Tell Badawy in a few lines what changed, the commit, and what he must do next (upload, test).

## 5. Things a chat cannot do
- Publish to Cloudflare, change Web3Forms or Google Search Console settings, or confirm real email delivery and hCaptcha. Ask Badawy to do these and report back.
- Delete Project files (blocked). List them in `TASKS.md` for Badawy to delete.

## 6. How Badawy likes to work
Short, direct answers. Clear numbered steps when he has to do something. No long explanations.
