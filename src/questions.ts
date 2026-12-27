/** One thing a good answer mentions. `words` are the beginnings of words that show it was said; `why` is what it earns you. */
export type Point = { name: string; words: string[]; why: string }
export type Question = { id: string; ask: string; minutes: number; points: Point[]; good: string }
export type Topic = { name: string; line: string; questions: Question[] }

export const topics: Topic[] = [
  {
    name: 'Screens', line: 'Slow networks, long lists and people in a hurry',
    questions: [
      {
        id: 'slow-api', ask: 'The server is sometimes slow. How do you keep the app feeling fast?', minutes: 2,
        points: [
          { name: 'Show something at once', words: ['skeleton', 'placeholder', 'straight away', 'right away', 'immediately'], why: 'An empty screen feels broken. A sketch of the page feels like loading.' },
          { name: 'Keep what you already have', words: ['cache', 'caching', 'cached', 'stale'], why: 'Most visits show the same data as last time. Use it while the new one is on its way.' },
          { name: 'Assume it will work', words: ['optimistic', 'assume it work', 'undo'], why: 'A like or a tick can change now and be corrected later.' },
          { name: 'Try again, with patience', words: ['retry', 'retries', 'try again', 'backoff', 'timeout', 'time out'], why: 'Without a limit, one slow server becomes a frozen app.' },
          { name: 'Say what went wrong', words: ['error', 'failed', 'offline', 'message'], why: 'People forgive a failure that is explained and can be repeated.' },
        ],
        good: 'First I show something straight away: a skeleton of the page, or the cached data from last time while fresh data loads. Small actions, like a tick or a like, are optimistic, so they change now and undo if the server says no. Every request has a timeout and a few retries with growing pauses. If it still fails, I show a clear error with a button to try again, and I keep what the person typed.',
      },
      {
        id: 'long-list', ask: 'A list with ten thousand rows stutters. What do you do?', minutes: 2,
        points: [
          { name: 'Measure first', words: ['measure', 'profile', 'profiling', 'performance tab', 'dev tools', 'devtools'], why: 'Guessing often fixes the wrong thing.' },
          { name: 'Draw only what is visible', words: ['virtual', 'window', 'only what is on screen', 'visible', 'recycl'], why: 'Twenty rows cost the same, however long the list is.' },
          { name: 'Load it in pages', words: ['page', 'paginat', 'cursor', 'chunk', 'batch'], why: 'Nobody reads ten thousand rows, so do not send them.' },
          { name: 'Do not redraw unchanged rows', words: ['memo', 're-render', 'rerender', 'redraw', 'stable key', 'keys'], why: 'One changed row should not cost you the other nineteen.' },
          { name: 'Offer search', words: ['search', 'filter', 'sort'], why: 'The best answer to a long list is often not a list.' },
        ],
        good: 'I measure before I change anything, with the browser profiler, to see if the time goes into scripts, layout or images. The big win is usually to draw only the visible rows, which is called virtualization. I load the data in pages, using a cursor. Then I make sure rows have stable keys and do not re-render when nothing changed. And I ask whether people need the list at all, because a good search or filter often beats it.',
      },
      {
        id: 'access', ask: 'How do you build a screen that everyone can use?', minutes: 2,
        points: [
          { name: 'Real buttons and headings', words: ['semantic', 'button', 'heading', 'label', 'native element'], why: 'The platform already knows how to read and press them.' },
          { name: 'Works without a mouse', words: ['keyboard', 'focus', 'tab key'], why: 'Some people cannot use a mouse. Others just do not want to.' },
          { name: 'Enough contrast', words: ['contrast', 'color', 'colour'], why: 'Sunlight on a phone makes everybody half blind.' },
          { name: 'Survives large text', words: ['large text', 'larger text', 'font size', 'text size', 'zoom', 'bigger text'], why: 'Many people set their letters larger, and layouts break there first.' },
          { name: 'Tried with a screen reader', words: ['screen reader', 'voiceover', 'talkback', 'nvda'], why: 'You only hear what is missing when you listen to it.' },
        ],
        good: 'I start with semantic elements: real buttons, headings, and a label for every field, because then most of it works for free. I go through the screen with only the keyboard and check that the focus is visible and never trapped. I check the contrast, and never use colour as the only sign. I set the text size to large and zoom in to see what breaks. At the end I try the main task once with a screen reader.',
      },
      {
        id: 'state', ask: 'Where do you keep the state of an app, and how do you decide?', minutes: 2,
        points: [
          { name: 'As close as possible', words: ['local', 'close to', 'closest', 'in the component'], why: 'State that lives far away is state everybody can break.' },
          { name: 'Server data is different', words: ['server', 'react query', 'swr', 'cache', 'fetch'], why: 'It is a copy that gets old, so it needs a cache and not a store.' },
          { name: 'Put it in the address', words: ['url', 'address', 'link', 'query string'], why: 'Then a filter can be shared, and the back button works.' },
          { name: 'Calculate, do not store', words: ['derive', 'derived', 'calculate', 'compute'], why: 'Two copies of one fact will disagree one day.' },
          { name: 'Share only when needed', words: ['context', 'global', 'redux', 'zustand', 'store', 'lift'], why: 'A global store is a cost. It should pay for itself.' },
        ],
        good: 'I keep state local, in the component that uses it, and lift it up only when two places need it. Data from the server is a copy, so it goes into a cache such as React Query and not into my own store. Filters, tabs and the open item belong in the URL, so a link brings you to the same place. Whatever I can calculate, I do not store. A global store comes last, for the few things that really are everywhere, like the signed-in user.',
      },
    ],
  },
  {
    name: 'Systems', line: 'Many people, many servers, one truth',
    questions: [
      {
        id: 'notify', ask: 'Design a system that sends notifications to millions of people.', minutes: 4,
        points: [
          { name: 'Ask about the numbers', words: ['how many', 'requirement', 'per second', 'scale', 'clarify'], why: 'A thousand a day and a million a minute are two different designs.' },
          { name: 'Put a queue in between', words: ['queue', 'kafka', 'rabbit', 'sqs', 'broker'], why: 'The app stays quick, and a peak becomes a longer line and not a crash.' },
          { name: 'Workers for each channel', words: ['worker', 'consumer', 'channel', 'push', 'sms'], why: 'A slow SMS provider should not hold up the emails.' },
          { name: 'Never send twice', words: ['twice', 'duplicate', 'idempot', 'once'], why: 'Retries are normal. Two identical messages are not.' },
          { name: 'Respect people', words: ['preference', 'unsubscribe', 'opt', 'rate limit', 'quiet hours'], why: 'The fastest way to lose the channel is to use it too much.' },
        ],
        good: 'I first ask how many messages per second, and how late one may be. The app writes an event to a queue and carries on. Workers read the queue, one group per channel, so push, SMS and email can be slow or down on their own. Every message has an ID and is recorded before sending, so a retry never sends a duplicate. Before sending I check the preferences and quiet hours of that person. Failed ones go to a separate queue, and I watch how long the line gets.',
      },
      {
        id: 'twice', ask: 'Someone presses Pay twice. How do you make sure they pay once?', minutes: 2,
        points: [
          { name: 'The screen is not enough', words: ['disable', 'button', 'client', 'not enough', 'frontend'], why: 'A second tab or a lost connection walks right around a disabled button.' },
          { name: 'One key per payment', words: ['idempot', 'unique key', 'same key', 'request id'], why: 'The second request carries the same key, so the server knows it.' },
          { name: 'Let the database refuse', words: ['unique', 'constraint', 'transaction', 'atomic', 'lock'], why: 'Checking first and saving later leaves a gap. The database has none.' },
          { name: 'Give the same answer again', words: ['same answer', 'same response', 'same result', 'stored', 'original'], why: 'The person asking twice should see success, not an error.' },
          { name: 'Compare with the bank later', words: ['reconcil', 'compare', 'webhook', 'audit', 'log'], why: 'Money needs a second look, by someone other than your own code.' },
        ],
        good: 'I disable the button, but that is only polite and not enough, because the network can repeat a request too. So the client creates an idempotency key for each payment and sends it every time. The server saves the key with a unique constraint in the same transaction as the payment, so the second one is refused by the database itself. The server then returns the stored response of the first, so the person sees one success. And every day I reconcile our records with the payment provider.',
      },
      {
        id: 'slow-query', ask: 'A page that took one second now takes ten. How do you find out why?', minutes: 3,
        points: [
          { name: 'What changed?', words: ['what changed', 'recent', 'deploy', 'release', 'since when'], why: 'Most sudden problems came with something somebody did.' },
          { name: 'Find the slow part', words: ['trace', 'tracing', 'log', 'metric', 'network tab', 'measure'], why: 'The browser, the server and the database look the same from outside.' },
          { name: 'Read the query plan', words: ['explain', 'query plan', 'execution plan', 'full scan', 'index'], why: 'A missing index is quick for a thousand rows and awful for a million.' },
          { name: 'Count the queries', words: ['n+1', 'n plus one', 'number of queries', 'too many queries', 'loop'], why: 'A hundred fast questions are one slow page.' },
          { name: 'Keep it from coming back', words: ['alert', 'monitor', 'test', 'budget', 'dashboard'], why: 'Next time you want to know before your users do.' },
        ],
        good: 'I ask what changed and since when: a deploy, more data, more people. Then I measure where the ten seconds go, with a trace or the logs, so I know if it is the browser, the server or the database. If it is a query, I run explain and look for a full scan or a missing index. I also count the queries, because a loop with an N+1 problem hides well. After the fix I add an alert on the response time, so it cannot creep back quietly.',
      },
      {
        id: 'offline', ask: 'How would you make an app that also works without internet?', minutes: 3,
        points: [
          { name: 'Read from the phone', words: ['local database', 'sqlite', 'indexeddb', 'on the device', 'on the phone', 'local storage', 'locally'], why: 'If the screen always reads locally, offline is not a special case.' },
          { name: 'Keep a line of changes', words: ['queue', 'outbox', 'pending', 'sync later'], why: 'What people did must survive a restart and go out later.' },
          { name: 'Decide who wins', words: ['conflict', 'last write', 'merge', 'version'], why: 'Two people will change the same thing. Choose the rule before they do.' },
          { name: 'Show what is waiting', words: ['indicator', 'not synced', 'waiting', 'status', 'show that'], why: 'People need to know if their work has arrived.' },
          { name: 'Some things must wait', words: ['payment', 'cannot be done offline', 'must be online', 'balance', 'some action'], why: 'Never promise a payment that nobody has checked.' },
        ],
        good: 'The screens always read from a local database on the device, so being offline is not a special case. Changes go into an outbox queue and are sent when the connection is back, in order, with an ID so nothing is applied twice. For conflicts I choose a rule for each kind of data: last write wins for a note, a real merge for a shared list. A small status shows what is still waiting. And some actions, such as a payment, must be online, and the app says so.',
      },
    ],
  },
  {
    name: 'You', line: 'The questions without a right answer',
    questions: [
      {
        id: 'about', ask: 'Tell me about yourself.', minutes: 2,
        points: [
          { name: 'What you do now', words: ['i am a', "i'm a", 'currently', 'right now', 'i work'], why: 'Start where they can place you.' },
          { name: 'One thing you made', words: ['i built', 'i made', 'i designed', 'i led', 'i wrote', 'project'], why: 'One real thing is remembered. Five adjectives are not.' },
          { name: 'What came of it', words: ['result', 'now use', 'uses it', 'use it', 'saved', 'faster', 'percent', '%', 'every day'], why: 'It shows that you look at what happens after the code.' },
          { name: 'How you got here', words: ['before that', 'started', 'studied', 'learned', 'moved'], why: 'One sentence of history. Not the whole of it.' },
          { name: 'Why this job', words: ['this role', 'your team', 'your company', 'here', 'looking for', 'next'], why: 'End where the conversation should go next.' },
        ],
        good: 'I am a full stack developer, and I like the part where software meets people who are busy. Most recently I built an approval portal for a warehouse. The team now uses it every day, and a request that took a day of phone calls is done from an email. I started with small websites for shops, and learned the backend because I wanted to finish things myself. I am looking for a team that ships often and talks to its users, which is why this role caught my eye.',
      },
      {
        id: 'conflict', ask: 'Tell me about a time you disagreed with someone at work.', minutes: 3,
        points: [
          { name: 'What it was about', words: ['we were', 'the project', 'we had to', 'at the time', 'situation'], why: 'Two sentences are enough to see the room.' },
          { name: 'Their side, fairly', words: ['they wanted', 'their view', 'their point', 'they were worried', 'understood', 'listened'], why: 'It shows that you listened before you argued.' },
          { name: 'What you did', words: ['i suggested', 'i asked', 'i proposed', 'i showed', 'i built'], why: 'Say I here, not we. They are hiring you.' },
          { name: 'How it ended', words: ['in the end', 'we decided', 'agreed', 'result', 'outcome'], why: 'A story without an end sounds like a grudge.' },
          { name: 'What you learned', words: ['learned', 'learnt', 'since then', 'next time', 'now i'], why: 'This is the sentence they write down.' },
        ],
        good: 'We were two weeks from a launch, and a colleague wanted to rewrite the search. I thought it was too late. I listened first and understood their point: the old search missed one result in ten. So I suggested that we test both for a day with real questions. In the end we agreed to fix the worst case now and do the rewrite after the launch. I learned to ask for a small test early, because it ends an argument faster than a long meeting.',
      },
      {
        id: 'failure', ask: 'Tell me about something that went wrong because of you.', minutes: 3,
        points: [
          { name: 'Say it plainly', words: ['i deleted', 'i broke', 'i forgot', 'my mistake', 'i missed', 'i made a mistake', 'i was wrong'], why: 'A real mistake builds trust. A disguised strength does not.' },
          { name: 'Who it touched', words: ['customer', 'user', 'team', 'for an hour', 'people'], why: 'It shows that you see past your own screen.' },
          { name: 'What you did at once', words: ['told', 'rolled back', 'restored', 'fixed', 'immediately', 'right away'], why: 'Bad news early is a skill.' },
          { name: 'What you changed', words: ['since then', 'added a', 'check', 'test', 'process', 'now we'], why: 'A rule in the code lasts longer than a promise.' },
          { name: 'No blame', words: ['my responsibility', 'my job', 'i should have', 'own', 'on me'], why: 'They want to know how you will talk about them one day.' },
        ],
        good: 'I made a mistake with a data clean-up. I forgot that one report still used an old column, and I removed it on a Friday. For two hours the sales team saw empty numbers. I told them right away, restored the column from the backup, and stayed until the report was correct. Nobody else had missed anything; I should have searched for every use first. Since then we have a check that fails if something still reads a column we want to remove.',
      },
      {
        id: 'questions', ask: 'Do you have any questions for us?', minutes: 1,
        points: [
          { name: 'The work itself', words: ['first month', 'first week', 'first three months', 'typical day', 'work on'], why: 'It lets them picture you already there.' },
          { name: 'How they decide', words: ['decide', 'decision', 'priorit', 'roadmap'], why: 'You learn who really chooses what gets built.' },
          { name: 'How they work together', words: ['review', 'pair', 'team', 'meeting', 'release'], why: 'You will spend more time in this than in the code.' },
          { name: 'What is hard', words: ['hardest', 'difficult', 'challenge', 'struggle', 'problem'], why: 'An honest answer tells you more than the website.' },
          { name: 'What comes next', words: ['next step', 'hear from', 'when will', 'after this'], why: 'You go home without guessing.' },
        ],
        good: 'Yes, a few. What would I work on in the first month? How do you decide what gets built, and who has the last word? What does a normal release look like for the team, from review to live? What is the hardest problem you have right now? And what is the next step after this talk, so I know when I will hear from you?',
      },
    ],
  },
]
export const questions = topics.flatMap((t) => t.questions)
