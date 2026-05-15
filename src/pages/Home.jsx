import React from "react";
import TextUtils from "../components/Textutils";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  return (
    <>
      <TextUtils text={text} setText={setText} />
    </>
  );
}
