import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY ?? "";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const handleSignup: RequestHandler = async (req, res) => {
  const { email, password, full_name } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return res.status(400).json({ error: error.message });
    // attempt to create profile row if user created
    try {
      const userId = (data as any)?.user?.id;
      if (userId && full_name) {
        await supabase.from("profiles").insert({ id: userId, full_name, user_id: userId, created_at: new Date() });
      }
    } catch (e) {
      // ignore profile creation errors in this dev placeholder
    }
    res.json({ data });
  } catch (err: any) {
    res.status(500).json({ error: err.message || String(err) });
  }
};

export const handleSignin: RequestHandler = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(400).json({ error: error.message });
    res.json({ data });
  } catch (err: any) {
    res.status(500).json({ error: err.message || String(err) });
  }
};

export const handleGoogle: RequestHandler = async (req, res) => {
  // Redirect user to supabase oauth authorize URL (using anon key flow - placeholder)
  const redirectTo = req.query.redirect_to || process.env.CLIENT_ORIGIN || "http://localhost:8080/auth/callback";
  const authorizeUrl = `${supabaseUrl.replace(/\/$/, "")}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(
    String(redirectTo),
  )}`;
  res.redirect(authorizeUrl);
};

export const handleMe: RequestHandler = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "Missing Authorization header" });
    const parts = (authHeader as string).split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ error: "Invalid Authorization header" });
    const token = parts[1];

    const { data, error } = await supabase.auth.getUser(token);
    if (error) return res.status(400).json({ error: error.message });
    res.json({ user: data.user });
  } catch (err: any) {
    res.status(500).json({ error: err.message || String(err) });
  }
};
