# What's new in Veyra Study

Each version's section becomes its notes on GitHub, and the "What's new" text
in Settings → Software update. Write new changes under "## Unreleased":
`npm run ship` turns it into the next version's section.

Versions are year.month.release-in-that-month (26.11.1, 26.11.2, then 26.12.1),
picked automatically. They come after the older 1.0.x numbers.

## Unreleased

- **Safer shared notes and attachments:** Veyra now opens documents, pictures, sound, video and archives directly, and shows any other kind of file in its folder instead. Files you save from a shared note keep their real name and type, and links in notes only open websites and email addresses.

## 26.12.1

- **Crop photos in notes:** hover a picture in a note and choose the crop button. Drag the box or its corners, or pick a shape (Square, 4:3, 3:4, 16:9), then press Crop. Undo brings the original back.
- **Full-width notes:** a new **Full** page width lets a note's text spread across the whole page so more words fit on each line. Pick it in Settings → Notes → Page width, or straight from a note's `•••` menu.

## 26.11.5

- **Export notes to PDF and Word (.docx):** alongside Markdown, you can now export any note — or several selected notes at once — as a formatted PDF or Word (`.docx`) document from the note's `•••` menu, right-click menu, or multi-select bar. Headings, formatting, highlights, checklists, callouts, question toggles, tables, code blocks, Cornell layouts, drawings, and attached images are preserved.
- **Update checks no longer fail while a new version is going out:** a new release now only shows up once all its files are uploaded, and if you check during those few minutes, Veyra says an update is being published instead of "Couldn't check for updates."
- **Search stays at the top of the sidebar:** the Search box above the tabs no longer scrolls away with your subjects.
- **Settings keeps its title and search in view:** only the list of sections scrolls.
- **Smoother switches:** the knob on on/off switches now stretches smoothly when you press it, instead of jumping to its wider size.
- **Veyra opens even if its window went missing:** if you open Veyra and nothing appears, open it again. A second try within a few seconds now builds a fresh window, instead of leaving you stuck until a restart.
- **Send a diagnostics report:** Settings → Data & privacy → Diagnostics (or Help → Send diagnostics…) shows a technical log of app events and lets you send it to the owner when something goes wrong. It never includes your notes, tasks, messages or account details, you see exactly what's sent, and nothing leaves your computer unless you press Send.
- **Automatic reports (optional, off unless you turn them on):** Veyra can send the log by itself after a crash, a frozen or missing window, or closing unexpectedly, then asks you what happened. Reports you send yourself now need a sentence about what went wrong.
- **If Veyra can't open:** when its screen crashes, stays blank or never appears, or it keeps closing unexpectedly, Veyra now shows a message with ways out: send a report, open the log folder, or email the owner. A fixed version installs itself the next time Veyra starts.
- **Plans are on the way:** Settings → Plan & billing shows what's coming. Everything you use today stays free.
- **Privacy Policy and Terms of Service, in the app:** Veyra Study now has its own, readable from Settings → Data & privacy, the Help menu and the sign-up screen.

## 26.11.4

- **The note toolbar is back:** in 26.11.3 the formatting bar at the top of a note could show up empty. It now always follows the part of the page you're writing in.
- **Focus mode works again:** the full-page button on a note no longer leaves the window blank and see-through.
- **Assistant fits its panel:** it opens at its normal width again, and the model picker and Close button stay in view even when you make the panel narrow.
- **Menus are easier to read:** right-click and drop-down menus are now nearly solid, so the sidebar no longer shows through them.
- **File → Restart Veyra Study:** restarts the app in one click.

## 26.11.3

- **Fixed the app going blank (see-through) while writing notes:** the note toolbar could keep drawing for a moment after a note closed or switched, and that took the whole window down, leaving only the translucent background. It now waits for the note instead, and if any screen ever fails to draw, Veyra shows a Reload button instead of an empty window.
- **Cleaner spellcheck for links, citations, and modern words:** spellcheck no longer flags URLs (`https://...`, emails, domains), academic citations (`et al.`, numbered source titles), or common modern/compound words (such as `lockdown`, `telehealth`, `wellbeing`, and `mothership`).
- **Notes tab bar stays neatly inside its pill:** fixed the **Notes / Shared / Archived / Trash** bar in the Notes list so **Trash** no longer overflows past the right edge of the bar or panel.

