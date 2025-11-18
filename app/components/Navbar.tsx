import Link from "next/link";
import Image from "next/image";
import { signIn, signOut, auth } from "@/auth";

export default async function Navbar() {
    const session = await auth();

    return <header className="px-5 py-3 bg-white shadow font-work-sans">
        <nav className="flex justify-between">
            <Link href="/">
                <Image src="" alt=""/>
            </Link>
            <div className="flex items-center gap-5">
                {
                  session?.user ? <>
                    <Link href="/startup/create">
                        <span>Create</span>
                    </Link>
                    <form action = { async ()=> {
                        "use server";
                        await signOut({redirectTo: "/"})
                    }}>
                        <button type="submit">Sign out</button>
                    </form>
                    <Link href= {`/users/`+ session?.id}>
                        <span>{session.user?.name}</span>
                    </Link>
                  </>

                  :
                <form action = { async ()=> {
                    "use server";
                    await signIn("github", { redirectTo: "/" });
                }}>
                    <button type="submit">Sign In</button>
                </form>
                }
            </div>
        </nav>
    </header>
} 