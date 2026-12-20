"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { sendMessage } from "./actions";

type Msg = { id: string; body: string; sender_family: string; created_at: string };

export default function ChatBox({ connectionId, myFamilyId, messages, otherName }: { connectionId: string; myFamilyId: string; messages: Msg[]; otherName: string }) {
  const router = useRouter();
  const end = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  // Light polling so messages from real families show up without a reload.
  useEffect(() => {
    const t = setInterval(() => router.refresh(), 5000);
    return () => clearInterval(t);
  }, [router]);

  return (
    <>
      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {messages.length === 0 && (
          <p className="py-10 text-center text-sm text-white/50">Say hi to {otherName}! Maybe mention what your kid is into this week.</p>
        )}
        {messages.map((m) => {
          const mine = m.sender_family === myFamilyId;
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <p className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${mine ? "bg-gradient-to-r from-brand to-mint text-black" : "bg-white/5"}`}>{m.body}</p>
            </div>
          );
        })}
        <div ref={end} />
      </div>
      <form
        ref={form}
        action={async (fd) => {
          form.current?.reset();
          await sendMessage(connectionId, fd);
        }}
        className="mt-3 flex gap-2"
      >
        <input name="body" className="input" placeholder="Write a message…" autoComplete="off" required />
        <Send />
      </form>
    </>
  );
}

function Send() {
  const { pending } = useFormStatus();
  return <button className="btn" disabled={pending}>{pending ? "…" : "Send"}</button>;
}
