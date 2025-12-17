import React, { useEffect, useState } from "react";

const AFRICAN_COUNTRIES = [
  { code: "CM", name: "Cameroon", dial: "+237", maxLocal: 9 },
  { code: "NG", name: "Nigeria", dial: "+234", maxLocal: 10 },
  { code: "ZA", name: "South Africa", dial: "+27", maxLocal: 9 },
  { code: "KE", name: "Kenya", dial: "+254", maxLocal: 9 },
  { code: "UG", name: "Uganda", dial: "+256", maxLocal: 9 },
  { code: "TZ", name: "Tanzania", dial: "+255", maxLocal: 9 },
  { code: "GH", name: "Ghana", dial: "+233", maxLocal: 9 },
  { code: "CI", name: "Cote d'Ivoire", dial: "+225", maxLocal: 8 },
  { code: "SN", name: "Senegal", dial: "+221", maxLocal: 9 },
  { code: "MA", name: "Morocco", dial: "+212", maxLocal: 9 },
  { code: "EG", name: "Egypt", dial: "+20", maxLocal: 10 },
  { code: "DZ", name: "Algeria", dial: "+213", maxLocal: 9 },
  { code: "TN", name: "Tunisia", dial: "+216", maxLocal: 8 },
  { code: "SD", name: "Sudan", dial: "+249", maxLocal: 9 },
  { code: "ET", name: "Ethiopia", dial: "+251", maxLocal: 9 },
  { code: "MZ", name: "Mozambique", dial: "+258", maxLocal: 9 },
  { code: "AO", name: "Angola", dial: "+244", maxLocal: 9 },
  { code: "ZW", name: "Zimbabwe", dial: "+263", maxLocal: 9 },
  { code: "BW", name: "Botswana", dial: "+267", maxLocal: 7 },
  { code: "NA", name: "Namibia", dial: "+264", maxLocal: 7 },
  { code: "RW", name: "Rwanda", dial: "+250", maxLocal: 9 },
  { code: "MW", name: "Malawi", dial: "+265", maxLocal: 7 },
  { code: "SL", name: "Sierra Leone", dial: "+232", maxLocal: 7 },
  { code: "LR", name: "Liberia", dial: "+231", maxLocal: 7 },
  { code: "CD", name: "DR Congo", dial: "+243", maxLocal: 9 },
  { code: "CG", name: "Congo", dial: "+242", maxLocal: 9 },
  { code: "BF", name: "Burkina Faso", dial: "+226", maxLocal: 8 },
  { code: "NE", name: "Niger", dial: "+227", maxLocal: 8 },
  { code: "ML", name: "Mali", dial: "+223", maxLocal: 8 },
  { code: "TD", name: "Chad", dial: "+235", maxLocal: 8 },
];

const EnterInput = ({
  placeHolder,
  label = "",
  value,
  setValue,
  type = "text",
  required = false,
  autoComplete,
  maxLength = 100,
  minLength = 0,
  max = 1000000000,
}) => {
  const labelArray = [...label.replace(/\s/g, "")];
  labelArray.pop();
  const id = labelArray.join("").toLowerCase();

  // Phone-specific state
  const [dial, setDial] = useState(AFRICAN_COUNTRIES[0].dial);
  const [local, setLocal] = useState("");

  // If the incoming value is an E.164 number, try to split into dial + local
  useEffect(() => {
    if (type !== "phone") return;
    if (!value) {
      setLocal("");
      setDial(AFRICAN_COUNTRIES[0].dial);
      return;
    }
    // Try to match one of the dial codes
    const match = AFRICAN_COUNTRIES.find((c) => value.startsWith(c.dial));
    if (match) {
      setDial(match.dial);
      setLocal(value.slice(match.dial.length));
    } else if (value.startsWith("+")) {
      // Unknown dial code, keep whole as local
      setDial("+");
      setLocal(value.replace(/\D/g, ""));
    } else {
      setLocal(value);
    }
  }, [value, type]);

  // current country limits (override maxLength when type === 'phone')
  const currentCountry = AFRICAN_COUNTRIES.find((c) => c.dial === dial) || {};
  const currentMaxLocal = currentCountry.maxLocal || maxLength;

  const handleLocalChange = (v) => {
    // accept digits and + for paste detection
    let cleaned = v.replace(/[^0-9+]/g, "");

    // normalized digits for detection (strip leading + if present)
    const cleanedDigits = cleaned.replace(/^\+/, "");

    // If user pasted a full number including a country code, detect which one
    const matched = AFRICAN_COUNTRIES.find((c) =>
      cleanedDigits.startsWith(c.dial.replace("+", ""))
    );
    if (matched) {
      const dialDigits = matched.dial.replace("+", "");
      const localPart = cleanedDigits.slice(dialDigits.length);
      const maxLocal = matched.maxLocal || maxLength;
      const truncated = localPart.slice(0, maxLocal);
      setDial(matched.dial);
      setLocal(truncated);
      setValue(matched.dial + truncated);
      return;
    }

    // If the user typed or autofilled the current dial at the start of the field, strip it
    const currentDialDigits = dial.replace("+", "");
    let localDigits = cleanedDigits;
    if (cleanedDigits.startsWith(currentDialDigits)) {
      localDigits = cleanedDigits.slice(currentDialDigits.length);
    }

    // enforce max local length for selected country
    const current = AFRICAN_COUNTRIES.find((c) => c.dial === dial) || {};
    const maxLocal = current.maxLocal || maxLength;
    const localTruncated = localDigits.slice(0, maxLocal);

    setLocal(localTruncated);
    setValue(dial + localTruncated);
  };

  const handleDialChange = (d) => {
    setDial(d);
    // ensure local does not exceed new dial's max length
    const current = AFRICAN_COUNTRIES.find((c) => c.dial === d) || {};
    const maxLocal = current.maxLocal || maxLength;
    const truncated = local.slice(0, maxLocal);
    setLocal(truncated);
    setValue(d + truncated);
  };

  if (type === "phone") {
    return (
      <div className="w-full">
        <label
          htmlFor={id}
          className=" w-full flex text-sm font-medium  mb-1 justify-between"
        >
          <div>
            {label}
            {required && <span className="text-red-700 ml-1">*</span>}
          </div>
          <div className="flex items-end justify-end">
            {local.length > 0 && `(${local.length}/${currentMaxLocal})`}
          </div>
        </label>

        <div className="flex flex-col gap-2">
          <select
            value={dial}
            onChange={(e) => handleDialChange(e.target.value)}
            className="p-3 rounded-lg bg-neutral-800 text-white border focus:outline-none "
          >
            {AFRICAN_COUNTRIES.map((c) => (
              <option key={c.code} value={c.dial}>
                {c.name} ({c.dial})
              </option>
            ))}
          </select>

          <input
            id={id}
            type="tel"
            value={local}
            onChange={(e) => handleLocalChange(e.target.value)}
            placeholder={placeHolder || "Phone number"}
            required={required}
            autoComplete={autoComplete}
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition w-full"
            maxLength={currentMaxLocal}
            minLength={minLength}
            inputMode="tel"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className=" w-full flex text-sm font-medium  mb-1 justify-between"
      >
        <div>
          {label}
          {required && <span className="text-red-700 ml-1">*</span>}{" "}
        </div>
        <div className="flex items-end justify-end">
          {maxLength && `(${value?.length || 0}/${maxLength})`}
        </div>
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeHolder}
        required={required}
        autoComplete={autoComplete}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                   transition"
        maxLength={maxLength}
        minLength={minLength}
        max={max}
      />
    </div>
  );
};

export default EnterInput;
