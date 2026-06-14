import React, { useContext, useEffect, useState } from 'react';
import UserContext from '../context/context';
import socket from '../Socket';

function User() {
    const [inputname, setInputName] = useState("");
    const { setName } = useContext(UserContext);

    const handleClick = () => {
        if (!inputname.trim()) return;

        setName(inputname);

        socket.emit("join_chat", {
            username: inputname
        });

        setInputName("");
    };

    useEffect(() => {
        const handleUserJoined = (data) => {
            console.log(data);
        };

        const handleUserLeft = (data) => {
            console.log(data);
        };

        socket.on("user_joined", handleUserJoined);
        socket.on("user_left", handleUserLeft);

        return () => {
            socket.off("user_joined", handleUserJoined);
            socket.off("user_left", handleUserLeft);
        };
    }, []);

    return (
        <div className="flex flex-col justify-center items-center h-screen bg-blue-300">
            <h1 className="p-8 font-black text-3xl">
                Group Chat
            </h1>
  
            <div className="flex flex-col gap-4 w-96 p-8 bg-white rounded-2xl shadow-lg">
                <input
                    type="text"
                    placeholder="Enter your Name"
                    value={inputname}
                    onChange={(e) => setInputName(e.target.value)}
                    className="border p-2 rounded"
                />

                <button
                    onClick={handleClick}
                    className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Join
                </button>
            </div>
        </div>
    );
}

export default User;