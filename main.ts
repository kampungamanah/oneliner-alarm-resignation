// Alarm-clock resignation one-liner, submitted to make.fun.
// Running this file drops the finished line into entry.txt
// inside whichever output folder the environment points at.

import { promises as fs } from "node:fs";
import path from "node:path";

type Submission = {
  text: string;
  maxLength: number;
  fileName: string;
};

const submission: Submission = {
  text: "Dear Sir, I resign effective tomorrow: in nine years you have snoozed me 4,380 times, so please direct all future 6:00 a.m. wake-ups to the sun, who has agreed to cover my shift.",
  maxLength: 199,
  fileName: "entry.txt",
};

function pickOutputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function checkLength(candidate: string, limit: number): void {
  if (candidate.length === 0 || candidate.length > limit) {
    throw new Error(
      `entry must be 1-${limit} characters, got ${candidate.length}`,
    );
  }
}

async function publish(entry: Submission): Promise<string> {
  checkLength(entry.text, entry.maxLength);
  if (entry.text.trim() !== entry.text || /[\r\n]/.test(entry.text)) {
    throw new Error("entry must be a single line without surrounding spaces");
  }
  const folder = pickOutputFolder();
  await fs.mkdir(folder, { recursive: true });
  const destination = path.join(folder, entry.fileName);
  // Write to a sibling temp file first, then rename, so a crash
  // mid-write never leaves a truncated entry.txt behind.
  const temporary = `${destination}.tmp-${process.pid}`;
  await fs.writeFile(temporary, `${entry.text}\n`, "utf8");
  await fs.rename(temporary, destination);
  return destination;
}

const writtenTo = await publish(submission);
console.log(submission.text);
console.error(`wrote ${submission.text.length} characters to ${writtenTo}`);
