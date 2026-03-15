import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  getCurrentUser,
  signOut
} from "backend/services/auth/authActions"

export async function POST(req: Request) {
  const body = await req.json()

  try {
    switch (body.action) {

      case "signup":
        const newUser = await signUpWithEmail(
          body.email,
          body.password,
          body.role
        )
        return Response.json(newUser)

      case "signin":
        const user = await signInWithEmail(
          body.email,
          body.password
        )
        return Response.json(user)

      case "google":
        const url = await signInWithGoogle()
        return Response.json({ url })

      case "current":
        const current = await getCurrentUser()
        return Response.json(current)

      case "signout":
        await signOut()
        return Response.json({ success: true })

      default:
        return Response.json({ error: "Invalid action" })
    }

  } catch (err: any) {
    return Response.json({ error: err.message })
  }
}