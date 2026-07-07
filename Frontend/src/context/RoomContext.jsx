import { createContext, useState } from "react";

export const RoomContext = createContext();

export const RoomProvider = ({ children }) => {

    const [roomName, setRoomName] = useState("");
    const [username, setUsername] = useState("");

    return (
        <RoomContext.Provider
            value={{
                roomName,
                setRoomName,
                username,
                setUsername
            }}
        >
            {children}
        </RoomContext.Provider>
    );
};