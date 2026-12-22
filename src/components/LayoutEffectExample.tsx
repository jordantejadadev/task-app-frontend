import { useLayoutEffect, useRef, useState } from "react";

function LayoutEffectExample() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (boxRef.current) {
      const elementHeight = boxRef.current.getBoundingClientRect().height;
      setHeight(elementHeight);
    }
  }, []);

  return (
    <div className="space-y-4">
      <div ref={boxRef} className="bg-blue-100 p-6 rounded-lg">
        <h2 className="font-bold">Ejemplo de useLayoutEffect</h2>
        <p>Estamos midiendo la altura de este elemento.</p>
      </div>

      <p>Altura del elemento: {height}px</p>
    </div>
  );
}

export default LayoutEffectExample;
