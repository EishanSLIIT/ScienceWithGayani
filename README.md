# Science with Gayani Pathirana

A complete Next.js App Router and TypeScript project for Grades 7, 8 and 9 in Sri Lanka. The default language is Sinhala. Students can switch to English from any page.

## Quick start

Use Node.js 24.x and the npm version bundled with it. No environment variables are needed for the classroom.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop with Ctrl+C before running `npm run check`. For a production preview, use `npm start` after the build.

**Before going online**, confirm the public timetable, WhatsApp number, registration text and qualifications. Keep any database credentials out of the repository. Rotate a password immediately if it was sent in a message.

## Contents

1. Run in VS Code
2. Save to GitHub
3. Deploy on Vercel
4. Optional Atlas setup
5. Edit, update and troubleshoot
6. Lesson paths, data and developer notes

## 1. Run the site in VS Code

Open Gayani Pathirana’s Sinhala and English science classroom on your computer. The 53 topics and 168 quiz questions work without MongoDB.

> **Protect your database password**
>
> If a password was shared, open the Database Users list in your MongoDB Atlas project. Edit the affected user, set a new unique password and save. Update any apps using the old password. Keep the new one in a password manager and out of chat and GitHub.

### 1.1 Install the tools

On your computer, install **Node.js 24.x** with npm, **Git** and **Visual Studio Code** using the links below. Restart VS Code after installing. You will also need GitHub and Vercel accounts.

### 1.2 Open the extracted project

Extract **science-with-gayani-nextjs.zip**. In VS Code, choose **File > Open Folder** and select the inner **science-with-gayani** folder. In Explorer you should see **app**, **components**, **lib**, **public** and **package.json** together.

### 1.3 Check the tools and start the website

Choose **Terminal > New Terminal**. Run each line separately. The first line should show v24.x. The next two should print version numbers.

```bash
node --version
npm --version
git --version
npm ci
npm run dev
```

Leave this terminal running. Open **http://localhost:3000** in your browser, or use the Local URL shown in the terminal if the port changed. Switch to English and open Grade 9 > Density. Try the first question.

### 1.4 Check the production build

Click in the terminal and press **Ctrl+C** to stop development. Run the command below. It checks TypeScript, runs the tests and builds the site. Wait for a successful build before continuing.

```bash
npm run check
```

To preview that build, run **npm start** and open the local URL again. Stop it with **Ctrl+C**. For day-to-day editing, use **npm run dev**.

