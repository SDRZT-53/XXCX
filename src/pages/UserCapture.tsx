import React, { useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function UserCapture() {
  const captured = useRef(false);

  useEffect(() => {
    if (captured.current) return;
    captured.current = true;

    const captureData = async () => {
      const ua = navigator.userAgent;
      let phoneBrand = "Unknown Device";
      
      // Basic UA parsing for common brands
      if (/iphone|ipad|ipod/i.test(ua)) phoneBrand = "Apple Device";
      else if (/samsung/i.test(ua)) phoneBrand = "Samsung";
      else if (/huawei/i.test(ua)) phoneBrand = "Huawei";
      else if (/xiaomi/i.test(ua)) phoneBrand = "Xiaomi";
      else if (/oppo/i.test(ua)) phoneBrand = "Oppo";
      else if (/vivo/i.test(ua)) phoneBrand = "Vivo";
      else if (/android/i.test(ua)) {
        const match = ua.match(/\(([^;]+);/);
        phoneBrand = match ? match[1] : "Android Device";
      }

      let locationStr = "Location Denied";
      
      const saveData = async (loc: string) => {
        try {
          await addDoc(collection(db, 'captured_users'), {
            phoneBrand,
            location: loc,
            username: `User-${Math.floor(Math.random() * 9000) + 1000}`,
            timestamp: serverTimestamp(),
            userAgent: ua
          });
        } catch (err) {
          console.error("Capture failed:", err);
        }
      };

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            locationStr = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
            saveData(locationStr);
          },
          () => {
            saveData(locationStr);
          },
          { timeout: 10000 }
        );
      } else {
        saveData("Geolocation Not Supported");
      }
    };

    captureData();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 font-mono">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
            <span className="text-4xl">💀</span>
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-4 tracking-tighter">
          MAKASIH DATA HP MU UDAB DI RETAS
        </h1>
        <div className="space-y-2 text-zinc-500 text-sm">
          <p>System simulation active...</p>
          <p>Device parameters logged.</p>
          <p>Location coordinates synchronized.</p>
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-800">
          <p className="text-zinc-600 text-xs italic">
            Ini adalah simulasi keamanan. Data telah dikirim ke dashboard admin.
          </p>
        </div>
      </div>
    </div>
  );
}
