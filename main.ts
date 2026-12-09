// Wi-Fi Password Punchline Sprint — entry program.
//
// Writes one single-line joke about Wi-Fi passwords to /output/entry.txt.
// The joke is written by hand, not generated: a self-inflicted irony in
// which the password meant to keep strangers out is the very thing that
// makes them ring the author. No network, no randomness, no other runtime.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 92 characters. The setup is a choice the speaker
// made (password = phone number, so it can never be forgotten); the snap
// is the consequence (strangers now call to ask for it). The punchline
// turns on the password itself: the last word, "password", closes the
// loop — they ring the password to ask for the password. Every word
// earns its place, and the line retells without any setup.
const ENTRY =
  "I set the Wi-Fi password to my phone number \u2014 now strangers call me to ask for the password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