**Useful links**  
[Node.js 24](https://nodejs.org/en/download) · [Git](https://git-scm.com/downloads) · [VS Code](https://code.visualstudio.com/download) · [Next.js setup](https://nextjs.org/docs/app/getting-started/installation)

## 2. Put the project on GitHub

Keep your source code in a private repository. The deployed website can still be public. Do these steps once, inside the folder that contains package.json.

### 2.1 Check the information families will see

Open **lib/classes.ts**. Confirm the 2027 start dates, timetable, public WhatsApp number and draft. Check the profile and qualifications in **components/home.tsx**. Save any edits, then repeat **npm run check**.

### 2.2 Create the local Git repository

In the VS Code terminal, run these commands in order. They start a branch named main, prepare the files and list everything Git is about to save.

```bash
git init -b main
git add .
git status --short
```

Check the list before moving on. Keep **.gitignore**. Stop if you see **.env.local**, a real connection string, **node_modules** or **.next**. Fix the ignore rules and remove any secrets from staged files.

### 2.3 Save the first version

```bash
git commit -m "Add science classroom"
```

If Git asks for your identity, run the two lines below with your name and a verified GitHub email or your GitHub no-reply address. Then run the commit command again.

```bash
git config user.name "Your Name"
git config user.email "YOUR_GITHUB_EMAIL"
```

### 2.4 Publish from VS Code

Open **Source Control** and choose **Publish to GitHub**. If hidden, open the Command Palette with **Ctrl+Shift+P** or **Cmd+Shift+P** and search for that command. Sign in to GitHub, choose **Private**, and name it **science-with-gayani**.

Open the repository on GitHub. Confirm **main** contains **package.json**, **app** and **README.md** at the top level. Your ZIP and any local secrets should be absent.

> **If you prefer to publish using the terminal**
>
> Use the alternative commands in the project README before publishing. Choose one method only to avoid creating a second repository.

### Alternative to the Publish to GitHub button

Skip this part if you already published in VS Code. After the first local commit, go to [github.com/new](https://github.com/new) and create an empty **private** repository called `science-with-gayani`. Leave the README, .gitignore and license options unchecked. Replace `YOUR_USERNAME` with your GitHub username and run the following in the same folder.

```bash
git remote add origin https://github.com/YOUR_USERNAME/science-with-gayani.git
git push -u origin main
```

Complete GitHub sign-in in the browser if prompted. Never put a password or token into the URL. Refresh the repository and check the file list. If Git reports that origin already exists, inspect `git remote -v` before doing anything else. Reuse the correct remote instead of creating a duplicate.

**Useful links**  
[GitHub account](https://github.com/signup) · [VS Code publishing](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes) · [Git commands](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [New repository](https://github.com/new)

## 3. Publish the classroom

Connect Vercel to the GitHub repository. Leave database settings empty for the first deployment so the whole classroom can run immediately.

### 3.1 Choose the right plan and import the repository

Sign in at **vercel.com** with GitHub. Vercel’s Hobby plan is for personal or non-commercial use. For a site advertising paid tuition, choose a commercial plan such as Pro. Check pricing before subscribing.

Select **Add New > Project**, or use the Import project link below. Connect GitHub if prompted. Grant the Vercel GitHub app access to **science-with-gayani**, select that repository and click **Import**.

### 3.2 Check the project settings

| Project setting | Value |
|---|---|
| `Framework preset` | Next.js |
| `Root directory` | ./  (where package.json is located) |
| `Node.js version` | 24.x, as specified in package.json |
| `Install, build and output` | Leave all three on the Next.js defaults. |
| `Environment variables` | Leave empty for this first deployment. |

Click **Deploy**. After the build says **Ready**, select **Visit**. In the project’s Domains list, copy the production address ending in **.vercel.app**, or your connected custom domain.

### 3.3 Test the link as a student

Open the production address in a private browser window and on a phone. Check Sinhala and English, all three grades, the class schedule and a quiz. Refresh a lesson page to confirm its link works directly.

Select **Register**, pick a grade and check **Open WhatsApp**. Confirm the recipient and message before sending. The family sends the request in WhatsApp. Gayani can reply privately with the Zoom link.

> **If families see a Vercel sign-in page**
>
> First confirm they have the production domain. To keep previews private and allow public access to the production domain, check **Settings > Deployment Protection > Standard Protection**. Test again while signed out.

You can now share the production link. Skip section 4 if you only need the lessons, quizzes, timetable and WhatsApp registration.

### Deployment notes

The production branch should be `main`. Keep the Next.js preset, normal `npm run build` build step and framework-managed output. Keep `package-lock.json` committed so npm can reproduce the install. This project uses a Node.js Route Handler for optional MongoDB writes. Do not set a static HTML export, a custom output directory, or a start command for Vercel.

If the private repository does not appear, check which GitHub account owns the repository and whether the Vercel GitHub App has permission to access it. Select the correct owner and repository, then refresh the import page. When sharing the classroom, copy the production domain from the project. A preview URL may require Vercel sign-in.

**Useful links**  
[Import project](https://vercel.com/new) · [Setup help](https://vercel.com/academy/vercel-foundations/vercel-account-setup) · [Plan terms](https://vercel.com/legal/terms) · [Access settings](https://vercel.com/docs/deployment-protection) · [GitHub updates](https://vercel.com/docs/git/vercel-for-github)

## 4. Save shared quiz totals

Only enable this if you want class statistics. Quiz results already work in the browser. MongoDB adds a voluntary Share my score button after a quiz.

### 4.1 Prepare MongoDB Atlas

Open your Atlas project and select a running cluster, or create one after checking pricing. Rotate any exposed password as described in section 1. In **Database Users**, create a dedicated password user with **readWrite** only on **science_with_gayani**. Restrict it to this cluster.

Under **Network Access > IP Access List**, add your current public IP for local testing. On your cluster, choose **Connect > Drivers > Node.js** and copy the full **mongodb+srv://** connection string, including the real cluster hostname.

### 4.2 Test it privately on your computer

In VS Code, create **.env.local** beside package.json. Use the new database user and password in the driver URI, replacing the placeholders. Percent-encode special characters in the credentials only. For example, @ becomes %40 and $ becomes %24.

```dotenv
MONGODB_URI=PASTE_THE_COMPLETE_ATLAS_URI_HERE
MONGODB_DB=science_with_gayani
```

Replace the first placeholder with the real URI on one line. Never use a **NEXT_PUBLIC_** prefix. Restart **npm run dev**, complete a quiz and select **Share my score**. Check **Data Explorer > science_with_gayani > quiz_totals** in Atlas.

### 4.3 Allow the deployed server to connect

Your home IP only covers your local test. For a restricted Atlas access list, use approved fixed outbound IPs for the Vercel project. Check **Settings > Networking > Static IPs** for availability and extra charges. Add every assigned outbound IP to Atlas. If unavailable, keep sharing off in production. Avoid opening access to all IPs.

### 4.4 Set two variables in Vercel and redeploy

Under **Project > Settings > Environment Variables**, select **Production**. Add **MONGODB_URI** as a **Secret** with just the full URI as its value. Add **MONGODB_DB** as Config with **science_with_gayani**. Save both. Under **Deployments**, choose the latest production build, then **Redeploy**. Repeat the quiz test on the live site.

> **What the teacher can see**
>
> Atlas stores attempts, points and perfect scores by grade, lesson and quiz length. Divide points by attempts for the average mark. Repeated attempts count. Use these totals for practice feedback only. The database stores no student names, phone numbers or individual answers.

### Atlas connection details

The Atlas database user is separate from your Atlas sign-in. A username and password alone cannot identify the cluster. Use the exact connection string Atlas generates. Replace only the credential placeholders, preserve its host, slash and options, and omit the angle brackets. Do not percent-encode the whole string. Do not paste credentials into a third-party encoder. For local use, the lines belong in `.env.local` in the project root. Run `git check-ignore .env.local` after Git initialization and confirm it prints `.env.local`.

For Vercel, enter each variable separately. The key is `MONGODB_URI` and its value starts with `mongodb+srv://`. Paste the value without surrounding quotes or the variable name. The second key is `MONGODB_DB` with value `science_with_gayani`. Set Production only unless you provision a separate test database. Rebuild whenever you add or remove the URI because the lesson pages are generated at build time. A build does not connect to the database. Runtime functions connect only when someone opts in to share a result.

The first successful submission creates the collection. If you use the production database for testing, the test submission counts. A separate test database and user keep the totals independent. To stop future sharing, remove `MONGODB_URI` and deploy again. Existing totals remain in Atlas.

The API is designed for unverified group practice counts. No sign-in is required. Students can try again and reports can be repeated or fabricated. Consider a rate limit for `POST /api/quiz` through your host before inviting a large public audience. Keep formal assessment records in a system with staff authentication and access controls.

**Useful links**  
[Open Atlas](https://cloud.mongodb.com/) · [Database users](https://www.mongodb.com/docs/atlas/security-add-mongodb-users/) · [Driver URI](https://www.mongodb.com/docs/atlas/driver-connection/) · [IP access](https://www.mongodb.com/docs/atlas/security/ip-access-list/) · [Vercel IPs](https://vercel.com/docs/networking/static-ips) · [Variables](https://vercel.com/docs/environment-variables/managing-environment-variables)

## 5. Edit lessons and publish updates

For future changes, work in the same VS Code folder. Each successful push to the production branch triggers a new Vercel deployment when Git integration is enabled.

### 5.1 Find the right file

| File or folder | What to edit |
|---|---|
| `lib/classes.ts` | Schedule, year, teacher, WhatsApp number and draft |
| `lib/units/grade7.ts` (and grades 8, 9) | Bilingual notes and quiz questions |
| `components/home.tsx` | Homepage, class details and teacher qualifications |
| `components/site.tsx` | Brand, navigation, language switch and footer |
| `app/globals.css` | Colours, type and phone layouts |
| `public/assets, public/diagrams` | Illustrations, local fonts, licences and diagrams |

Keep both **si** and **en** versions in sync. The quiz answer key starts at zero, so **correct: 0** selects A, **1** selects B and **2** selects C. Keep lesson IDs stable to preserve links.

### 5.2 Send the changes to Vercel

Preview with **npm run dev**, stop it with **Ctrl+C**, then run these commands. Review the files shown by Git before committing. Change the message to describe your edit.

```bash
npm run check
git add .
git status --short
git commit -m "Update science lessons"
git push origin main
```

Open **Vercel > Deployments**. When the latest commit is Ready, revisit the live page. For a direct student link, open a lesson on the production site and copy its full address.

### 5.3 If something goes wrong

**Cannot find package.json** — Reopen the inner project folder in VS Code. **npm.ps1 is blocked** — Choose Command Prompt from the Terminal menu on Windows or type **npm.cmd** instead of npm.

**Vercel build fails** — Check the first error in the build log, verify Node 24.x and the root directory, and run **npm ci** then **npm run check** locally. Push your fix.

**No shared totals** — Check the URI, allowed IPs, database permissions and the Production variable scope. Redeploy after changing variables. To disable sharing, remove MONGODB_URI and redeploy.

**Useful links**  
[Next.js variables](https://nextjs.org/docs/app/guides/environment-variables) · [Vercel Git integration](https://vercel.com/docs/git/vercel-for-github) · [Deployment logs](https://vercel.com/docs/deployments/logs) · [Secret variables](https://vercel.com/docs/environment-variables/sensitive-environment-variables)

## 6. Lesson paths, data and developer notes

### Classroom links

Students open a grade, search by English or Sinhala name or chapter number, then choose a topic. Each topic has a short question, three study notes and a quiz with explanations. The original nine activities are integrated into their textbook chapters. Their quizzes have four questions. All other quizzes have three.

| Grade | Topic directory | Topics | Questions | Original activities by chapter |
|---|---|---|---|---|
| 7 | /learn/7 | 19 | 60 | 1 Plant diversity, 2 Static electricity, 10 Microscope |
| 8 | /learn/8 | 15 | 48 | 2 Animal classification, 4 Matter, 13 Food preservation |
| 9 | /learn/9 | 19 | 60 | 4 Forces, 5 Pressure, 11 Density |

### Curriculum references

These are original revision notes and practice questions. The order follows the Ministry of Education's student textbook chapters. The competency codes beside the links refer to the National Institute of Education teacher guides. Use the books for the full lesson, practical work and illustrations.

| Grade | Ministry student resources | NIE science teacher guide |
|---|---|---|
| 7 | [Sinhala](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=349) · [English](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=454) | [Grade 7, from 2016](https://nie.lk/pdffiles/tg/e7tim169.pdf) |
| 8 | [Sinhala](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=351) · [English](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=532) | [Grade 8, from 2017](https://nie.lk/pdffiles/tg/eGr08TG%20Science.pdf) |
| 9 | [Sinhala](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=347) · [English](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=819) | [Grade 9, from 2018](https://nie.lk/pdffiles/tg/eGr09TG%20Science.pdf) |

Safety references include [lightning precautions](https://www.weather.gov/safety/lightning-tips) and [recognising tsunami warnings](https://www.noaa.gov/education/resource-collections/ocean-coasts/tsunamis).

Edit the three files under **lib/units** in textbook order. Keep existing IDs stable. **lib/curriculum.ts** combines each topic with its matching activity from **lib/lessons.ts**. Best scores and in-progress quizzes use a key that includes the quiz length. Old scores remain on the device under their previous keys.

The home sections use `/#lessons`, `/#schedule` and `/#teacher`. Original links such as `/#grade-8-3` are forwarded to the matching lesson on this deployment.

### How the site works

- `app/page.tsx` renders the home page. `app/learn/[grade]/[lesson]/page.tsx` generates each lesson page. `app/layout.tsx` contains the site metadata.
- `lib/classes.ts` holds the timetable in Sri Lanka time, teacher and class year. Keep `whatsapp` in international digits only and update the readable `phoneLabel` to match it. The draft is built by `registrationLink`. Update both language versions. Grade 7 currently starts Monday 4 January 2027, Grade 8 Tuesday 5 January, and Grade 9 Wednesday 6 January. All run 6–8 pm.
- `components/registration.tsx` prepares a WhatsApp message. The sender can add a first name in WhatsApp. Gayani replies there with the meeting link. The application does not keep a registration list or send messages automatically. Keep private Zoom links out of public files.
- `components/activity.tsx` and `lib/models.ts` implement the diagrams, examples and interactive force, pressure and density models. When adding new activity types, extend those components as well as `lib/lessons.ts` and add any diagrams under `public/diagrams`.
- `components/quiz.tsx` and `lib/progress.ts` handle the quiz and local progress. A browser remembers language and best results on that device if storage is available. The current attempt and activity controls use session storage. Clearing browser data can reset progress. There are no student accounts or cross-device profiles.
- `app/api/quiz/route.ts` handles same-origin JSON POSTs under `/api/quiz`. `lib/submission.ts` validates a known grade, lesson and score. `lib/mongodb.ts` manages the server-only driver and updates a counter. This optional collection is visible in Atlas Data Explorer. There is no public results viewer.
- `public/assets` includes the classroom artwork, the local DM Sans and Sinhala fonts, and the font license files. Keep the license files with the fonts.

### Example of a shared total

After two Grade 7 electricity generation submissions scoring 2 and 3 out of 3, the document looks like this.

```json
{
  "_id": "7-generation-3",
  "grade": 7,
  "lesson": "generation",
  "questions": 3,
  "attempts": 2,
  "points": 5,
  "perfect": 1
}
```

The average score is 5 / 2 = 2.5 out of 3. Replacing quiz questions while keeping the lesson ID and question count merges new attempts with earlier totals. Use a separate ID if you need independent figures, and update activity handling, links and tests accordingly.

### Commands

| Command | Purpose |
|---|---|
| `npm ci` | Install the dependencies locked in package-lock.json. |
| `npm run dev` | Start Next.js with live updates. |
| `npm run typecheck` | Check TypeScript without writing application output. |
| `npm test` | Check lesson content, artwork, quiz logic, class links, physics and aggregate writes. |
| `npm run build` | Generate the production site. |
| `npm run check` | Run the type check, tests and production build together. |
| `npm start` | Preview the existing production build locally. |

### Recovery

If a change breaks the site, use GitHub to review the recent commits. With a clean working tree, use `git revert COMMIT_ID` for the specific change, resolve any conflicts, run `npm run check` and push the revert to main. Keep the working deployment while you investigate a failed build. If secrets ever enter Git history, rotate them immediately and follow [GitHub’s sensitive-data removal guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
