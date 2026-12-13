const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const GROQ_API_KEY = process.env.GROQ_API_KEY!;
const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
const NEXT_PUBLIC_API_URL = (() => {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/api/`;
  }
  return "";
})();
export {
  NEXT_PUBLIC_API_URL,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  GROQ_API_KEY,
  GROQ_MODEL,
};
