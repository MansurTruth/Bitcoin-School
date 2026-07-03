// All course content lives here. Each week = one Saving Satoshi chapter,
// rewritten so a 10-year-old can follow it, with a hands-on task and a quiz.
const WEEKS = [
  {
    id: 1,
    emoji: "📬",
    title: "Week 1: What's Inside a Bitcoin Transaction?",
    lesson: [
      "Imagine a bitcoin transaction is like an envelope you send in the mail. It has two important parts: the 'inputs' (the money you're putting IN the envelope) and the 'outputs' (who you're sending that money TO).",
      "Every input has to come from money you already had — you can't put money in an envelope you don't own! And every output says exactly how much money goes to which address, kind of like writing a name and amount on a gift envelope.",
      "Here's a fun secret: Bitcoin has a special output called OP_RETURN. It doesn't send money anywhere — it's just a tiny note glued to the envelope where people can write a hidden message! People have hidden jokes, art, and even tiny pictures inside real Bitcoin transactions using OP_RETURN.",
      "So next time you hear 'transaction', just picture: money going IN (inputs), money coming OUT (outputs), and sometimes a secret sticky-note (OP_RETURN) attached for fun.",
    ],
    task: {
      description:
        "Go to a block explorer website like mempool.space, click on any recent transaction, and find its list of inputs and outputs. Write down: how much money went in, how much went out, and try to spot if there's an OP_RETURN output (it'll usually say 'OP_RETURN' right in the script).",
      hint: "If you can't find an OP_RETURN one quickly, that's normal — most transactions don't have one. Just understanding inputs vs outputs is the real goal this week.",
    },
    codeChallenge: {
      functionName: "findOpReturnMessages",
      intro:
        "Write findOpReturnMessages(outputs) that takes an array of output objects and returns just the hidden messages from any OP_RETURN outputs (ignore normal payment outputs).",
      starterCode:
        "function findOpReturnMessages(outputs) {\n" +
        "  // outputs looks like: [{ type: 'P2PKH', address: 'abc', value: 5000 }, { type: 'OP_RETURN', data: 'gm' }]\n" +
        "  // return an array of just the .data strings from OP_RETURN outputs, in order\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "one payment output, no OP_RETURN",
          args: [[{ type: "P2PKH", address: "abc", value: 100 }]],
          expected: [],
        },
        {
          label: "one payment + one OP_RETURN",
          args: [
            [
              { type: "P2PKH", address: "abc", value: 100 },
              { type: "OP_RETURN", data: "hi mom" },
            ],
          ],
          expected: ["hi mom"],
        },
        {
          label: "two OP_RETURN outputs",
          args: [
            [
              { type: "OP_RETURN", data: "gm" },
              { type: "OP_RETURN", data: "gn" },
            ],
          ],
          expected: ["gm", "gn"],
        },
      ],
    },
    quiz: [
      {
        question: "In a bitcoin transaction, what is an 'input'?",
        choices: [
          "Money being sent OUT to someone new",
          "Money you already had that you're now spending",
          "A secret hidden message",
          "The name of the miner",
        ],
        correctIndex: 1,
        explain:
          "Right! An input is money you already owned that you're now using in this transaction — like cash you pull out of your pocket to spend.",
      },
      {
        question: "What does an 'output' do?",
        choices: [
          "Deletes bitcoin forever",
          "Says how much money goes to which address",
          "Hides your identity",
          "Mines a new block",
        ],
        correctIndex: 1,
        explain:
          "Exactly — an output is like the name and amount written on a gift envelope: who gets the money and how much.",
      },
      {
        question: "What is OP_RETURN mainly used for?",
        choices: [
          "Sending bitcoin faster",
          "Attaching a hidden message that isn't money",
          "Returning money to the sender",
          "Mining bitcoin",
        ],
        correctIndex: 1,
        explain:
          "OP_RETURN is bitcoin's 'sticky note' spot — people attach short messages there instead of sending money.",
      },
      {
        question: "Can you spend money you never had as an input?",
        choices: ["Yes, anytime", "No, you can only spend money you already own", "Only on weekends", "Only miners can"],
        correctIndex: 1,
        explain:
          "Correct! Just like a real envelope, you can't put money in it that you don't have. Inputs must come from coins you already own.",
      },
      {
        question: "A transaction can have...",
        choices: [
          "Only one input and one output, always",
          "Multiple inputs and multiple outputs",
          "No inputs ever",
          "Only outputs, never inputs",
        ],
        correctIndex: 1,
        explain:
          "Yes! Transactions can bundle several inputs and several outputs together, just like packing multiple gifts in one box.",
      },
    ],
  },
  {
    id: 2,
    emoji: "🔍",
    title: "Week 2: Hashing — Bitcoin's Magic Fingerprint Machine",
    lesson: [
      "A 'hash' is like a fingerprint machine. You put ANYTHING in — a word, a picture, a whole book — and it spits out a fingerprint made of letters and numbers, always the exact same length.",
      "Two important rules about this fingerprint machine: 1) It's a ONE-WAY street. You can't look at a fingerprint and figure out what was put in, ever. 2) It's deterministic — put in the exact same thing twice, you get the EXACT same fingerprint both times.",
      "Bitcoin's fingerprint machine is called SHA-256. Miners use it to play a guessing game: they try typing in different random numbers (called a 'nonce') until the fingerprint that comes out happens to start with a bunch of zeros. That's really hard to do on purpose — like rolling dice and trying to get all 1s — so finding one proves you did a LOT of work. That's why it's called 'Proof of Work'!",
      "Whoever finds a fingerprint with enough zeros first gets to add the next block to the blockchain, and they get rewarded with new bitcoin.",
    ],
    task: {
      description:
        "Open any free online SHA-256 generator (search 'sha256 online'). Type in different short words or numbers and watch the fingerprint change completely each time, even for tiny changes. Then try several different inputs and see if you can get a fingerprint that starts with the number 0.",
      hint: "Try typing numbers 1, 2, 3, 4... in a row. One of them will probably give you a hash starting with '0' pretty quickly!",
    },
    codeChallenge: {
      functionName: "findNonce",
      async: true,
      helperCode:
        "async function sha256Hex(str) {\n" +
        "  const data = new TextEncoder().encode(str);\n" +
        "  const digest = await crypto.subtle.digest('SHA-256', data);\n" +
        "  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');\n" +
        "}",
      intro:
        "This mirrors what a miner actually does. Write findNonce(prefix) which tries appending 0, 1, 2, 3... to prefix, real-SHA-256-hashes each attempt (using the provided sha256Hex helper), and returns the first nonce whose hash starts with '0'.",
      starterCode:
        "async function findNonce(prefix) {\n" +
        "  // Try nonce = 0, 1, 2, ... hashing (prefix + nonce) with sha256Hex(...) until the hash starts with '0'\n" +
        "  // Return the winning nonce (a number)\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "hash of (prefix + returned nonce) starts with '0'",
          args: ["satoshi"],
          check: async (result) => {
            const hash = await sha256Hex("satoshi" + result);
            return hash.startsWith("0");
          },
        },
        {
          label: "hash of (prefix + returned nonce) starts with '0' (different prefix)",
          args: ["holocat"],
          check: async (result) => {
            const hash = await sha256Hex("holocat" + result);
            return hash.startsWith("0");
          },
        },
      ],
    },
    quiz: [
      {
        question: "What does a hash function do?",
        choices: [
          "Turns any input into a unique fixed-length fingerprint",
          "Deletes your data",
          "Sends bitcoin to a friend",
          "Makes a backup copy of your file",
        ],
        correctIndex: 0,
        explain: "Yes — no matter what you put in, you get a fingerprint of the same length out.",
      },
      {
        question: "Can you reverse a hash to find the original data?",
        choices: ["Yes, easily", "No, it's a one-way street", "Only if you're a miner", "Only on Sundays"],
        correctIndex: 1,
        explain: "Correct! Hashing only goes one direction — you can never 'unhash' something.",
      },
      {
        question: "If you hash the exact same word twice, you get...",
        choices: ["Two different fingerprints", "The exact same fingerprint both times", "An error", "A shorter fingerprint"],
        correctIndex: 1,
        explain: "Right, hashing is deterministic — same input always gives the same output.",
      },
      {
        question: "What hash function does bitcoin mining use?",
        choices: ["MD5", "SHA-256", "ROT13", "Base64"],
        correctIndex: 1,
        explain: "Bitcoin uses SHA-256 as its fingerprint machine.",
      },
      {
        question: "Why is finding a hash with lots of zeros at the start considered 'hard'?",
        choices: [
          "Because it requires trying tons of random guesses by luck",
          "Because zeros are illegal in bitcoin",
          "Because it deletes your wallet",
          "It's actually not hard at all",
        ],
        correctIndex: 0,
        explain: "Exactly — there's no shortcut, miners just have to keep guessing randomly until luck gives them a match. That's Proof of Work.",
      },
    ],
  },
  {
    id: 3,
    emoji: "⛏️",
    title: "Week 3: Mining Pools — Teaming Up to Win",
    lesson: [
      "Mining bitcoin alone is like trying to win the lottery by yourself — possible, but really unlikely. So lots of miners team up into a 'mining pool' to combine their guessing power and share any reward they win.",
      "To make sure no two miners in the pool accidentally try the EXACT same guesses (wasting effort), the pool splits something called the 'extra nonce' into two pieces: extranonce1 (which the pool gives uniquely to each miner) and extranonce2 (which the miner changes themselves while guessing). It's like giving every kid in a classroom a different starting page in a 'find the hidden picture' book, so nobody searches the same page twice.",
      "The pool also tracks three numbers about you: your hash rate % (how much guessing power you're contributing), your block found % (how often your guesses actually win — which is rare and based on luck), and your partial solution % (how often you find 'pretty good but not quite enough zeros' answers, which proves to the pool you're really working, even if you haven't won the jackpot yet).",
    ],
    task: {
      description:
        "Pretend you're running a 3-person mining pool with friends or family. Give each 'miner' a different starting number (their extranonce1) and have them count upward from there guessing for a number whose digits add up to a target you pick (like 'sum of digits = 15'). Whoever finds one first 'wins the block' — talk about how splitting the starting numbers stopped you from all checking the same numbers.",
      hint: "The big idea: dividing up the search space means teammates don't waste time repeating each other's work.",
    },
    codeChallenge: {
      functionName: "assignExtranonce1",
      intro:
        "Write assignExtranonce1(minerCount, spaceSize) which splits a search space of size spaceSize evenly into minerCount non-overlapping chunks, and returns an array of each miner's starting offset (their extranonce1), so no two miners search the same numbers.",
      starterCode:
        "function assignExtranonce1(minerCount, spaceSize) {\n" +
        "  // Return an array of length minerCount, where each entry is a unique starting offset,\n" +
        "  // evenly spaced across spaceSize, e.g. assignExtranonce1(4, 100) -> [0, 25, 50, 75]\n" +
        "\n" +
        "}",
      tests: [
        { label: "4 miners over 100", args: [4, 100], expected: [0, 25, 50, 75] },
        { label: "2 miners over 10", args: [2, 10], expected: [0, 5] },
        { label: "5 miners over 100", args: [5, 100], expected: [0, 20, 40, 60, 80] },
      ],
    },
    quiz: [
      {
        question: "Why do miners join mining pools?",
        choices: [
          "To combine guessing power and share rewards more reliably",
          "Because solo mining is against the rules",
          "To avoid using electricity",
          "To delete old blocks",
        ],
        correctIndex: 0,
        explain: "Right — pooling together means smaller, steadier rewards instead of rare huge ones (or nothing).",
      },
      {
        question: "What is the purpose of splitting the extra nonce into extranonce1 and extranonce2?",
        choices: [
          "To make mining illegal",
          "So miners in the same pool don't repeat each other's exact guesses",
          "To slow down the network on purpose",
          "To hide your bitcoin address",
        ],
        correctIndex: 1,
        explain: "Exactly — it's like giving each miner their own starting lane so no effort is wasted on duplicate work.",
      },
      {
        question: "What does 'block found percentage' measure?",
        choices: [
          "How often a miner actually wins/finds a full block (rare, based on luck)",
          "How many friends a miner has",
          "How fast a miner's internet is",
          "How much bitcoin a miner owns",
        ],
        correctIndex: 0,
        explain: "Correct — winning a full block is rare and lucky, even for big miners.",
      },
      {
        question: "What is a 'partial solution'?",
        choices: [
          "A complete winning answer",
          "An answer that's close but doesn't have quite enough zeros yet — still proves real work was done",
          "A broken computer",
          "A type of bitcoin wallet",
        ],
        correctIndex: 1,
        explain: "Yes — partial solutions let the pool measure effort fairly, even between full wins.",
      },
      {
        question: "Can the mining pool directly measure a miner's true hash rate?",
        choices: [
          "Yes perfectly, always",
          "Not exactly — it only sees forwarded solutions, so it estimates based on those",
          "No, pools never track this",
          "Only if the miner tells them out loud",
        ],
        correctIndex: 1,
        explain: "Right — the pool can only infer hash rate from the solutions a miner sends in, not see it directly.",
      },
    ],
  },
  {
    id: 4,
    emoji: "🔑",
    title: "Week 4: Secret Codes — Keys & Elliptic Curve Cryptography",
    lesson: [
      "To own bitcoin, you need a key pair: a private key (your secret code — NEVER share it!) and a public key (safe to share, like your mailbox address).",
      "Here's the cool magic trick: there's a special math curve called secp256k1, with one fixed starting point on it called the Generator Point (G). If you take your private key (just a giant secret number) and do a special kind of repeated math (like 'adding' a point to itself over and over, which acts like multiplication) with G, you get your public key out the other end.",
      "The formula looks like: Public Key = Private Key × G. It's super easy to go from private key to public key this way. But — and this is the important part — it's basically IMPOSSIBLE to go backwards and figure out someone's private key just by looking at their public key. That's what keeps your money safe!",
      "Think of it like a magic blender: you put a secret fruit in (private key), blend it with the same special recipe (G) every time, and out comes a smoothie (public key) that everyone can see — but no one can 'un-blend' the smoothie back into the original fruit.",
    ],
    task: {
      description:
        "Draw your own simple 'lock and key' diagram: one box labeled PRIVATE KEY (with a padlock — never share!) and an arrow pointing to a box labeled PUBLIC KEY (with a 'safe to share' sticker). Underneath, write in your own words why you can go one direction (private → public) easily but not the other way around.",
      hint: "It's totally fine if your math isn't exact — the goal is to lock in the ONE-WAY idea: private key makes public key, but public key can't make private key.",
    },
    codeChallenge: {
      functionName: "privateKeyToPublicKey",
      helperCode:
        "// A tiny TOY stand-in for real elliptic curve math (real secp256k1 uses giant 256-bit\n" +
        "// numbers and real curve-point addition - way too big for a quick exercise!).\n" +
        "// Here, G and MODULUS are small numbers so you can focus on the REPEATED-ADDITION idea:\n" +
        "// publicKey = privateKey 'times' G, built by adding G to itself, privateKey times.\n" +
        "const G = 5;\n" +
        "const MODULUS = 17;",
      intro:
        "Real bitcoin uses secp256k1, with giant numbers, which is too much for a quick exercise — so here's a tiny toy version using small numbers (G = 5, MODULUS = 17) to practice the REPEATED ADDITION idea behind publicKey = privateKey * G. Write privateKeyToPublicKey(privateKey) using a loop that adds G to a running total, privateKey times, then takes the result mod MODULUS.",
      starterCode:
        "function privateKeyToPublicKey(privateKey) {\n" +
        "  // Add G to a running total, privateKey times, then return (total % MODULUS)\n" +
        "\n" +
        "}",
      tests: [
        { label: "privateKey = 1", args: [1], expected: 5 },
        { label: "privateKey = 3", args: [3], expected: 15 },
        { label: "privateKey = 7", args: [7], expected: 1 },
      ],
    },
    quiz: [
      {
        question: "Which key should you NEVER share with anyone?",
        choices: ["Public key", "Private key", "Both, share freely", "Neither matters"],
        correctIndex: 1,
        explain: "Your private key is your secret — anyone with it can spend your bitcoin!",
      },
      {
        question: "What is the Generator Point (G) used for?",
        choices: [
          "It's the starting point used with your private key to compute your public key",
          "It generates new bitcoin out of thin air",
          "It's a type of wallet app",
          "It deletes old private keys",
        ],
        correctIndex: 0,
        explain: "Right — Public Key = Private Key × G, always using this same fixed starting point.",
      },
      {
        question: "Is it possible to figure out someone's private key just from their public key?",
        choices: [
          "Yes, easily with a calculator",
          "No, practically impossible — that's what keeps bitcoin safe",
          "Only banks can do it",
          "Yes, but only on weekends",
        ],
        correctIndex: 1,
        explain: "Exactly — it's a one-way trip. That's the whole point of elliptic curve cryptography's security.",
      },
      {
        question: "What is the relationship between private key, public key, and G?",
        choices: ["Public Key = Private Key × G", "Private Key = Public Key × G", "G = Public Key + Private Key", "They are unrelated"],
        correctIndex: 0,
        explain: "Correct! Multiply your private key by the generator point G and you get your public key.",
      },
      {
        question: "What curve does bitcoin use for this key math?",
        choices: ["secp256k1", "circleX9", "bitcoinCurveA", "ed25519onlyBTC"],
        correctIndex: 0,
        explain: "Bitcoin's elliptic curve is called secp256k1.",
      },
    ],
  },
  {
    id: 5,
    emoji: "✍️",
    title: "Week 5: Signing Your Name — ECDSA Signatures",
    lesson: [
      "When you want to spend your bitcoin, you need to PROVE it's really you — without ever showing your secret private key out loud. The way you do that is by 'signing' the transaction.",
      "A signature is like a magic seal: you use your private key to create a unique seal stamped onto your transaction message. Anyone can then check that seal using your PUBLIC key (which is safe to share) to confirm 'yep, only the real owner could have made this seal.' This trick is called ECDSA — Elliptic Curve Digital Signature Algorithm.",
      "Here's a tricky puzzle bitcoin had to solve: you can't sign a message that includes its own signature (that's like trying to seal an envelope that already needs the seal inside it before you can make the seal!). So bitcoin temporarily swaps in something called the scriptPubKey (basically, the 'lock' from the coins you're spending) in place of the missing signature, signs THAT instead, and then puts the real signature in afterward.",
      "If even one tiny letter of the transaction changes after it's signed, the seal breaks completely and everyone can tell it was tampered with.",
    ],
    task: {
      description:
        "Act this out with a friend or family member: write a short 'message' on paper. Pretend you have a 'private key stamp' only you have. Stamp the message. Now hand your 'public key' (just tell them the rule for checking the stamp) to your friend and have them verify the stamp matches without ever touching your private stamp.",
      hint: "The big idea: signing proves ownership without ever revealing the secret itself.",
    },
    codeChallenge: {
      functionName: "verifySignature",
      intro:
        "Using the simplified notation from this course (SIG(name) / PUBKEY(name)), write verifySignature(signature, publicKey) that returns true only if the signature was made by the matching key — i.e. signature equals 'SIG(' + the name inside publicKey + ')'.",
      starterCode:
        "function verifySignature(signature, publicKey) {\n" +
        "  // signature looks like 'SIG(ALICE)', publicKey looks like 'PUBKEY(ALICE)'\n" +
        "  // return true only if the name inside both matches\n" +
        "\n" +
        "}",
      tests: [
        { label: "matching names", args: ["SIG(ALICE)", "PUBKEY(ALICE)"], expected: true },
        { label: "mismatched names", args: ["SIG(BOB)", "PUBKEY(ALICE)"], expected: false },
        { label: "matching names, different person", args: ["SIG(HOLOCAT)", "PUBKEY(HOLOCAT)"], expected: true },
      ],
    },
    quiz: [
      {
        question: "What does signing a transaction prove?",
        choices: [
          "That you have a lot of bitcoin",
          "That the real owner of the private key approved this exact transaction",
          "That the transaction is free",
          "That a miner approved it",
        ],
        correctIndex: 1,
        explain: "Yes — a valid signature proves only the private key owner could have made it.",
      },
      {
        question: "Do you ever reveal your private key when signing?",
        choices: ["Yes, always", "No, never — the signature proves ownership without showing the key", "Only to miners", "Only once"],
        correctIndex: 1,
        explain: "Correct! That's the whole magic trick — proof without reveal.",
      },
      {
        question: "What does ECDSA stand for (in spirit)?",
        choices: [
          "A way to digitally sign things using elliptic curve math",
          "A way to mine bitcoin faster",
          "A type of wallet hardware",
          "A blockchain explorer website",
        ],
        correctIndex: 0,
        explain: "Right — Elliptic Curve Digital Signature Algorithm, bitcoin's signing method.",
      },
      {
        question: "Why can't a transaction's signature cover itself?",
        choices: [
          "It's not allowed to be that long",
          "Because the signature doesn't exist yet when you're creating it — so it's swapped with the scriptPubKey first",
          "Miners forbid it",
          "It actually can, no problem",
        ],
        correctIndex: 1,
        explain: "Exactly — you can't sign something that includes itself, so the scriptPubKey stands in temporarily.",
      },
      {
        question: "If someone changes even one letter of a signed transaction, what happens?",
        choices: [
          "Nothing, signatures ignore small changes",
          "The signature becomes invalid / breaks",
          "The transaction becomes free",
          "It automatically fixes itself",
        ],
        correctIndex: 1,
        explain: "Correct — any change at all breaks the seal and the signature check fails.",
      },
    ],
  },
  {
    id: 6,
    emoji: "📦",
    title: "Week 6: SegWit — A Better Envelope",
    lesson: [
      "SegWit stands for 'Segregated Witness' — fancy words for 'separating the proof stuff into its own little pouch.' Before SegWit, your signature (the 'witness' that proves you own the coins) was crammed right into the main transaction body. SegWit moved it to its own separate section.",
      "Why does this matter? Two big reasons: it makes transactions a bit smaller/cheaper, and it fixes an old annoying bug where people could sneakily change tiny unimportant parts of a transaction's signature data to make it LOOK different (changing its fingerprint/hash) without actually changing what it does — confusing some wallets. Moving the witness data out of the main body fixed that.",
      "Since the witness moved, the way we build the 'message to sign' also had to be upgraded — this new recipe is called BIP143. It carefully reuses some ingredients across all the inputs in a transaction (to save work) but still makes sure each input gets its own unique, correct signature.",
    ],
    task: {
      description:
        "Draw two envelopes side by side. Label the first 'Old style' with the signature squeezed inside the main letter. Label the second 'SegWit style' with the signature in a separate little attached pouch outside the main letter. Write one sentence under each explaining the difference.",
      hint: "The core idea: SegWit didn't change WHAT a transaction does, just WHERE the proof (signature) data is stored.",
    },
    codeChallenge: {
      functionName: "buildSigningPreimage",
      intro:
        "BIP143's digest algorithm builds the message to sign by concatenating fields in one EXACT order. Write buildSigningPreimage(fields) which joins fields.nVersion, fields.hashPrevouts, fields.hashSequence, fields.outpoint, fields.scriptCode, fields.amount, fields.nSequence, fields.hashOutputs, fields.nLocktime, fields.sigHashType together (in that order) into one string, with no separators.",
      starterCode:
        "function buildSigningPreimage(fields) {\n" +
        "  // Concatenate, in this exact order:\n" +
        "  // nVersion, hashPrevouts, hashSequence, outpoint, scriptCode, amount, nSequence, hashOutputs, nLocktime, sigHashType\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "fields concatenated in BIP143 order",
          args: [
            {
              nVersion: "v1",
              hashPrevouts: "hp",
              hashSequence: "hs",
              outpoint: "op",
              scriptCode: "sc",
              amount: "amt",
              nSequence: "ns",
              hashOutputs: "ho",
              nLocktime: "lt",
              sigHashType: "sh",
            },
          ],
          expected: "v1hphsopscamtnsholtsh",
        },
      ],
    },
    quiz: [
      {
        question: "What does SegWit stand for?",
        choices: ["Segregated Witness", "Segment Wifi", "Secure Wire Transfer", "Segregated Wallet"],
        correctIndex: 0,
        explain: "Right — Segregated Witness, meaning the signature data is kept separate.",
      },
      {
        question: "What is the 'witness' data in a SegWit transaction?",
        choices: [
          "The proof (like the signature) that unlocks the coins",
          "The amount of bitcoin being sent",
          "The miner's name",
          "The date the transaction was created",
        ],
        correctIndex: 0,
        explain: "Correct — the witness holds the unlocking proof, like signatures.",
      },
      {
        question: "What problem did SegWit help fix?",
        choices: [
          "People changing tiny parts of signature data to alter a transaction's hash without changing what it does",
          "Bitcoin running out of supply",
          "Slow internet speeds",
          "Lost private keys",
        ],
        correctIndex: 0,
        explain: "Yes — that old issue is sometimes called transaction malleability, and SegWit addressed it.",
      },
      {
        question: "What is BIP143?",
        choices: [
          "The updated recipe for building the message that gets signed, used after SegWit",
          "A type of bitcoin wallet",
          "A mining pool",
          "A hardware device",
        ],
        correctIndex: 0,
        explain: "Right — BIP143 describes the new transaction digest (signing message) algorithm for SegWit.",
      },
      {
        question: "Does each input in a transaction need its own correct signature?",
        choices: ["No, one signature covers everything", "Yes, each input needs its own valid signature", "Only the first input needs one", "Only if it's SegWit"],
        correctIndex: 1,
        explain: "Correct — every input must be individually proven/signed.",
      },
    ],
  },
  {
    id: 7,
    emoji: "🖥️",
    title: "Week 7: Talking to a Full Node",
    lesson: [
      "A 'full node' is a computer running the complete bitcoin program, keeping a full copy of the rulebook and (usually) a lot of blockchain history. You can 'talk' to a full node using something called JSON-RPC — basically a simple way of asking it questions and getting answers back, like 'what's the current mining difficulty?' or 'show me this specific block.'",
      "Blocks are made of transactions, and the very FIRST transaction in every block is special — it's called the 'coinbase transaction.' It has no inputs at all (it doesn't spend anyone's coins) because its whole job is to CREATE brand new bitcoin and hand miners their reward.",
      "How much new bitcoin gets created? That's decided by the 'block subsidy' — starting at 50 BTC per block back in 2009, and getting cut exactly in HALF every 210,000 blocks. This is called 'the halving.' It happens on a totally predictable schedule, and eventually (after 63 halvings) the reward shrinks all the way down to zero new bitcoin per block — meaning miners will only earn from transaction fees after that.",
      "So: Coinbase output value = Block Subsidy (new bitcoin) + Total Transaction Fees collected from everyone else's transactions in that block.",
    ],
    task: {
      description:
        "Using a block explorer website, look up any recent block. Find its first transaction (the coinbase transaction) and see how much new bitcoin was created plus the fees collected. Write down the total. Then calculate: roughly how many halvings have happened since 2009 if it's been cut in half about every 4 years?",
      hint: "As of now, the block reward has already gone through several halvings from the original 50 BTC — see if you can find today's actual subsidy amount online.",
    },
    codeChallenge: {
      functionName: "getSubsidy",
      intro:
        "Write getSubsidy(height) which returns the block subsidy (in satoshis) for a given block height. It starts at 5,000,000,000 sats (50 BTC) and is cut exactly in half every 210,000 blocks.",
      starterCode:
        "function getSubsidy(height) {\n" +
        "  // Start with 50 BTC = 5,000,000,000 satoshis\n" +
        "  let subsidy = 5000000000;\n" +
        "  // Halve it once for every 210,000 blocks of height\n" +
        "\n" +
        "  return subsidy;\n" +
        "}",
      tests: [
        { label: "height 0", args: [0], expected: 5000000000 },
        { label: "height 209,999 (just before first halving)", args: [209999], expected: 5000000000 },
        { label: "height 210,000 (first halving)", args: [210000], expected: 2500000000 },
        { label: "height 420,000 (second halving)", args: [420000], expected: 1250000000 },
      ],
    },
    quiz: [
      {
        question: "What is a 'full node'?",
        choices: [
          "A computer running the complete bitcoin software with a copy of the rules/history",
          "A type of bitcoin wallet app only",
          "A mining pool",
          "A hardware wallet",
        ],
        correctIndex: 0,
        explain: "Right — a full node keeps the rulebook and helps verify everything independently.",
      },
      {
        question: "What makes the coinbase transaction special?",
        choices: [
          "It has no inputs, because it creates brand new bitcoin instead of spending old coins",
          "It's always the last transaction in a block",
          "It requires a signature from every user",
          "It never includes any bitcoin",
        ],
        correctIndex: 0,
        explain: "Exactly — no inputs needed, since it's minting new coins, not spending existing ones.",
      },
      {
        question: "What happens to the block subsidy every 210,000 blocks?",
        choices: ["It doubles", "It gets cut in half (the halving)", "It resets to zero immediately", "It stays exactly the same forever"],
        correctIndex: 1,
        explain: "Correct — this is bitcoin's famous 'halving' event.",
      },
      {
        question: "What was the original block subsidy back in 2009?",
        choices: ["50 BTC", "21 BTC", "100 BTC", "1 BTC"],
        correctIndex: 0,
        explain: "Yes — the very first blocks rewarded miners 50 BTC each.",
      },
      {
        question: "Coinbase output value equals...",
        choices: [
          "Block subsidy minus fees",
          "Block subsidy plus total transaction fees in that block",
          "Always exactly 50 BTC forever",
          "The miner's electricity bill",
        ],
        correctIndex: 1,
        explain: "Right — miners collect both the newly created subsidy AND all the fees from that block's transactions.",
      },
    ],
  },
  {
    id: 8,
    emoji: "🥞",
    title: "Week 8: Bitcoin's Lock-Picking Language — Script & Opcodes",
    lesson: [
      "Bitcoin Script is the tiny programming language that decides whether you're ALLOWED to spend a coin. It works using a 'stack' — picture a stack of pancakes. You can only ever add a pancake to the TOP (this is called OP_PUSH) or take one off the TOP (OP_POP). You can't grab one from the middle!",
      "A script is a list of commands called 'opcodes' that get run one after another, moving pancakes around on the stack. At the very end, there must be EXACTLY ONE pancake left, and it must NOT be zero/false — otherwise the spend fails completely.",
      "Some important opcodes: OP_HASH256 takes the top pancake, runs it through the fingerprint machine twice, and puts the fingerprint back on the stack. OP_CHECKSIG checks if a public key (on the stack) matches a signature (also on the stack) — if they match, it leaves a 'true' pancake; if not, 'false.'",
    ],
    task: {
      description:
        "Get 5-6 small objects (coins, toy blocks, anything) to represent a stack. Practice OP_PUSH (adding one to the top) and OP_POP (removing the top one) by hand. Then act out a simple script: PUSH '1', PUSH '2', then pretend to 'ADD' them (replace both with one object representing '3'), then check if it equals your target number.",
      hint: "The whole point of Bitcoin Script is: a coin can only be spent if, after running its lock script step by step, exactly one true/non-zero item is left on the stack at the end.",
    },
    codeChallenge: {
      functionName: "runScript",
      intro:
        "Write a tiny script interpreter: runScript(initialStack, ops) runs each opcode in ops against the stack (initialStack is the starting array, top of stack = end of array) and returns the final stack. Support OP_DUP (duplicate the top item), OP_ADD (pop two numbers, push their sum), and OP_EQUAL (pop two items, push true if equal else false).",
      starterCode:
        "function runScript(initialStack, ops) {\n" +
        "  const stack = [...initialStack];\n" +
        "  for (const op of ops) {\n" +
        "    // Handle OP_DUP, OP_ADD, OP_EQUAL by pushing/popping from `stack`\n" +
        "\n" +
        "  }\n" +
        "  return stack;\n" +
        "}",
      tests: [
        { label: "OP_ADD: 1 + 2", args: [[1, 2], ["OP_ADD"]], expected: [3] },
        { label: "OP_EQUAL: 3 == 3", args: [[3, 3], ["OP_EQUAL"]], expected: [true] },
        { label: "OP_EQUAL: 4 == 5", args: [[4, 5], ["OP_EQUAL"]], expected: [false] },
        { label: "OP_DUP then OP_EQUAL", args: [[7], ["OP_DUP", "OP_EQUAL"]], expected: [true] },
      ],
    },
    quiz: [
      {
        question: "In Bitcoin Script's stack, where can you add or remove items?",
        choices: ["Only the middle", "Only the bottom", "Only the top", "Anywhere you want"],
        correctIndex: 2,
        explain: "Right — like a stack of pancakes, you can only push/pop from the top.",
      },
      {
        question: "What must be true at the END of a script for a spend to be valid?",
        choices: [
          "There must be exactly one non-zero item left on the stack",
          "The stack must be completely empty",
          "There must be at least 10 items left",
          "Nothing matters, scripts always succeed",
        ],
        correctIndex: 0,
        explain: "Correct — exactly one true/non-zero value must remain, or the spend fails.",
      },
      {
        question: "What does OP_CHECKSIG do?",
        choices: [
          "Checks if a signature matches a public key",
          "Deletes the stack",
          "Creates new bitcoin",
          "Mines a block",
        ],
        correctIndex: 0,
        explain: "Yes — it verifies a signature against a public key, pushing true or false.",
      },
      {
        question: "A 2-of-3 multisig means...",
        choices: [
          "Any 2 signatures out of 3 possible keys are needed to spend",
          "You need all 3 signatures, no exceptions",
          "Only 1 signature out of 3 is ever needed",
          "It requires 2 wallets and 3 miners",
        ],
        correctIndex: 0,
        explain: "Right — like needing 2 of 3 house keys to get in, any 2 signers out of the 3 possible can unlock it.",
      },
      {
        question: "What does OP_CHECKLOCKTIMEVERIFY do?",
        choices: [
          "Freezes coins so they can't be spent until a certain future block height",
          "Speeds up mining",
          "Deletes old transactions",
          "Doubles your bitcoin",
        ],
        correctIndex: 0,
        explain: "Correct — it's like a piggy bank that can't be opened until a certain date/block arrives.",
      },
    ],
  },
  {
    id: 9,
    emoji: "🗝️",
    title: "Week 9: Team Locks, Time Locks & a Peek at Taproot",
    lesson: [
      "Last week you learned the basics of Bitcoin Script. Now let's unlock the fancy stuff! OP_CHECKMULTISIG lets you require, say, '2 signatures out of 3 possible people' (called 2-of-3 multisig) before coins can move — like needing two out of three house keys to open a door at the same time.",
      "Fun fact: there's a famous, harmless bug in OP_CHECKMULTISIG where it pops one extra useless item off the stack for no real reason. Satoshi Nakamoto himself admitted this was a mistake — but since it's baked into the rules everyone follows, every multisig spend FOREVER must include one extra throwaway item, just to keep things working. Even mistakes can become permanent rules in bitcoin!",
      "OP_CHECKLOCKTIMEVERIFY freezes coins until a certain future block height is reached — like a piggy bank you can't open until a certain date. And OP_IF / OP_ELSE / OP_ENDIF let scripts branch, like 'IF you know the secret password, do this, ELSE do that instead' — just like an if/else statement in any computer program.",
      "Finally, a quick peek ahead: Taproot is a newer bitcoin upgrade that makes complex scripts (like multisig and timelocks) look IDENTICAL to a simple, ordinary payment from the outside. Imagine if a locked treasure chest with five different keyholes looked, from the outside, exactly like a plain wooden box — nobody snooping can even tell it's special unless you choose to reveal it. That makes bitcoin both more private and more efficient.",
    ],
    task: {
      description:
        "With two friends or family members, design your own '2-of-3 multisig' rule for something fun — like 'opening a secret clubhouse requires any 2 of the 3 members to agree.' Write down your rule, then act out one scenario where it works (2 agree) and one where it fails (only 1 agrees).",
      hint: "This is exactly how bitcoin multisig wallets work in real life — often used by companies or families so no single person can move funds alone.",
    },
    codeChallenge: {
      functionName: "checkMultisig",
      intro:
        "Implement the OP_CHECKMULTISIG algorithm from this week's lesson: checkMultisig(stack) pops a dummy element, then m signatures, then n public keys, then matches signatures to public keys in order (each public key checked against the current topmost remaining signature; a match consumes both, a miss only consumes the public key). Return true if every signature found a match.",
      starterCode:
        "function checkMultisig(stack) {\n" +
        "  // stack is ordered bottom-to-top, e.g.:\n" +
        "  // [0, 'SIG(ALICE)', 'SIG(BOB)', 2, 'PUBKEY(ALICE)', 'PUBKEY(BOB)', 'PUBKEY(CAROL)', 3]\n" +
        "  // meaning: dummy=0, m=2 sigs (ALICE, BOB), n=3 pubkeys (ALICE, BOB, CAROL)\n" +
        "  const s = [...stack];\n" +
        "  const n = s.pop();\n" +
        "  const pubkeys = [];\n" +
        "  for (let i = 0; i < n; i++) pubkeys.unshift(s.pop());\n" +
        "  const m = s.pop();\n" +
        "  const sigs = [];\n" +
        "  for (let i = 0; i < m; i++) sigs.unshift(s.pop());\n" +
        "  s.pop(); // the dummy element\n" +
        "\n" +
        "  // Now match each signature in `sigs` against `pubkeys` in order (same logic as OP_CHECKMULTISIG).\n" +
        "  // Return true only if every signature in `sigs` found a matching, unused public key.\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "2-of-3, both real signers present",
          args: [[0, "SIG(ALICE)", "SIG(BOB)", 2, "PUBKEY(ALICE)", "PUBKEY(BOB)", "PUBKEY(CAROL)", 3]],
          expected: true,
        },
        {
          label: "2-of-3, one signer not in the key list",
          args: [[0, "SIG(ALICE)", "SIG(MALLORY)", 2, "PUBKEY(ALICE)", "PUBKEY(BOB)", "PUBKEY(CAROL)", 3]],
          expected: false,
        },
        {
          label: "1-of-2, the one signature matches",
          args: [[0, "SIG(BOB)", 1, "PUBKEY(ALICE)", "PUBKEY(BOB)", 2]],
          expected: true,
        },
      ],
    },
    quiz: [
      {
        question: "A 2-of-3 multisig means...",
        choices: [
          "Any 2 signatures out of 3 possible keys are needed to spend",
          "You need all 3 signatures, no exceptions",
          "Only 1 signature out of 3 is ever needed",
          "It requires 2 wallets and 3 miners",
        ],
        correctIndex: 0,
        explain: "Right — like needing 2 of 3 house keys to get in, any 2 signers out of the 3 possible can unlock it.",
      },
      {
        question: "What's the odd, permanent bug in OP_CHECKMULTISIG?",
        choices: [
          "It pops one extra, unused item off the stack for no real reason",
          "It deletes your private key",
          "It doubles your bitcoin",
          "It only works on Tuesdays",
        ],
        correctIndex: 0,
        explain: "Yes — a harmless but permanent quirk that every multisig spend must work around with a dummy stack item.",
      },
      {
        question: "What does OP_CHECKLOCKTIMEVERIFY do?",
        choices: [
          "Freezes coins so they can't be spent until a certain future block height",
          "Speeds up mining",
          "Deletes old transactions",
          "Doubles your bitcoin",
        ],
        correctIndex: 0,
        explain: "Correct — it's like a piggy bank that can't be opened until a certain date/block arrives.",
      },
      {
        question: "What do OP_IF / OP_ELSE / OP_ENDIF let a script do?",
        choices: [
          "Branch into different paths, like an if/else in any program",
          "Mine new blocks faster",
          "Permanently delete bitcoin",
          "Skip signature checks entirely",
        ],
        correctIndex: 0,
        explain: "Right — scripts can choose between different unlocking conditions, just like normal programming logic.",
      },
      {
        question: "What does Taproot do, in simple terms?",
        choices: [
          "Makes complex scripts (multisig, timelocks) look just like a normal simple payment from the outside",
          "Deletes old wallets",
          "Makes bitcoin transactions take longer",
          "Removes the need for private keys entirely",
        ],
        correctIndex: 0,
        explain: "Exactly — Taproot hides the complexity, improving both privacy and efficiency.",
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────
// ADVANCED TRACK — based on the real table of contents of "Provable
// Cryptography for Bitcoin: An Introduction" by Jonas Nick (Blockstream
// Research, CC0 public domain), found in workbook.pdf / solutionbook.pdf.
// This material is graduate-level (security games, reductions, signature
// proofs) and is deliberately NOT simplified to ELI10 — dumbing it down
// would defeat its purpose. It's a separate, always-unlocked track.
// Several code challenges reuse Week 4's toy curve (G=5, MODULUS=17) for
// continuity, exactly as the real math would use secp256k1.
// ─────────────────────────────────────────────────────────────────────────
const ADVANCED = [
  {
    id: 101,
    advanced: true,
    emoji: "🎲",
    title: "Advanced 1: Negligible Functions & Security Games",
    lesson: [
      "A function f: ℕ → ℝ is negligible if, for every constant c > 0, there exists N such that f(λ) < λ⁻ᶜ for all λ > N. In plain terms: it shrinks faster than the inverse of ANY polynomial as the security parameter λ grows. 1/2^λ is negligible; 1/λ¹⁰⁰ is not (it's tiny, but not negligible — a sufficiently large λ still beats it).",
      "Cryptographic security is usually defined through a security game (or experiment): a challenger runs a procedure involving an adversary algorithm A, and outputs 1 (A 'wins') or 0. A scheme is secure if, for every probabilistic polynomial-time (p.p.t.) adversary A, the probability that A wins is negligible in λ — i.e. no realistic computational effort can win except by sheer luck.",
      "Example game (Guess): the challenger samples x uniformly from ℤ_n (n = 2^λ) and runs A with no input; A wins if its output equals x. Pr[A wins] = 1/n = 1/2^λ, which is negligible — so the Guess game is 'secure' in the sense that no adversary, however clever, can do meaningfully better than blind luck as λ grows.",
      "Useful properties: negligible × polynomial = negligible; negligible + negligible = negligible; you cannot 'fix' a non-negligible function by adding a negligible amount to it. These let proofs combine many small failure probabilities and still conclude the total is negligible.",
    ],
    task: {
      description:
        "Without coding, write a short written argument: why is 1/2^λ negligible, but 1/λ¹⁰⁰ is not? (Hint: compare growth rates — does a polynomial λᶜ ever overtake an exponential 2^λ as λ → ∞?)",
      hint: "For any fixed c, λᶜ grows much slower than 2^λ for large λ, so 1/2^λ eventually beats 1/λᶜ for every c — that's exactly the negligible-function definition. But 1/λ¹⁰⁰ itself is just λ⁻¹⁰⁰ — pick c = 101 and it's not beaten.",
    },
    codeChallenge: {
      functionName: "guessGameAdvantage",
      intro:
        "Write guessGameAdvantage(lambda) returning the adversary's exact winning probability in the Guess game described above (n = 2^lambda), to numerically confirm it shrinks faster than 1/lambda^c for growing lambda.",
      starterCode:
        "function guessGameAdvantage(lambda) {\n" +
        "  // n = 2^lambda; the adversary's best winning probability is 1/n\n" +
        "\n" +
        "}",
      tests: [
        { label: "lambda = 1 -> 1/2", args: [1], expected: 0.5 },
        { label: "lambda = 4 -> 1/16", args: [4], expected: 0.0625 },
        { label: "lambda = 8 -> 1/256", args: [8], expected: 1 / 256 },
      ],
    },
    quiz: [
      {
        question: "A function is 'negligible' if...",
        choices: [
          "It shrinks faster than the inverse of every polynomial as λ grows",
          "It is always exactly zero",
          "It only applies to hash functions",
          "It grows without bound",
        ],
        correctIndex: 0,
        explain: "Right — beating every polynomial bound is the formal definition; that's what makes it 'cryptographically irrelevant'.",
      },
      {
        question: "In a security game, a scheme is considered secure when...",
        choices: [
          "No adversary can win at all, ever",
          "Every p.p.t. adversary's winning probability is negligible in the security parameter",
          "The challenger always wins",
          "The game never terminates",
        ],
        correctIndex: 1,
        explain: "Correct — perfect security is usually impossible; we settle for 'negligible chance of winning'.",
      },
      {
        question: "Is 1/λ¹⁰⁰ a negligible function?",
        choices: [
          "Yes, because it's a very small number",
          "No — for c = 101, λ⁻¹⁰¹ eventually beats it, but more importantly it doesn't beat EVERY polynomial bound",
          "Yes, all fractions are negligible",
          "It depends on the hash function used",
        ],
        correctIndex: 1,
        explain: "Right — 'small' isn't enough; negligible specifically means beating every polynomial, forever, which a fixed polynomial like λ⁻¹⁰⁰ does not satisfy against itself.",
      },
      {
        question: "negligible(λ) + negligible(λ) is...",
        choices: ["Still negligible", "Always exactly double", "Non-negligible", "Undefined"],
        correctIndex: 0,
        explain: "Yes — the sum of two negligible functions remains negligible, which is why proofs can sum up many small failure probabilities safely.",
      },
    ],
  },
  {
    id: 102,
    advanced: true,
    emoji: "🤝",
    title: "Advanced 2: Commitments & Accumulators",
    lesson: [
      "A commitment scheme lets you 'seal' a message m now and 'open' it later, with two properties: Hiding (the commitment c reveals nothing about m before it's opened) and Binding (you cannot open c to a different message m' ≠ m once it's published).",
      "The simplest construction is a hash commitment: c = H(m ‖ r), where r is a random blinding value (sometimes called a nonce or salt). Hiding follows from H behaving like a random function (you can't learn m from H(m‖r) without trying every guess); binding follows from H's collision resistance (finding two different (m,r) pairs hashing to the same c would be a hash collision).",
      "An accumulator generalizes this to commit to an entire SET of elements with one short value, while still allowing efficient membership proofs for any individual element without revealing the rest of the set. This is directly relevant to Bitcoin research on compact UTXO-set commitments.",
    ],
    task: {
      description:
        "Pick a short secret word. Compute commit = SHA-256(word + a random salt) using any online SHA-256 tool. Share only the commitment (not the word or salt) with a friend. Later, reveal the word and salt so they can verify it by re-hashing — this is exactly a hash commitment in action.",
      hint: "Notice: without the salt, hiding would be weak for short/guessable words (someone could just hash common words and compare) — that's why the random salt matters.",
    },
    codeChallenge: {
      functionName: "verifyCommitment",
      async: true,
      intro:
        "Write async verifyCommitment(commitment, message, salt) using the provided sha256Hex(str) helper, returning true only if sha256Hex(message + salt) equals commitment.",
      starterCode:
        "async function verifyCommitment(commitment, message, salt) {\n" +
        "  // Recompute the hash commitment and compare against the given commitment\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "correct message + salt verifies (real SHA-256 of 'satoshi'+'abc123')",
          args: ["12553566389ad1006d6e2dd9bb1425ea876ab1333dae158c3d9b83e4cb3d3031", "satoshi", "abc123"],
          expected: true,
        },
        {
          label: "wrong salt fails to verify",
          args: ["12553566389ad1006d6e2dd9bb1425ea876ab1333dae158c3d9b83e4cb3d3031", "satoshi", "wrong-salt"],
          expected: false,
        },
        {
          label: "wrong message fails to verify",
          args: ["12553566389ad1006d6e2dd9bb1425ea876ab1333dae158c3d9b83e4cb3d3031", "nakamoto", "abc123"],
          expected: false,
        },
      ],
    },
    quiz: [
      {
        question: "What does the 'hiding' property of a commitment guarantee?",
        choices: [
          "The commitment reveals nothing about the message before it's opened",
          "The message can never be revealed",
          "Anyone can open the commitment to any message they like",
          "The commitment is always shorter than the message",
        ],
        correctIndex: 0,
        explain: "Right — hiding means the sealed commitment looks 'random' and uninformative until opened.",
      },
      {
        question: "What does 'binding' guarantee?",
        choices: [
          "You can't later open the commitment to a different message than the one you committed to",
          "The message is encrypted forever",
          "Anyone can change the message after committing",
          "The commitment must be public",
        ],
        correctIndex: 0,
        explain: "Correct — once committed, you're locked into that one message; you can't switch it later.",
      },
      {
        question: "Why include a random salt/nonce in a hash commitment c = H(m‖r)?",
        choices: [
          "To strengthen hiding, especially for short or guessable messages",
          "It's purely decorative and not necessary",
          "To make the commitment shorter",
          "To make hashing faster",
        ],
        correctIndex: 0,
        explain: "Right — without it, an attacker could just hash likely candidate messages and compare against your commitment.",
      },
      {
        question: "An accumulator is best described as...",
        choices: [
          "A way to commit to a whole SET with one short value, plus efficient membership proofs",
          "A faster mining algorithm",
          "A type of wallet backup",
          "A signature scheme",
        ],
        correctIndex: 0,
        explain: "Yes — accumulators generalize commitments from single messages to entire sets.",
      },
    ],
  },
  {
    id: 103,
    advanced: true,
    emoji: "🪜",
    title: "Advanced 3: One-Time Signatures (Lamport Signatures)",
    lesson: [
      "Lamport signatures build a digital signature using ONLY a hash function — no number theory, no elliptic curves. For a 256-bit message hash, the private key is 256 pairs of random secrets (sk⁰ᵢ, sk¹ᵢ), one pair per bit position i. The public key is the hash of every secret individually: (H(sk⁰ᵢ), H(sk¹ᵢ)) for each i.",
      "To sign message m: compute h = H(m), a 256-bit string. For each bit position i, reveal the secret matching that bit's value: skʰⁱᵢ. The signature is simply the list of 256 revealed secrets.",
      "To verify: hash each revealed secret and check it matches the corresponding public-key entry for that bit's value at that position. If every position matches, the signature is valid.",
      "Critical limitation: this is a ONE-TIME signature. Signing a second, different message with the same key pair reveals roughly half of the OTHER bit's secrets too — eventually enough leaks that someone could forge a signature on a new message. That's why it's called 'one-time' — a fresh key pair is needed for every single message.",
    ],
    task: {
      description:
        "With pen and paper, build a TOY Lamport key for a 4-bit hash instead of 256-bit. Make up 8 random 'secrets' (4 bit positions × 2 possible values), hash each one (just write a fake short 'hash' next to each, like a 2-letter code), and write down the resulting 8 public values. Then pick a fake 4-bit hash for a message and circle which 4 secrets you'd reveal to sign it.",
      hint: "The whole point: revealing matches one path through a forest of secrets, and the verifier only ever learns half of all your secrets (the other halves stay hidden) — until you reuse the key, that is.",
    },
    codeChallenge: {
      functionName: "lamportVerify",
      async: true,
      intro:
        "Implement a toy 4-bit Lamport verifier. lamportVerify(messageHashBits, revealedSecrets, publicHashes) where messageHashBits is an array of 4 bits (0 or 1), revealedSecrets is an array of 4 secret strings, and publicHashes is an array of 4 pairs [hash0, hash1] (one pair per bit position). Return true only if sha256Hex(revealedSecrets[i]) === publicHashes[i][messageHashBits[i]] for every position i.",
      starterCode:
        "async function lamportVerify(messageHashBits, revealedSecrets, publicHashes) {\n" +
        "  // For each position i, hash revealedSecrets[i] and compare to publicHashes[i][messageHashBits[i]]\n" +
        "  // Return true only if ALL positions match\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "all 4 revealed secrets match the expected public hashes",
          args: [
            [1, 0, 1, 1],
            ["secretA1", "secretB0", "secretC1", "secretD1"],
            [
              ["015fc3689558850bd50bd23aa2a628d8405f305458d8084e88bd4f649e55a898", "96059cfc5b7ad6df97f3e3d9645a50db1c4d2b144909a531b909226637a13708"],
              ["54e1597d50c3e75a821ffa47028b880a80f4ce2088005afb3a914086cd9992e9", "0fa663701f090efa1e9929b8670e630f2551f1c801ececf22e47016724b9424e"],
              ["015fc3689558850bd50bd23aa2a628d8405f305458d8084e88bd4f649e55a898", "707eec76ab64b3b1217d533e9d21134ce09e9c7db6dc21113b096dee4af33fae"],
              ["0fa663701f090efa1e9929b8670e630f2551f1c801ececf22e47016724b9424e", "bec20210d2e3b8842b9cbd13525ec1dd294bbdd5d3141ded73c85e8e6e32e7f9"],
            ],
          ],
          expected: true,
        },
        {
          label: "a tampered secret fails verification",
          args: [
            [1, 0, 1, 1],
            ["wrong-secret", "secretB0", "secretC1", "secretD1"],
            [
              ["015fc3689558850bd50bd23aa2a628d8405f305458d8084e88bd4f649e55a898", "96059cfc5b7ad6df97f3e3d9645a50db1c4d2b144909a531b909226637a13708"],
              ["54e1597d50c3e75a821ffa47028b880a80f4ce2088005afb3a914086cd9992e9", "0fa663701f090efa1e9929b8670e630f2551f1c801ececf22e47016724b9424e"],
              ["015fc3689558850bd50bd23aa2a628d8405f305458d8084e88bd4f649e55a898", "707eec76ab64b3b1217d533e9d21134ce09e9c7db6dc21113b096dee4af33fae"],
              ["0fa663701f090efa1e9929b8670e630f2551f1c801ececf22e47016724b9424e", "bec20210d2e3b8842b9cbd13525ec1dd294bbdd5d3141ded73c85e8e6e32e7f9"],
            ],
          ],
          expected: false,
        },
      ],
    },
    quiz: [
      {
        question: "What's the only cryptographic ingredient a Lamport signature needs?",
        choices: ["A hash function", "Elliptic curve math", "RSA", "A trusted third party"],
        correctIndex: 0,
        explain: "Right — no number theory at all, just a hash function. That's part of why it's considered quantum-resistant.",
      },
      {
        question: "Why is it unsafe to sign two different messages with the same Lamport key pair?",
        choices: [
          "It reveals roughly half of the other bit's secrets too, eventually enabling forgery",
          "It's actually perfectly safe to reuse",
          "It makes the hash function break",
          "It doubles the signature size only",
        ],
        correctIndex: 0,
        explain: "Correct — that's exactly why it's called a ONE-TIME signature.",
      },
      {
        question: "To verify a Lamport signature, you...",
        choices: [
          "Hash each revealed secret and compare to the matching public-key entry for that bit",
          "Decrypt the message",
          "Check the miner's signature instead",
          "Recompute the private key",
        ],
        correctIndex: 0,
        explain: "Yes — verification just re-hashes what was revealed and checks it against the public key.",
      },
    ],
  },
  {
    id: 104,
    advanced: true,
    emoji: "🧮",
    title: "Advanced 4: Discrete Log, Pedersen & ElGamal Commitments",
    lesson: [
      "The Discrete Logarithm Problem: given a group element gˣ, finding x is believed to be computationally hard (for well-chosen groups, like secp256k1's). This single hardness assumption underlies Diffie-Hellman key exchange, ElGamal encryption, Schnorr signatures, and Pedersen commitments.",
      "A Pedersen commitment uses two generators G and H whose discrete-log relationship is unknown to anyone: Commit(m, r) = m·G + r·H (using elliptic-curve-style 'addition' notation, where '·' means repeated addition, exactly like Week 4's P = k×G). This is PERFECTLY hiding (r information-theoretically masks m — no amount of computing power helps) and only computationally binding (breaking binding would mean solving the discrete log problem).",
      "An ElGamal commitment is a closely related construction, originally built for public-key encryption, reused as a commitment scheme with similar hiding/binding tradeoffs.",
      "The DDH (Decisional Diffie-Hellman) assumption says: given (G, aG, bG, cG), no efficient algorithm can tell whether c = a·b or c is just random. Many security proofs (including for ElGamal and Pedersen-style schemes) reduce to 'if you could break this scheme, you could solve DDH' — which is believed to be hard.",
    ],
    task: {
      description:
        "Using Week 4's toy curve (G = 5, MODULUS = 17), pick a second toy generator H = 3. By hand, compute the Pedersen-style commitment for message m = 4 with blinding r = 2: (4×5 + 2×3) mod 17. Then compute it again with a DIFFERENT r (say r = 6) for the SAME m = 4, and notice the two commitments look completely different — that's hiding in action.",
      hint: "(4×5 + 2×3) mod 17 = (20 + 6) mod 17 = 26 mod 17 = 9. Try r=6 yourself and compare!",
    },
    codeChallenge: {
      functionName: "pedersenCommit",
      helperCode: "const G = 5;\nconst H = 3;\nconst MODULUS = 17;",
      intro:
        "Write pedersenCommit(m, r) implementing the toy Pedersen commitment (m*G + r*H) mod MODULUS, using the provided G, H, MODULUS constants (continuing Week 4's toy curve, with a second generator H added).",
      starterCode:
        "function pedersenCommit(m, r) {\n" +
        "  // Return (m*G + r*H) mod MODULUS\n" +
        "\n" +
        "}",
      tests: [
        { label: "m=4, r=2", args: [4, 2], expected: 9 },
        { label: "m=4, r=6 (different blinding, same message)", args: [4, 6], expected: 4 },
        { label: "m=0, r=0", args: [0, 0], expected: 0 },
      ],
    },
    quiz: [
      {
        question: "The Discrete Logarithm Problem asks you to find...",
        choices: [
          "x, given gˣ",
          "g, given x",
          "The hash of x",
          "The private key from a signature alone",
        ],
        correctIndex: 0,
        explain: "Right — recovering the exponent from the result is believed computationally infeasible in the right groups.",
      },
      {
        question: "A Pedersen commitment Commit(m, r) = m·G + r·H is...",
        choices: [
          "Perfectly hiding, computationally binding",
          "Perfectly binding, computationally hiding",
          "Neither hiding nor binding",
          "Only usable once, like Lamport",
        ],
        correctIndex: 0,
        explain: "Correct — the random blinding factor r gives information-theoretic (perfect) hiding, while binding only holds as long as discrete log stays hard.",
      },
      {
        question: "What does the DDH assumption say?",
        choices: [
          "No efficient algorithm can distinguish (G, aG, bG, abG) from (G, aG, bG, random)",
          "All hash functions are reversible",
          "Discrete log is always easy",
          "Bitcoin transactions are always valid",
        ],
        correctIndex: 0,
        explain: "Yes — that indistinguishability is the core of the Decisional Diffie-Hellman assumption.",
      },
      {
        question: "Why use TWO generators G and H (with unknown discrete-log relation) in Pedersen commitments?",
        choices: [
          "So no one can solve for one generator in terms of the other, which is what keeps binding secure",
          "It makes hashing faster",
          "It's purely a stylistic choice with no security purpose",
          "To make the commitment shorter",
        ],
        correctIndex: 0,
        explain: "Right — if someone knew H = kG for a known k, they could break binding by finding alternate (m', r') pairs.",
      },
    ],
  },
  {
    id: 105,
    advanced: true,
    emoji: "🔮",
    title: "Advanced 5: Random Oracle Model & Taproot Commitments",
    lesson: [
      "The Random Oracle Model (ROM) is an idealized world where a hash function is treated as a perfectly random function, accessible only by querying an oracle (same input always gives the same random-looking output, but you can't predict it without asking). This idealization makes some security proofs much cleaner, at the cost of a gap versus real hash functions (which aren't truly random).",
      "The Forking Lemma (Pointcheval–Stern) is a key proof technique: if an adversary can forge a signature with non-negligible probability, you can 'rewind' the adversary and replay it with a different random-oracle answer at the right moment, extracting TWO related forgeries. Comparing those two forgeries lets you solve the underlying hard problem (like discrete log) — meaning if discrete log is hard, forging Schnorr signatures must be hard too. This exact technique underlies the Schnorr signature security proof.",
      "Taproot Commitments tie straight back to your Week 9 Taproot teaser: a Taproot output key is computed as P_taproot = P_internal + H(P_internal ‖ merkle_root)·G. This 'tweaks' the internal key by an amount derived from hashing in a commitment to a whole tree of alternative spending scripts — so a simple cooperative key-path spend is computationally indistinguishable from a complex script-path spend, until you choose to reveal which one you used.",
    ],
    task: {
      description:
        "Re-read your Week 9 Taproot paragraph, then write one sentence connecting it to this week's formula: P_taproot = P_internal + H(P_internal ‖ merkle_root)·G. What does the hash commit to, and why does tweaking the key this way hide whether extra scripts exist?",
      hint: "The hash commits to the merkle root of ALL alternative scripts. Since a hash output looks random, the tweaked key P_taproot is indistinguishable from any other ordinary public key — there's no visible 'flag' announcing extra scripts exist.",
    },
    codeChallenge: {
      functionName: "tweakPubkey",
      helperCode: "const G = 5;\nconst MODULUS = 17;",
      async: true,
      intro:
        "Using Week 4's toy curve (G=5, MODULUS=17) and the sha256Hex helper, write async tweakPubkey(internalPubkey, merkleRoot) computing the Taproot-style tweak: take sha256Hex(internalPubkey + merkleRoot), convert its first 2 hex characters to an integer (parseInt(hash.slice(0,2), 16)) as the toy 'hash-to-scalar' value t, then return (internalPubkey + t * G) mod MODULUS.",
      starterCode:
        "async function tweakPubkey(internalPubkey, merkleRoot) {\n" +
        "  const hash = await sha256Hex(String(internalPubkey) + merkleRoot);\n" +
        "  const t = parseInt(hash.slice(0, 2), 16);\n" +
        "  // Return (internalPubkey + t * G) mod MODULUS\n" +
        "\n" +
        "}",
      tests: [
        {
          label: "tweaked key stays within [0, MODULUS)",
          args: [9, "root-abc"],
          check: (result) => Number.isInteger(result) && result >= 0 && result < 17,
        },
        {
          label: "same inputs always produce the same tweak (deterministic)",
          args: [9, "root-abc"],
          check: async (result) => {
            const again = await (async () => {
              const hash = await sha256Hex("9root-abc");
              const t = parseInt(hash.slice(0, 2), 16);
              return (9 + t * 5) % 17;
            })();
            return result === again;
          },
        },
      ],
    },
    quiz: [
      {
        question: "In the Random Oracle Model, a hash function is treated as...",
        choices: [
          "A perfectly random function, only accessible by querying an oracle",
          "Always equal to zero",
          "A real-world SHA-256 implementation with no idealization",
          "A signature scheme",
        ],
        correctIndex: 0,
        explain: "Right — it's an idealization that simplifies proofs at the cost of a gap to real hash functions.",
      },
      {
        question: "What does the Forking Lemma let a security proof do?",
        choices: [
          "Rewind and replay an adversary with a different random-oracle answer to extract two related forgeries",
          "Make hashing twice as fast",
          "Permanently fork the blockchain",
          "Double the block size",
        ],
        correctIndex: 0,
        explain: "Correct — comparing the two extracted forgeries lets the proof solve the underlying hard problem.",
      },
      {
        question: "A Taproot output key is computed as...",
        choices: [
          "P_internal + H(P_internal ‖ merkle_root)·G",
          "P_internal × merkle_root",
          "H(P_internal) only, with no tweak",
          "A completely unrelated random key",
        ],
        correctIndex: 0,
        explain: "Yes — that hash-tweak is exactly what lets simple and complex spends look identical from the outside.",
      },
    ],
  },
  {
    id: 106,
    advanced: true,
    emoji: "🖋️",
    title: "Advanced 6: Schnorr Signatures, Key Tweaking & Aggregate Signatures",
    lesson: [
      "A Schnorr signature is structurally simpler than ECDSA. Private key x, public key P = x·G. To sign message m: pick a random nonce k, compute R = k·G, compute the challenge e = H(R ‖ P ‖ m), then compute s = k + e·x. The signature is the pair (R, s). To verify: check that s·G equals R + e·P.",
      "Schnorr's security proof relies exactly on the Forking Lemma from last lesson: if you could forge a signature, rewinding with a different oracle answer would let you solve discrete log — so Schnorr is provably secure in the ROM, assuming discrete log is hard.",
      "Key Tweaking: given a Schnorr key pair (x, P), you can shift the public key by adding t·G to get P' = P + t·G. The ORIGINAL key holder can still produce valid signatures for P' simply by using x' = x + t as their adjusted private key. This is the exact mechanism behind Taproot's key tweak from last lesson.",
      "Aggregate Signatures (MuSig-style): several signers combine their individual public keys into ONE aggregate key P_agg (with careful handling to prevent 'rogue key' attacks where a malicious signer picks their key to cancel out others), then run an interactive nonce-exchange protocol to jointly produce a SINGLE valid Schnorr signature for P_agg. On-chain, this looks exactly like an ordinary single-signer payment — more private and cheaper than old-style OP_CHECKMULTISIG, and it's the basis for how modern Lightning channels and many multisig wallets work today.",
    ],
    task: {
      description:
        "By hand, using Week 4's toy curve (G=5, MODULUS=17): pick private key x=3 (so P = 3×5 mod 17 = 15). Pick nonce k=2 (so R = 2×5 mod 17 = 10). Pick a toy challenge e=4. Compute s = k + e·x (no mod needed for this small example) = 2 + 4×3 = 14. Now verify: does s×G mod 17 equal (R + e×P) mod 17? Compute both sides and check they match.",
      hint: "s×G mod 17 = 14×5 mod 17 = 70 mod 17 = 2. R + e×P = 10 + 4×15 = 10+60=70, mod 17 = 2. They match — the toy signature verifies!",
    },
    codeChallenge: {
      functionName: "schnorrVerify",
      helperCode: "const G = 5;\nconst MODULUS = 17;",
      intro:
        "Using Week 4's toy curve, write schnorrVerify(R, s, e, P) which returns true only if (s * G) mod MODULUS equals (R + e * P) mod MODULUS — the toy Schnorr verification equation.",
      starterCode:
        "function schnorrVerify(R, s, e, P) {\n" +
        "  // Return true only if (s*G) mod MODULUS === (R + e*P) mod MODULUS\n" +
        "\n" +
        "}",
      tests: [
        { label: "valid signature from the lesson's worked example", args: [10, 14, 4, 15], expected: true },
        { label: "tampered s should fail verification", args: [10, 7, 4, 15], expected: false },
        { label: "tampered public key P should fail verification", args: [10, 14, 4, 8], expected: false },
      ],
    },
    quiz: [
      {
        question: "In a Schnorr signature, the signature is the pair...",
        choices: ["(R, s)", "(x, P)", "(m, H(m))", "(k, e)"],
        correctIndex: 0,
        explain: "Right — R = k·G (the nonce commitment) and s = k + e·x make up the signature.",
      },
      {
        question: "Schnorr's security proof relies on which technique from last lesson?",
        choices: ["The Forking Lemma", "Lamport signatures", "Block subsidy halving", "OP_RETURN"],
        correctIndex: 0,
        explain: "Correct — rewinding the adversary via the Forking Lemma reduces forgery to solving discrete log.",
      },
      {
        question: "If P' = P + t·G is a tweaked key, how does the original holder sign for P'?",
        choices: [
          "By using x' = x + t as their adjusted private key",
          "They can no longer sign at all",
          "By asking the tweaker for their private key",
          "By re-mining a block",
        ],
        correctIndex: 0,
        explain: "Yes — the private key shifts by exactly the same tweak amount, exactly mirroring Taproot's key tweak.",
      },
      {
        question: "What's the main benefit of MuSig-style aggregate signatures over OP_CHECKMULTISIG?",
        choices: [
          "They produce one ordinary-looking signature for a combined key — more private and cheaper on-chain",
          "They require zero signers",
          "They eliminate the need for private keys",
          "They make mining faster",
        ],
        correctIndex: 0,
        explain: "Right — multiple signers but a single, ordinary-looking signature on-chain, unlike multisig's visibly larger script.",
      },
    ],
  },
];

// Helper used by app.js
function getWeek(id) {
  return WEEKS.find((w) => w.id === id) || ADVANCED.find((w) => w.id === id);
}
