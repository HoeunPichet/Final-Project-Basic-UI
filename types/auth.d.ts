// types/next-auth.d.ts or types/auth.d.ts

import { DefaultUser } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: DefaultUser & {
            id: string;
            name?: string;
            email?: string;
            role ?: string | null;
            image?: string | null;
            museumId?: string | null;
        };
    }

    interface User extends DefaultUser {
        id: string;
        name?: string;
        email?: string;
        role ?: string | null;
        image?: string | null;
        museumId?: string | null;
    }
}
