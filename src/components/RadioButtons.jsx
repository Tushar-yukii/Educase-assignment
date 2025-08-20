import React, { useState } from "react";

export default function RadioButtons() {
  const [selected, setSelected] = useState("");

  return (
    <div className="flex gap-4 p-4">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="choice"
          value="yes"
          checked={selected === "yes"}
          onChange={(e) => setSelected(e.target.value)}
        />
        Yes
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="choice"
          value="no"
          checked={selected === "no"}
          onChange={(e) => setSelected(e.target.value)}
        />
        No
      </label>
    </div>
  );
}
