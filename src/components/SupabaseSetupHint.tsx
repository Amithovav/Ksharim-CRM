type Props = {
  errorMessage: string;
};

export function SupabaseSetupHint({ errorMessage }: Props) {
  const missingTable =
    /schema cache|does not exist|relation.*does not exist/i.test(errorMessage);
  const missingColumn = /desired_job/i.test(errorMessage);

  return (
    <div className="rounded-xl border border-amber-200/90 bg-amber-50/90 p-4 text-right text-sm text-amber-950">
      <p className="font-semibold text-amber-900">שגיאת טעינה מהמסד</p>
      <p className="mt-2 text-amber-900/90">{errorMessage}</p>

      {missingTable && (
        <div className="mt-4 space-y-2 border-t border-amber-200/80 pt-4 text-amber-900/85">
          <p className="font-medium">כנראה שהטבלאות עדיין לא נוצרו בפרויקט Supabase.</p>
          <ol className="list-inside list-decimal space-y-1.5 pr-1">
            <li>
              היכנסו ל־{" "}
              <a
                className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
              >
                Supabase Dashboard
              </a>
              {" "}→ הפרויקט המתאים ל־NEXT_PUBLIC_SUPABASE_URL.
            </li>
            <li>SQL Editor → New query.</li>
            <li>
              הריצו את{" "}
              <code className="rounded bg-amber-100/90 px-1 py-0.5 text-xs">
                supabase/setup-all.sql
              </code>
              .
            </li>
            <li>רעננו את האתר.</li>
          </ol>
        </div>
      )}

      {missingColumn && !missingTable && (
        <p className="mt-3 text-xs text-amber-800/90">
          אם חסרה עמודה (למשל desired_job), הריצו ב-SQL Editor את{" "}
          <code className="rounded bg-amber-100/90 px-1">
            supabase/add_desired_job_column.sql
          </code>
          .
        </p>
      )}

      <p className="mt-3 text-xs text-amber-800/80">
        ודאו ש־<code className="rounded bg-amber-100/90 px-1">.env.local</code>{" "}
        תואם ל־Settings → API באותו פרויקט.
      </p>
    </div>
  );
}
