import {
  OverlayScrollbarsComponent,
  type OverlayScrollbarsComponentProps,
} from "overlayscrollbars-react";
import { useId, type CSSProperties, type ReactNode, type Ref } from "react";

interface ScrollbarProps {
  children: ReactNode;
  osRef?: Ref<OverlayScrollbarsComponentProps>;
  showScrollbar?: boolean;
  autoHide?: boolean;
  className?: string;
  handleOsInitialized?: () => void;
  id?: string;
  style?: CSSProperties;
}

function Scrollbar({
  children,
  osRef,
  showScrollbar = true,
  autoHide = false,
  className = "",
  handleOsInitialized,
  id,
  style,
}: ScrollbarProps) {
  const _id = useId();

  return (
    <OverlayScrollbarsComponent
      className={`overlayscrollbars-react ${className}`}
      id={id ?? _id}
      ref={osRef}
      options={{
        scrollbars: {
          theme: "os-theme-dark",
          visibility: showScrollbar ? "visible" : "hidden",
          autoHide: autoHide ? "leave" : "never",
        },
      }}
      events={
        handleOsInitialized ? { initialized: handleOsInitialized } : undefined
      }
      style={style}
      defer
    >
      {children}
    </OverlayScrollbarsComponent>
  );
}

export default Scrollbar;
