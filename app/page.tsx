"use client";

import { useActionState } from "react";
import { generateGeminiTextAction } from "@/app/actions/gemini";
import type { GeminiActionState } from "@/app/actions/gemini";

export default function Home() {
  const initialState: GeminiActionState = { text: "", error: "" };
  const [state, formAction, pending] = useActionState(
    generateGeminiTextAction,
    initialState,
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 py-32 px-6 bg-white dark:bg-black sm:px-16">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Gemini Text Generator
        </h1>

        <form action={formAction} className="w-full max-w-2xl">
          <label
            htmlFor="prompt"
            className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Prompt
          </label>
          <div className="flex gap-2">
            <input
              id="prompt"
              name="prompt"
              className="h-12 w-full rounded-md border border-zinc-200 bg-white px-4 text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-800 dark:bg-black dark:text-zinc-50"
              placeholder="Type your prompt..."
            />
            <button
              type="submit"
              disabled={pending}
              className="h-12 shrink-0 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white disabled:opacity-60 dark:bg-zinc-100 dark:text-black"
            >
              {pending ? "Generating..." : "Generate"}
            </button>
          </div>
        </form>

        {state.error ? (
          <div className="w-full max-w-2xl rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
            {state.error}
          </div>
        ) : null}

        {state.text ? (
          <div className="w-full max-w-2xl rounded-md border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
            <pre className="whitespace-pre-wrap wrap-break-word font-sans">{state.text}</pre>
          </div>
        ) : null}
      </main>
    </div>
  );
}
