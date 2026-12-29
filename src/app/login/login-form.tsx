"use client";

import { useActionState } from "react";
import { requestSignInLink, type LinkRequest } from "@/app/actions";

const initial: LinkRequest = { status: "idle", email: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(requestSignInLink, initial);
  const invalid = state.status === "invalid";

  return (
    <>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Sign in</h1>
      <p className="mt-2 text-muted">For Kanopy team members. We’ll email you a sign-in link.</p>
      <form action={action} className="mt-8">
        <label htmlFor="email" className="font-medium">
          Email
        </label>
        <input
          key={state.email}
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={state.email}
          aria-invalid={invalid}
          aria-describedby={invalid ? "email-error" : undefined}
          className="field mt-2"
        />
        {invalid && (
          <p id="email-error" role="alert" className="mt-2 text-sm text-danger">
            Enter a full email address, such as name@example.com.
          </p>
        )}
        <button disabled={pending} className="button-primary mt-4 w-full">
          {pending ? "Sending…" : "Email me a link"}
        </button>
      </form>
      <p role="status" className="mt-6 min-h-18 break-words">
        {state.status === "sent" &&
          `If ${state.email} is on the team list, a link is on its way. It works for 10 minutes. You can ask for another after a minute.`}
      </p>
    </>
  );
}
