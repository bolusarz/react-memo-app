/* eslint-disable react-hooks/refs */
import { memo, useRef } from "react";
import type { User } from "./types";

interface MyComponentProps {
  user: User;
  onClick: () => void;
}

function MyComponent(props: Readonly<MyComponentProps>) {
  const renderCountRef = useRef(0);

  renderCountRef.current += 1;

  const renderCount = renderCountRef.current;

  return (
    <div>
      <p>Memo App</p>
      <p>Render Count: {renderCount} </p>
      <p>{JSON.stringify(props)}</p>
    </div>
  );
}

export const MemoizedApp = memo(MyComponent);
