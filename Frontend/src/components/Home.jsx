window.global = window;

import { useContext, useState } from "react";
import { RoomContext } from "../context/RoomContext";
import "./Home.css";

const Home = ({ setIsJoined }) => {

    const { setRoomName, setUsername } = useContext(RoomContext);

    const [mode, setMode] = useState("");
    const [room, setRoom] = useState("");
    const [name, setName] = useState("");

    const handleContinue = () => {

        if (!room.trim() || !name.trim()) {
            alert("Please fill all the fields.");
            return;
        }

        setRoomName(room);
        setUsername(name);

        setIsJoined(true);
    };

    return (

        <div className="home">

            <div className="card">

                <h1>💬 Live Chat</h1>

                <p>
                    Create your own room or join an existing one and start chatting instantly.
                </p>

                {
                    mode === "" && (

                        <>

                            <button
                                className="main-btn create"
                                onClick={() => setMode("create")}
                            >
                                + Create Room
                            </button>

                            <div className="divider">
                                <span>OR</span>
                            </div>

                            <button
                                className="main-btn join"
                                onClick={() => setMode("join")}
                            >
                                Join Existing Room
                            </button>

                        </>

                    )
                }

                {
                    mode !== "" && (

                        <div className="form-container">

                            <div className="input-group">

                                <label>Room Name</label>

                                <input
                                    type="text"
                                    placeholder="e.g. SpringBootInterview"
                                    value={room}
                                    onChange={(e) => setRoom(e.target.value)}
                                />

                            </div>

                            <div className="input-group">

                                <label>Your Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />

                            </div>

                            <button
                                className="join-btn"
                                onClick={handleContinue}
                            >
                                {
                                    mode === "create"
                                        ? "Create Room"
                                        : "Join Room"
                                }
                            </button>

                            <button
                                className="back-btn"
                                onClick={() => {

                                    setMode("");
                                    setRoom("");
                                    setName("");

                                }}
                            >
                                ← Back
                            </button>

                        </div>

                    )
                }

            </div>

        </div>

    );

};

export default Home;