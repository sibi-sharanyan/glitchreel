import { supabase } from "@/main";
import { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";
import LoadingIndicator from "./LoadingIndicator";


const AuthContext = createContext<{
    user: User | null;
}>({
    user: null
})

export const useAuth = () => {
    return useContext(AuthContext);
};

const AuthProvider = ({ children }: {
    children: React.ReactNode;
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, session) => {

                supabase.auth.getUser().then(({ data: user }) => {
                    setSession(session);
                    setUser(user.user || null);
                    setLoading(false);
                });

            }
        );
        return () => {
            listener?.subscription.unsubscribe();
        };
    }, []);


    return (
        <AuthContext.Provider value={{ user }}>
            {!loading ? children : <LoadingIndicator />}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
