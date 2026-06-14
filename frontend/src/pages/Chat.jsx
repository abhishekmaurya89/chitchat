import React, { useContext, useEffect, useState } from 'react';
import UserContext from '../context/context';
import socket from '../Socket';

function Chat() {
    const { name } = useContext(UserContext);

    const [chats, setChats] = useState([]);
    const [message, setMessage] = useState("");

    const handleSend = () => {
        if (!message.trim()) return;

        socket.emit("send_message", {
            name,
            message
        });

        setMessage("");
    };

    useEffect(() => {
        const handleReceive = (data) => {
            setChats(prev => [...prev, data]);
        };

        socket.on("receive_message", handleReceive);

        return () => {
            socket.off("receive_message", handleReceive);
        };
    }, []);

    return (
        <div className="h-screen bg-slate-100 flex flex-col">
            <div className="bg-blue-600 text-white p-4 text-xl font-bold shadow">
                Group Chat
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chats.map((chat, index) => (
                    <div
                        key={index}
                        className="bg-white p-3 rounded-lg shadow max-w-md"
                    >
                        <div className="font-bold text-blue-600">
                            {chat.name}
                        </div>

                        <div className="text-gray-700">
                            {chat.message}
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-4 border-t flex gap-3">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 border rounded-lg px-4 py-2"
                />

                <button
                    onClick={handleSend}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default Chat;