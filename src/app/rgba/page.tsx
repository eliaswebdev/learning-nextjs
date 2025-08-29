"use client";
import { useState } from "react";
import { rgbaToHex } from "./helpers/rgbaToHex";

export default function RgbaPage() {
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);
  const [alpha, setAlpha] = useState(1);

  return (
    <div>
      <div className="flex flex-col gap-4 justify-center items-center">
        <h1>RGBA Color Picker</h1>
        <p>Select a color:</p>
        <div
          className="w-50 h-50"
          style={{
            backgroundColor: `rgba(${red}, ${green}, ${blue}, ${alpha})`,
          }}
        ></div>
        <p>{rgbaToHex(`rgba(${red}, ${green}, ${blue}, ${alpha})`).hex}</p>
        <div className="flex flex-row gap-3">
          <label htmlFor="red">Red</label>
          <input
            type="range"
            id="red"
            min="0"
            max="255"
            value={red}
            onChange={(e) => setRed(Number(e.target.value))}
          />
          <span id="red-value">{red}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="green">Green</label>
          <input
            type="range"
            id="green"
            min="0"
            max="255"
            value={green}
            onChange={(e) => setGreen(Number(e.target.value))}
          />
          <span id="green-value">{green}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="blue">Blue</label>
          <input
            type="range"
            id="blue"
            min="0"
            max="255"
            value={blue}
            onChange={(e) => setBlue(Number(e.target.value))}
          />
          <span id="blue-value">{blue}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="alpha">Alpha</label>
          <input
            type="range"
            id="alpha"
            min="0"
            max="1"
            step="0.1"
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
          />
          <span id="alpha-value">{alpha}</span>
        </div>
      </div>
    </div>
  );
}
