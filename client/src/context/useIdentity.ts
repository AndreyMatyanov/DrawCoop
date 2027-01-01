import { useContext } from "react";
import { IdentityContext, type IdentityContextValue } from "./identityContext";

export function useIdentity(): IdentityContextValue {
    const context = useContext(IdentityContext);
    if (context === null){
        throw new Error('useIdentity must be used within an IdentityProvider')
    }
    return context;
}