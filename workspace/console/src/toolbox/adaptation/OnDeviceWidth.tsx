import { type PropsWithChildren } from "react";

import type { DeviceWidth } from "./types";
import { useDeviceWidth } from "./utilities";

type OnDeviceWidthProps = PropsWithChildren<Partial<Record<DeviceWidth, boolean>>>;

export default function OnDeviceWidth(props: OnDeviceWidthProps) {
    const size = useDeviceWidth();
    if (size === null) return;
    const visible = props[size] === true;
    if (!visible) return null;
    return props.children;
}
