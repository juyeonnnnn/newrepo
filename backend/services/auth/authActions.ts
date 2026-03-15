import { supabase } from "../../lib/supabase/server"

/*
|--------------------------------------------------------------------------
| SIGN UP WITH EMAIL
|--------------------------------------------------------------------------
| Creates a Supabase auth account and inserts the user into the users table
*/
export async function signUpWithEmail(
  email: string,
  password: string,
  role: "student" | "manager"
) {

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    throw new Error(error.message)
  }

  const user = data.user

  if (!user) {
    throw new Error("User signup failed.")
  }

  const { error: insertError } = await supabase
    .from("users")
    .insert({
      user_id: user.id,
      email: user.email,
      role
    })

  if (insertError) {
    throw new Error(insertError.message)
  }

  return {
    user_id: user.id,
    email: user.email,
    role
  }
}

/*
|--------------------------------------------------------------------------
| SIGN IN WITH EMAIL
|--------------------------------------------------------------------------
*/
export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) {
    throw new Error(error.message)
  }
  
  return data.user

}

/*
|--------------------------------------------------------------------------
| SIGN IN WITH GOOGLE
|--------------------------------------------------------------------------
| Initiates Google OAuth login
*/
export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}`     // add callback page
    }
  })

  if (error) {
    throw new Error(error.message)
  }

  return data.url
}

/*
|-------------------------------------------------------------------------- 
| INSERT GOOGLE USER INTO USERS TABLE
|-------------------------------------------------------------------------- 
*/
export async function insertGoogleUser() {
  const {
    data: { user },
    error
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  // Check if user already exists
  const { data: existingUser, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("user_id", user.id)
    .single()

  if (userError) { 
    throw new Error(userError.message)
  }

  if (!existingUser) {
    const { error: insertError } = await supabase.from("users").insert({
      user_id: user.id,
      email: user.email,
      role: "student" // default role for now
    })

    if (insertError) {
      throw new Error(insertError.message)
    }
  }

  return {
    user_id: user.id,
    email: user.email
  }
}

/*
|--------------------------------------------------------------------------
| GET CURRENT USER
|--------------------------------------------------------------------------
| Retrieves authenticated user + role from users table
*/
export async function getCurrentUser() {
  const {
    data: { user },
    error
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  const { data: userRecord, error: roleError } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single()

  if (roleError) {
    throw new Error(roleError.message)
  }

  return {
    id: user.id,
    email: user.email,
    role: userRecord.role
  }
}

/*
|--------------------------------------------------------------------------
| SIGN OUT
|--------------------------------------------------------------------------
*/
export async function signOut() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    throw new Error(error.message)
  }

  return true
}