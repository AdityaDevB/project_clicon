import { NextResponse } from "next/server";

export function proxy(request) {
    console.log("PROXY RUNNING");

    const userId =
        request.cookies.get("userId")?.value;

    if (!userId) {
        return NextResponse.redirect(
            new URL("/signin", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/blogs/:path*"
    ]
};