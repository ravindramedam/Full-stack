import { createContext, useState } from "react";

export const AzureContext = createContext();

export default function AzureProvider({ children }) {

    const [azureData, setAzureData] = useState({});

    return (
        <AzureContext.Provider
            value={{
                azureData,
                setAzureData
            }}
        >
            {children}
        </AzureContext.Provider>
    );
}