## 26.11.2

- **Forgot your password? Reset it in the app:** on the sign-in screen, Forgot password? now asks for your username or email, emails you a 6-digit code, and lets you set a new password right there, instead of sending you to the Veyra website. It works when your account has a confirmed email.
- **Confirm your email in the app:** after creating an account with an email, enter the code we email you to confirm it (or do it later). Settings → Account now shows your email, lets you add one if you don't have one, and confirm it with a code.
- **Change your password in Settings → Account.** Your other devices are signed out when you do.
- **AI chats sync between your devices, end-to-end encrypted:** your chats with the Assistant are now on your computer and your phone alike. They're encrypted on your device with a key only your password opens, so nobody else can read them, not even the server's owner. It switches on when you sign in; see Settings → Account → AI chats sync. Each account on a shared computer now keeps its own chats.
- **Tables from the Assistant:** answers with tables show as real tables, and stay tables when you add them to a note.
- **The Assistant finishes long tasks:** when a task runs out of steps or room, the Assistant now wraps up with the best answer from what it found, instead of stopping partway. A task you close the app on stops by itself, so it doesn't use up your Veyra AI limit.
- **Hideable PDFs in notes:** PDFs attached to a note start tucked away behind a quiet inline **PDF hidden / Hide PDF** pill right in the note's metadata row (hover to see file names) so they stay out of your way until you want them. Open or hide them anytime (remembered per note) without changing the note or risking accidental deletion while hidden.
- **Easier moving and obvious deleting for note items:** PDFs, files, images, voice recordings, drawings, and other structured blocks (callouts, toggles, tables, code blocks, dividers) now include a drag handle with a crisp drop-line indicator, one-click Move up / Move down buttons, and an obvious Delete button (with an Undo toast and `Ctrl+Z` support). Drawings also separate **Clear strokes** from **Delete drawing**.
- **More room when writing with the Assistant inside a subject:** opening the Assistant inside a subject now neatly folds the notes list, top stat cards, and sidebar out of the way, and places the Assistant beside the note instead of overlapping the toolbar. Drag the edges to resize the notes list or Assistant, toggle the stat cards or notes list anytime, or use Focus mode inside a subject.
- **Desktop notifications for new messages:** switch on **Desktop notifications for messages** in Settings → Messages & privacy to get desktop alerts for incoming direct messages and group messages when Veyra Study is in the background or minimized. Clicking a notification opens that chat directly, and a **Send test** button lets you check that notifications work on your computer.
- **Dedicated Messages tab with built-in Friends (shared with Veyra IronLog):** direct messages and friends now live together in the **Messages** tab instead of being mixed into Group work. Switch cleanly between **Chats** and **Friends** right at the top of Messages — search Veyra accounts, send or accept friend requests, start a 1-on-1 chat or voice call, browse chats with unread badges and All / Unread / Requests filters, search across all chats and message text, or search inside any open conversation with `Ctrl+F`.
- **Messages & privacy settings:** new **Settings → Messages & privacy** section lets you choose **Who can text you**, **Who can send message requests**, and **Who can add you to groups** (Everyone, Friends only, or Nobody), alongside desktop message notifications.
- **Assistant sidebar behaviour setting:** choose in **Settings → Sidebar → When Assistant opens** whether opening the note Assistant collapses a full sidebar to icons automatically on narrow windows (**Auto**), **Always**, or **Never**.
- **Sticky sidebar footer & smoother navigation animations:** pinned the account and theme footer at the bottom of the sidebar so it stays visible while scrolling long subject lists; fixed tab-switch transitions when leaving Messages; reworked Settings rows and segmented bars so controls fit cleanly without clipping; and fixed sliding pill/thumb animations across Settings and navigation bars.
- **Zen-style resizable sidebar:** drag the right edge of the desktop sidebar to resize it smoothly (remembered between sessions), pull it narrow to snap cleanly into icons-only mode, drag out from icons-only mode to expand it back, or double-click the edge to reset to the default width.
- **Smarter, less-strict spellcheck with click-to-suggest:** spellcheck now recognizes names, honorifics (`Dr.`, `Prof.`, etc.), possessives, mixed-case brand/tech words, and hyphenated prefixes without flagging them. Clicking or moving your cursor onto a red-underlined word keeps the underline visible and automatically opens an inline suggestions popover with one-click fixes, **Add to dictionary**, and **Ignore**.
- **Reliable sidebar selection animations:** unified the sliding highlight pill across main navigation, subjects, and nested/folded subject folders so switching between any sidebar items glides smoothly without being cut short by layout resizes or covered by hover highlights.
- **Opening old notes keeps their original edited date:** fixed a bug where simply opening or clicking into an older note (especially one ending in a heading, list, table, callout, drawing, or attachment) triggered an automatic background save and jumped it to **Today**.

