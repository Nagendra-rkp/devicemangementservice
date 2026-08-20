import { createContext, useContext, useRef, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

const SocketContext = createContext<any>(null);

export function SocketProvider({ children }: any) {
  const { deviceId } = useParams();
  const prevDeviceId = useRef<any>("");

  const queryClient = useQueryClient();
  const data = queryClient.getQueryData(["fetchDevices"]);

  const currentDeviceData = data?.filter(
    (d: any) => d.deviceId === deviceId
  )?.[0];

  const messageRef = useRef(currentDeviceData);
  const listenersRef = useRef<Function[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<any>(null);

  const retryCountRef = useRef(0);
  const reconnectTimeoutRef = useRef<any>(null);

  const connect = () => {
    ws.current = new WebSocket("ws://localhost:8080/ws");

    ws.current.onopen = () => {
      console.log("✅ WebSocket Connected");

      setIsConnected(true);
      retryCountRef.current = 0;

      ws.current.send(
        `{"action":"subscribe","deviceId":"${deviceId}"}`
      );

      prevDeviceId.current = deviceId;
    };

    ws.current.onmessage = (event: any) => {
      messageRef.current = JSON.parse(event.data);

      listenersRef.current.forEach((cb) => cb(event.data));
    };

    ws.current.onclose = () => {
      console.log("❌ WebSocket Closed");

      setIsConnected(false);

      const retryDelay = Math.min(
        1000 * Math.pow(2, retryCountRef.current),
        30000
      );

      reconnectTimeoutRef.current = setTimeout(() => {
        retryCountRef.current += 1;

        console.log(
          `🔄 Reconnecting... Attempt ${retryCountRef.current}`
        );

        connect();
      }, retryDelay);
    };

    ws.current.onerror = (err: any) => {
      console.log("⚠️ WebSocket Error", err);

      setIsConnected(false);

      ws.current?.close();
    };
  };

  useEffect(() => {
    connect();

    return () => {
      clearTimeout(reconnectTimeoutRef.current);

      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (isConnected && ws.current) {
      ws.current.send(
        `{"action":"unsubscribe","deviceId":"${prevDeviceId.current}"}`
      );

      ws.current.send(
        `{"action":"subscribe","deviceId":"${deviceId}"}`
      );

      prevDeviceId.current = deviceId;
    }
  }, [deviceId]);

  const subscribe = (callback: Function) => {
    listenersRef.current.push(callback);

    return () => {
      listenersRef.current = listenersRef.current.filter(
        (item) => item !== callback
      );
    };
  };

  return (
    <SocketContext.Provider
      value={{
        socketDataRef: messageRef,
        subscribe,
        isConnected: isConnected,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export const useSocketData = () => useContext(SocketContext);