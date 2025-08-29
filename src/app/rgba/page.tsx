"use client";
import { useState } from "react";
import { rgbaToHex } from "./helpers/rgbaToHex";
import { Slider } from "../components/ui/slider";

export default function RgbaPage() {
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);
  const [alpha, setAlpha] = useState(1);

  return (
    <div>
      <div className="flex flex-col gap-4 justify-center items-center py-5">
        <h1 className="font-bold text-2xl">RGBA Color Picker</h1>
        <div
          className="w-50 h-50"
          style={{
            backgroundColor: `rgba(${red}, ${green}, ${blue}, ${alpha})`,
          }}
        ></div>
        <p>{rgbaToHex(`rgba(${red}, ${green}, ${blue}, ${alpha})`).hex}</p>
        <div className="flex flex-row gap-3">
          <label htmlFor="red">Red</label>
          <Slider
            id="red"
            name="red"
            min={0}
            max={255}
            value={[red]}
            onValueChange={(value) => setRed(value[0])}
            className="w-30"
          />
          <span id="red-value">{red}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="green">Green</label>
          <Slider
            id="green"
            name="green"
            min={0}
            max={255}
            value={[green]}
            onValueChange={(value) => setGreen(value[0])}
            className="w-30"
          />
          <span id="green-value">{green}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="blue">Blue</label>
          <Slider
            id="blue"
            name="blue"
            min={0}
            max={255}
            value={[blue]}
            onValueChange={(value) => setBlue(value[0])}
            className="w-30"
          />
          <span id="blue-value">{blue}</span>
        </div>
        <div className="flex flex-row gap-3">
          <label htmlFor="alpha">Alpha</label>
          <Slider
            id="alpha"
            name="alpha"
            min={0}
            max={1}
            step={0.1}
            value={[alpha]}
            onValueChange={(value) => setAlpha(value[0])}
            className="w-30"
          />
          <span id="alpha-value">{alpha}</span>
        </div>
      </div>
    </div>
  );
}
