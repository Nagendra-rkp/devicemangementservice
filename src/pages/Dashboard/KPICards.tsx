import React, { useEffect, useRef, useState } from "react";
import CardDataStats from "../../components/CardDataStats";
import { useSocketData } from "../../SocketProvider";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import ConnectionStatus from "./ConnectionStatus";

const KPICards: React.FC = () => {
  const { subscribe } = useSocketData();
  const { deviceId } = useParams();
  const queryClient = useQueryClient();
  const data = queryClient.getQueryData(["fetchDevices"]);
  const currentDeviceData = data?.filter(
    (d: any) => d.deviceId === deviceId
  )?.[0];

  const [parameters, setParameters] = useState<any[]>(currentDeviceData?.configurations || []);
  const audioRef = useRef<HTMLAudioElement>(new Audio("/src/public/alaram.wav"));

  useEffect(() => { 
    setParameters(currentDeviceData?.configurations || [])
  },[currentDeviceData])
  
  useEffect(() => {
    const unsubscribe = subscribe((data: any) => {
      const jsonData = typeof data === "string" ? JSON.parse(data) : data;
      setParameters(jsonData?.configurations || []);
      if(jsonData?.configurations?.some((f: any) => f.alarmActive))
        audioRef.current?.play().catch((err) => console.log("Audio blocked:", err));
    });
    return unsubscribe;
  }, [subscribe]);

  return (
    <>
    <div className="grid grid-cols-1">
      <h3 style={{fontSize: '18px', fontWeight: '800'}}>Device Name : {currentDeviceData?.deviceName} <ConnectionStatus /> </h3>
    </div>
    
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-5 2xl:gap-3">
        {parameters?.length === 0 && (<div>Loading...</div>)}
      {parameters.map((item: any, index: number) => (
        <CardDataStats
          key={index}
          parameterName={item.parameterType}
          showBell={item.alarmActive}
          className={item.alarmActive ? "alert-card" : ""}
          title=""
          total={`${item.value || 0} ${item.unit}`}
          rate="0.43%"
          levelUp
        />
      ))}
    </div>
    </>
  );
};

export default KPICards;