## 26.11.1

- **Past chats in the Assistant:** a new clock button in a note's Assistant lists every chat you've had, from any note, newest first. Click one to pick it up again: a chat from another note opens that note with the chat showing, and a chat whose note was deleted carries on in the note you're in. Delete chats you don't need with the bin icon.
- **New chat keeps your old chat:** starting a new chat no longer throws the last one away. It's saved under Past chats (the 60 most recent are kept on this device).
- **Veyra AI tab:** a new tab in the sidebar (under More on the phone) for AI chats of their own, not tied to a note. It's on its way: Update Coming Soon! Stay Tuned! Ctrl+8 opens it.
- **New version numbers:** versions are now named by year and month, so this one is 26.11.1 (2026, November, first release). Updates carry on as usual.

## 1.0.8

- **A monthly cap on voice calls:** calls that go through the call relay are counted, and when this month reaches 999 GB, calls in progress end and new ones are refused until the 1st. The owner sees the month's use under Owner → Overview.
- **Voice calls connect more reliably:** network addresses your device finds late (common on computers with extra network adapters, like a webcam app's or a VPN's) are now sent as they turn up instead of being left out. If two people still can't reach each other after 25 s, their picture says "Can't connect" instead of "Connecting…" for ever.
- **Choosing a microphone in a call:** the one you pick is the one used. If it can't start (switched off, unplugged, or in use by another app), Voice settings says so and keeps your old one, instead of quietly using a different microphone. The level bar also ignores faint hiss, so a silent microphone shows as silent.

## 1.0.7

- **Voice calls now connect:** in 1.0.6 the app wasn't allowed to fetch call messages, so a voice room got stuck on "Reconnecting…" and nobody could hear each other. Fixed.
- **Voice settings stay open** when you pick a microphone or speaker.
- **Menus are easier to read:** right-click menus, dropdowns and pop-ups are more solid, with a stronger blur behind them.

## 1.0.6

- **Voice calls in groups:** every group now has a voice room, like a voice channel. Open a group → Voice → Join voice to talk with whoever's there (up to 8 people). You can mute, deafen, change someone's volume (click their picture), and pick your microphone and speaker. Rings light up around whoever is talking. The call stays on while you use the rest of the app, with a call bar at the bottom of the sidebar (or above the tabs on a phone). Ctrl+Shift+M mutes and Ctrl+Shift+D deafens. Your voice goes straight to the others, not through Veyra. Voice is off overnight while the group server sleeps.

## 1.0.5

