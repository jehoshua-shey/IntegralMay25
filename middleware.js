import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  // `withAuth` augments your `Request` with the user's token.
  function middleware(req){
    const urlString = req.url

    if(req.nextauth.token.id === '6899d94b3c6ecdd36bad4256') {
        if (urlString.includes('protected')) {
            return NextResponse.redirect(new URL('/', req.url))
        }
        // To block a user, delete their details from the database and add an if-statement to block the user email
    }
  },
  {
    callbacks: {
      authorized: ({ token } ) => token?.id !== undefined
    },
  },
)

export const config = { matcher: ["/protected/:path*"] }