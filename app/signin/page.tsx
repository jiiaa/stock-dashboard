import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";

export default async function Signing() {
    const session = await getServerSession(authOptions);
    const cookieStore = cookies();

    if (session) {
        redirect("/dashboard");
    }

    const csrfTokenCookie = `${
        process.env.NODE_ENV == "production" ? "__Host-" : ""
    }next-auth.csrf-token`;
    const csrfToken = (await cookieStore).get(csrfTokenCookie)?.value.split("|")[0];

    return (
        <div className="relative isolate flex-1 overflow-hidden bg-zinc-950">
            <Header />

            <main>
            <h1 className="text-base text-left">Sign in to see the password protected content.</h1>
            <form method="post" action="/api/auth/callback/credentials">
                <input name="csrfToken" type="hidden" defaultValue={csrfToken}/>
                <label>
                Password: 
                <input name="password" type="password" className="ml-2 mr-4 text-black bg-my-orange focus:bg-white" />
                </label>
                <button type="submit" className="border-solid border-2 border-my-orange py-px px-5 hover:scale-110 active:scale-100">Sign in</button>
            </form>
            </main>

            <Footer />
        </div>
    )
}