- **Attach files to the Assistant:** in a note's Assistant, attach pictures, PDFs and text files with Attach, or paste or drop them in (up to 5 in a chat). Pictures are made smaller first, so they cost about as much as a page of text. Files stay with the chat until you remove them.
- **The Assistant and your Google Drive (computer app):** Settings → Connections → Google Drive → "Let the Assistant use my Drive". The Assistant can then search and read your Drive (Docs, Slides, Sheets, PDFs and pictures) and make Google Docs for you, asking first. Switch it off for a chat with the Google Drive button next to Web search.
- **Right-click in the sidebar:** right-click a subject to open it, start studying it, add a task or note, edit, move to a folder, archive or delete it. Right-click a folder to fold it, add a subject or folder inside, rename, move or delete it, or the Subjects heading for a new subject or folder.
- **Shared notes:** when you can edit a shared note, the formatting toolbar is there too, staying at the top as you scroll.

## 1.0.4

- **Announcements:** messages from the owner of Veyra Study show as a card in the app until you dismiss them. For the owner: Settings → Owner → Announcements sends one to everyone, to people you pick, or to everyone with Veyra AI, for as long as you choose, and shows how many have seen it.
- **You stay signed in:** Veyra no longer signs you out after an update or when its server has a hiccup. A "not signed in" answer is only believed after it's repeated over 10 minutes, and even then you stay in your account with all your notes and tasks; a banner asks you to sign in again so syncing, Group work and Veyra AI carry on. Only Sign out in Settings signs you out.

## 1.0.3

