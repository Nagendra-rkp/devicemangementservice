import { useEffect, useRef, useState } from "react";

export default function WebSocketTest() {
  const [status, setStatus] = useState("Disconnected");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const wsRef = useRef(null);

  const connect = () => {
    const ws = new WebSocket("ws://localhost:8080/ws");

    ws.onopen = () => {
      setStatus("Connected");
      console.log("Connected");
    };

    ws.onmessage = (event) => {
      socketDataRef.current = JSON.parse(event.data);
    };

    ws.onclose = () => {
      setStatus("Disconnected");
      console.log("Disconnected");
    };

    ws.onerror = (error) => {
      console.error("WebSocket Error", error);
    };

    wsRef.current = ws;
  };

  const disconnect = () => {
    wsRef.current?.close();
  };

  const sendMessage = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(message);
      setMessage("");
    }
  };

  useEffect(() => {
    return () => {
      wsRef.current?.close();
    };
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">WebSocket Test</h1>

      <div className="mb-4">
        <span
          className={`font-semibold ${
            status === "Connected" ? "text-green-500" : "text-red-500"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="flex gap-3 mb-4">
        <button
          onClick={connect}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Connect
        </button>

        <button
          onClick={disconnect}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Disconnect
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter message"
          className="border p-2 flex-1 rounded"
        />

        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Send
        </button>
      </div>

      <div className="border rounded p-4 h-80 overflow-auto">
        {messages.map((msg, index) => (
          <div key={index} className="mb-2 p-2 bg-gray-100 rounded">
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}