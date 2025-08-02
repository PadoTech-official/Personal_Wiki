# 🧠 Personal Wiki – Next.js + Mongo + OpenAI

A markdown-powered knowledge base you host yourself. Write in a rich editor, organise pages in a tree, tag & filter them, export to PDF, and – the fun part – let an LLM auto-summarise every page and power semantic search.

<p align="center">
  <img src="./docs/screenshot.png" alt="Screenshot of the wiki UI" width="700"/>
</p>

## ✨ Why you might like it

* **Zero friction editing** – write in markdown, see a live preview, _autosave_ every few seconds.
* **Hierarchical sidebar** – pages nest infinitely; collapse and expand like a file explorer.
* **Tag filtering** – click a tag to instantly pare the tree down to what matters.
* **AI goodies** – on each save we call OpenAI:
  * _Summary_ → 2-3 bullet recap stored alongside the page.
  * _Embeddings_ → vectors stored in Mongo so search is meaning-aware.
* **Blazing search** – type a question, get the most relevant pages ranked by cosine similarity with a short snippet.
* **One-click PDF** – hit “Export” and receive a nicely formatted PDF of any page.
* **Auth that just works** – GitHub OAuth via NextAuth.
* **All in one repo** – Next.js 14 **App Router**, TailwindCSS, Mongoose.

## 🚀 Quick start

```bash
# 1. Grab the code
pnpm install        # or npm/yarn

# 2. Fill in your secrets
cp .env.example .env.local
# add MONGODB_URI, GITHUB_*, OPENAI_API_KEY … (see below)

# 3. Run it
pnpm dev            # http://localhost:3000
```

Open `/editor`, write a page, hit **Save** → the sidebar refreshes and you can try the search bar right away.

### Required environment variables

| key | what it’s for |
| --- | --- |
| `MONGODB_URI` | connection string for your Atlas / local Mongo |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | OAuth app credentials |
| `OPENAI_API_KEY` | summaries + embeddings |
| `PUPPETEER_EXECUTABLE_PATH` | _(optional)_ chromium path on Vercel for PDF export |

## 🛠️ Tech stack

* **Next.js 14 App Router** – full-stack pages & API routes.
* **Mongoose** – schema for `Page` (title, slug, markdown, summary, embedding, …).
* **TailwindCSS** – styling.
* **@uiw/react-md-editor** – comfy markdown editing.
* **OpenAI SDK** – chat completions + embeddings.
* **Puppeteer** – HTML → PDF serverless.

## 🧩 Project structure

```
src/
 ├─ app/           # pages & API routes
 │   ├─ editor/    # markdown editor UI
 │   ├─ api/
 │   │   ├─ pages/         # CRUD + PDF export
 │   │   └─ search/        # semantic search endpoint
 │   └─ providers.tsx      # SessionProvider wrapper
 ├─ components/    # Sidebar, SearchBar, etc.
 ├─ lib/           # mongodb.ts, ai.ts, openai.ts helpers
 └─ models/        # Page.ts mongoose schema
```

## 🐳 Deploying to Vercel

1. Push to GitHub (see *pushing from multiple accounts* below).  
2. “New Project” → import repo → add the same env vars.  
3. Tick the **Serverless Functions** region close to your DB. That’s it.

_Note_: if PDF export fails on Vercel, set `PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium` or use the **edge-compatible** rendering fallback (see comments in `route.ts`).

## 🔐 Pushing from a second GitHub account

If you have work (Account A) and personal (Account B) GitHub identities on the same machine, the simplest, cleanest route is **SSH aliases**:

```bash
# 1. generate a unique key for Account B
ssh-keygen -t ed25519 -C "me@accountB" -f ~/.ssh/id_ed25519_accountB

# 2. add the public key to Account B → Settings → SSH keys

# 3. alias in ~/.ssh/config
Host github-accountB
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_accountB

# 4. point this repo at the alias
cd personal_wiki
git remote set-url origin git@github-accountB:AccountBUsername/personal-wiki.git

git push -u origin main  # voilà
```

More options (PATs, multiple HTTPS creds, etc.) are covered in GitHub’s docs [“Managing multiple accounts”](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-your-personal-account/managing-multiple-accounts) and this excellent DEV post [Push to multiple GitHub accounts!](https://dev.to/nikhil_mahato/push-to-multiple-github-accounts-3k99).

## 🤝 Contributing

Bug reports & PRs welcome!  
Feel free to open a Discussion if you have feature ideas – or just fork and make it yours.

## 📄 License

MIT – do whatever you like, just keep the notice.