- **Assistant in notes (Veyra AI):** in a note, AI → Assistant opens a chat beside the note that works through bigger requests like a research partner. It shows its plan as a checklist, sends up to four helpers to research parts at the same time, searches the web and lists its sources, and reads your notes and tasks. Before it adds to a note, makes a note or adds a task, it asks you (Allow, Allow all in this chat, or Deny); turn on Turbo (the ⚡ button) to let it go ahead without asking. Everything it changes can be undone. Chats are kept on this device, one per note. The Web search and Subagents buttons above the message box switch those off when you don't want them (they also cost more). Uses your Veyra AI limits.
- **Veyra AI:** Claude, included with your Veyra account, by invitation. Settings → AI → Veyra AI (on the computer, the phone and the website). The AI tools in notes (Summarize, Flashcards, Quiz, Explain, Simplify) and Tasks → Plan from syllabus now work on the phone and the website too, with Veyra AI. Your limits are shown as bars (5 hours, a week, a month) with when each resets. When Veyra AI is quiet, limits are raised for a while (Boost). Close to a limit, answers come from the fastest model so the rest lasts longer.
- **For the owner:** Settings → Owner → AI shows the month's spending against its total, each person's use, and the models and their prices. Approve people, set each person's 5-hour, weekly and monthly limits, and choose which Claude models are on.
- **Phone:** an AI answer on a note now fills the screen instead of squeezing the note, and back closes it.
- **Phone gestures (Android app and website):** pull a page down from the top to reload. Back (the swipe from the edge, or the back button) now steps back through Veyra: it closes an open sheet or menu, then the open note or settings section, then goes back to your start screen, and only then leaves the app.
- **When you reload:** Settings → General → When you reload: stay on the page you were on (the new default), or go to the start screen.
- **"Open on" works again:** Veyra now opens on the screen chosen in Settings → General → Open on (it was always opening Today).
- **Android app and website app:** the bars at the top and bottom of the screen match Veyra's light or dark look instead of staying white.
- **Phone settings:** a setting's description no longer gets squeezed into a narrow column next to a wide control; the control goes underneath instead.
- **Install the website as an app:** on the website, Settings → Software update → Install puts Veyra Study in its own window with its own icon, like any app (or use the browser's Install / Add to Home Screen; on iPhone, Share → Add to Home Screen). It opens even without a connection.
- **Notes changed elsewhere while open:** when an AI app (through Veyra's AI connector) or another device changes the note you have open, the open note no longer saves its older copy over that change a moment later. The note reloads with the new version, and anything you were typing at that moment is kept in Version history.

## 1.0.2

- **A tidier Notes page:** one clear New button (New folder and Select are under ⋯); subject, tag and sort filters sit behind the button next to search, and what's filtering shows as pills you can remove; Notes · Shared · Archived · Trash tabs on their own row. Folders open in place, with their notes indented under them, so you never lose the rest of your list (a folder's menu can make one inside it). With nothing open, Notes shows your recent notes to pick up where you left off.
- **Share links work like Google Docs:** the link page is the document. If you're signed in on the website it opens ready to edit (with your name on your cursor); "Sign in to edit" signs you in right there and brings you back to the same document. Signed-in visitors also find it in Notes → Shared afterwards.
- **See where others are typing:** in a shared note, everyone's cursor shows with their name and colour, like Google Docs.
- **Notes → Shared:** a tab beside Notes, Archived and Trash with everything shared with you (notes sent to you and links you've opened) and what you've shared; shared notes open right there, editable for Editors. Your shared notes are marked in the list.
- **Share links:** "Open in Veyra Study" (and "Sign in to edit") asks you to sign in if needed, then opens the note and keeps it in Shared. Links opened without an account are remembered in that browser. (Needs group server 1.8.0.)
- **Edit shared notes together, like Google Docs:** in Share…, each person is a Viewer or an Editor, and the link is off, view-only or editable (you choose whether link editors must sign in). Editors type in the note at the same time and see each other's changes within a second or two; nothing anyone types is lost, even offline (it goes when you're back). Viewers see changes as they happen. New pictures and files in a shared note are shared too. Shared with you opens notes you can edit right there. (Needs group server 1.7.0; everyone editing needs this version.)
- **Shared notes include their pictures, files and cover:** they're uploaded once each (up to 15 MB a file, 300 MB in all) and show for the people you share with and on the link page. Save a copy keeps them on your device too. (Needs group server 1.6.0.)
- **Note menu (•••):** the things you do most (share, version history, pin, duplicate, export, archive, trash) come first, with layout, font and cover below; the menu fits the window and scrolls, so nothing is cut off.
- **Share a note without a group** (signed in): a note's ••• menu → Share… makes a link anyone can read on the website, or sends it to someone's @username. They get a read-only copy that stays up to date as you edit; you can stop sharing any time. Notes people send you are under the inbox button in Notes, where you can read them, save a copy, or remove them. Pictures and attachments stay on your device. (Needs group server 1.5.0.)
- **Note covers:** softer, nicer gradients, five new ones (sunset, lagoon, blossom, meadow, aurora), and your own picture as a cover (the picture button at the end of the covers). Like attachments, a picture stays on the device you added it on.
- **Right-click a task** (on a computer): mark it done, start a focus block on it, set it due today, tomorrow or in a week, change its priority, duplicate or delete it.
- **Move all to today:** after a busy week, one button puts every overdue task on today (Undo puts them back).
- **Small fixes:** tasks added from a calendar day use your default priority; archived subjects' tasks stay out of the calendar and the phone's overdue count; Cornell notes' cues and summary take "/" commands too.
- **Website:** images, recordings and files attached on the website now show and open (it keeps them in your browser). The site has its own icon, and Software update says the website is always the newest version.
- **Repeating tasks and the focus timer:** "Mark done" at the end of a focus block now makes the task's next one, like ticking it anywhere else.
- **Undo messages:** a message stays while you point at it, and Ctrl+Z takes back the last thing it offers to undo.
- **Recording player:** recordings in notes have Veyra's own player (play, a time bar you can drag, and 1×–2× speed) and a ••• menu with Download and Delete recording (Ctrl+Z brings a deleted one back).
- **Subject pages:** a subject's Notes tab fills the window instead of making the whole page scroll.

## 1.0.1

- **Microphones:** pick which microphone recordings use (the mic button in the recording bar, or Settings → Notes), even mid-recording. If nothing is coming in for 10 seconds the bar says so, and a recording that's completely silent says that instead of transcribing nothing.
- **Note history:** a note's ••• menu → Version history shows earlier versions (kept automatically while you edit, at most every 10 minutes). Preview one, copy its text, or restore it; restoring keeps what was there as a version too. History syncs between your devices (Settings → Sync note history can keep it on each device instead).
- **Security:** links can no longer open web pages inside Veyra's windows (they open in your browser), the windows run in Chromium's sandbox, and the Android app is a release build that USB debugging can't read.
- **Android updates:** phones now find new versions reliably (they ask GitHub's list of releases).
- **Server night hours:** for now the Veyra server sleeps from about 12 am to 8 am. A one-time note explains it, and Group work and the sync setting show a reminder from 11:30 pm and while it's asleep.
- **Folders for notes:** group notes into folders, and folders inside folders; open one to see its folders and notes, and new notes start there. Move notes and folders by dragging them onto a folder (or onto the back link to go up a level), from the right-click menu, or several notes at once. Searching still looks through everything.
- **Folders for subjects:** group subjects in the sidebar, with folders inside folders; click a folder to fold it away.
- **Calendar day card:** tap a day to open it as a card: its events and tasks in time order (tick tasks off right there), a box to add a task on that day, and a swipe (or ← →) to the next or previous day.
- **Faster calendar:** it opens with your events straight away, and the months either side are ready before you go there. Calendar links are read once per download instead of on every look (a month now takes a fraction of a millisecond instead of about a tenth of a second), and several links load at the same time. Changes from Google and your links still come in by themselves.
- **Drag and drop in the sidebar:** drag a subject onto a folder to put it in, onto another subject to place it there, or onto the Subjects heading to take it out; drag folders into folders; drag notes from the list onto a subject to give them that subject. Everything can be undone.
- **Spelling suggestions:** misspelled words in notes get a wavy red line; right-click one for fixes ("consilting" → "consulting") or to add it to your dictionary. British and American English, offline.
- **Right-click menus in text:** Cut, Copy, Paste, Undo and Select all wherever you type.
- **Updates come by themselves:** Veyra looks for an update every 10 minutes and when you come back to it, downloads it quietly, and shows "Restart to update" in the title bar.
- **Window buttons:** Windows' own (the default, with Snap layouts) or Mac-style dots, in Settings → Appearance.
- **Focus timer:** breaks and the next focus block now start by themselves (you can turn this off).
- **Full screen** keeps the glass look without flickering.

## 1.0.0

**Veyra Study 1.0.** Your tasks, notes, timetable and study time in one calm app, on Windows and Android, synced through your Veyra account.

- **Today:** what's due, what's next, your focus time and streak, on a page you can arrange yourself.
- **Tasks:** subjects, due dates, priorities and reminders; steps inside tasks; repeating tasks; swipe to tick off or delete on your phone.
- **Notes:** a rich editor with headings, checklists, tables, drawings, files and voice notes (transcribed on your computer); Cornell, lined and grid pages; tags, pins, archive and a 30-day trash; search through every word.
- **Calendar:** your month at a glance, with your tasks and your Google Calendar side by side.
- **Focus timer:** focus and break blocks that carry on through restarts, with your study time saved to Stats.
- **Group work:** shared tasks, chat, notes and deadlines with your classmates.
- **Ctrl+K:** jump anywhere, find anything, or start something new.
- **Made to feel right:** Veyra's own title bar, menus and pickers, acrylic glass, spring animations, light and dark, and lots to customise in Settings.
- **Your data:** stays on your devices and syncs through your account; export it any time.
- **Still being built:** you may run into bugs. Tell the owner (@carrotsz19) at igreenrobotz@gmail.com, or open a bug report on GitHub (Help → Report a bug).

## 0.2.13

- **A calmer calendar.** The month fills the window instead of scrolling, so the month name and the ‹ Today › controls are always in view. Events read as clean lines (a dot in their calendar's colour, the title, the time on the right), all-day events and birthdays as soft tinted bars, tasks with a small box in their subject's colour, and as many fit in each day as the window allows before "+ more".
- The window is called Veyra Study in the taskbar and Alt+Tab.

## 0.2.12

- **The title bar's menus are real acrylic now.** They open in a little window of their own that Windows blurs behind, like its own menus, so what's underneath is softly blurred rather than just showing through. (The browser engine Veyra runs on can't blur inside a see-through window, which is why 0.2.11's menus only looked faded.)

## 0.2.11

- **Menus are acrylic.** The title bar menus, drop-downs, date and time pickers, and right-click and toolbar menus are now see-through and blurred, like Windows 11 menus, in light and dark.

## 0.2.10

- **Fixed: moving between screens could light up two items in the sidebar and make the window look washed out** for a moment.
- **A title bar of Veyra's own on Windows:** the Veyra mark and name, then File, Edit, View and Help menus (new task or note, import and export, undo and copy, every screen with Ctrl+1 to Ctrl+7, light or dark, bigger or smaller text, full screen, what's new, updates), with Windows' own minimise, maximise and close at the right. The name no longer appears twice.
- **No more flashing.** Screens switch at once instead of fading in from blank, lists keep what they showed last time instead of starting empty, and switching between groups is instant (every group loads in the background).
- **Animations never get in your way.** Nothing freezes while it moves, and clicking somewhere else mid-way simply goes there.
- **The sidebar's highlight slides** to the screen or subject you pick, on a spring, and changes course if you pick something else before it arrives. The phone's tab bar does the same.
- On phones, a note, a settings page or a group slides in from the right and back out, and stays usable while it moves.

## 0.2.9

- **Fixed: updates on Windows could fail and leave Veyra unable to open.** Versions 0.2.6 to 0.2.8 accidentally included some Android files buried so deep that Windows couldn't move them during an update ("Failed to uninstall old application files" or "Veyra Study cannot be closed"), and since Veyra installs waiting updates as it starts, it could get stuck there. The files are gone, the installer now clears them out of older versions and closes any copy of Veyra still running in the tray, and if an update ever fails to install, Veyra opens as it was and says so in Settings → Software update instead of trying again every time.
- **Fixed on Android: deleting didn't work.** Deleting a task, note or subject on the phone was quietly undone. It sticks now.
- **Swipe tasks on your phone:** right to tick one off, left to delete it (with Undo). The row follows your finger, resists past the end, and a quick flick is enough.
- **Date and time pickers that match Veyra:** a month calendar with Today, Tomorrow and Next week, and a time list you can also type into ("7:45 pm"). For due dates, reminders, group deadlines and reminder times in Settings.
- **Smoother movement:** screens crossfade into each other; on the phone, notes, settings pages and groups slide in from the right and back out; dialogs, sheets and the search box sink away when closed instead of vanishing.

## 0.2.8

- **Drop-downs that match Veyra.** Every drop-down (text style, subject, repeat, sort, settings) is now Veyra's own instead of the system one, which showed a white list with faint text in dark mode. On the computer it springs open under the button with a tick by your choice; arrow keys, typing a letter, Enter and Esc all work. On phones it's a sheet from the bottom that you can swipe away.
- **Motion that feels physical.** Animations now follow real spring curves: dialogs rise in, menus spring out from where they open, the chosen segment in switches like Open / Done / All slides across, toggles stretch as you press them, and ticking a task off pops the check in.
- **Press feedback everywhere.** Buttons, chips, menu rows and list rows give a little as you press them.

## 0.2.7

- **Search everything with Ctrl+K.** One box finds notes (every word in them), tasks and their steps, subjects, screens and settings, and runs actions: new task or note, start or pause the focus timer, change the theme. If what you type isn't there, it offers to make it a task or a note. On the computer there's also a Search button at the top of the sidebar; on phones it's at the top of More.
- **Steps inside tasks.** Break a task into smaller steps in its editor (Enter adds the next one, Alt+↑/↓ reorders). The list shows how many are done, like 2/4, and you can tick steps right there without opening the task. When the last step is done, Veyra offers to tick off the whole task.
- **Repeating tasks.** Every day, every weekday, every week, every 2 weeks, every month, every year, or your own rule (for example every 2 weeks on Monday and Thursday). Ticking one off makes the next one, with its reminder moved along and its steps unticked. Unticking it takes the new one back.
- **A trash for notes.** Deleting a note moves it to Notes → Trash, where it waits 30 days before it's gone, so you can restore it. You can also delete it for good or empty the trash.
- **Notes search looks through whole notes,** not just the title and first lines, and shows where your words appear.
- AI apps (MCP) can add steps and repeats to tasks, and ticking off a repeating task there carries the series on too.
- Older copies of Veyra on your other devices show notes in the trash as normal notes, and don't make the next repeating task when you tick one off there, until they update.

## 0.2.6

- **Updates arrive even if Veyra stays in the tray.** Closing the window keeps Veyra running, so it used to stay on an old version. Now it checks every few hours and whenever you open it, downloads new versions quietly, offers **Restart**, and installs the update when you close the window, coming back in the tray.
- **Settings → Phone** (Android): choose the screens in the navigation bar and their order; names under icons always, for the current screen only, or never; a floating or docked bar; what the round button makes, or turn it off; hide the bar while typing; the running timer above the bar; large One UI titles; pure black dark mode; vibration on taps; keep the screen on while focusing; and the note formatting bar at the top or bottom.

## 0.2.5

- **Group work on phones** is a list of your groups; tap one and it opens as its own page. The page stays still: only the tasks, messages or notes scroll, and the message box stays put above the navigation.
- **Calendar on phones** fills the screen: the month never scrolls.
- **The navigation bar stays put.** The round button is on every screen now, so the bar no longer changes width as you move around, and it steps aside while you type.
- **Slim scroll bars on the computer.** A thin bar shows while you scroll and grows thicker when you point at it, so it's easy to grab.
- **Android:** updates now come from inside the app (Settings → Software update), and the app has the Veyra icon.

## 0.2.4

- **Notes, reworked.** On Windows, the list and the page sit side by side on one clean surface, with notes grouped by date (Pinned, Today, Yesterday, Previous 7 days…), subject and tag filters, and previews that no longer repeat the title. The toolbar fits on one row, with blocks, files and voice notes under Insert.
- **Notes on Android** open as their own full-screen page: the navigation steps aside while you write, and the formatting bar sits at the bottom, within reach of your thumb.
- **Group work and sync recover by themselves** when the group server gets a new address. Before, an app could hold on to an address that no longer worked and keep saying "answered 405".
- Clearer messages when the group server is offline for a moment.

## 0.2.3

- **The focus timer survives a restart.** A running or paused block carries on if Veyra is closed, or if Android stops it in the background, and its study time is still saved.
- **Android: alerts on time.** Focus timer and reminder notifications now arrive at the minute they're due (Android 12 and later could delay them).
- **Android: Settings search** no longer leads to sections that only exist in the computer app.

## 0.2.2

- **Software update in Settings.** See your version, check for updates, download with progress and restart to update, all from Settings → Software update. You can also turn off the check at start-up. After an update, Veyra tells you what's new.
- **AI apps get full control.** Claude, Gemini and other AI apps connected to Veyra can now create, rename and delete subjects; edit, move and delete notes and tasks; log study time; read your calendar; and add to group work. Writes still need "Let AI apps make changes" turned on.
- **Android: export and import.** Export everything, export notes as Markdown, and import a backup, through the phone's share sheet and file picker.
- **Android: focus timer alerts** arrive when a block ends, even when Veyra is in the background.
- **Android: notes save when you switch apps,** so nothing typed just before is lost.
- **Android: no dead ends.** Buttons for things that only work on the computer (AI study tools, Google Docs and Drive, calendar connections, syllabus planning) are no longer shown on the phone.

## 0.2.1

- Fixed: the installed app closed itself instead of opening when there was no update.

## 0.2.0

- **Windows installer.** Veyra Study installs like any other app and checks for updates each time it starts, with a start-up window that shows the check, the download and the install.
- **Transcription with Subtitle Maker.** If Subtitle Maker is installed, voice recordings are transcribed with it (with punctuation and your own fixes), so nothing extra has to be downloaded.
