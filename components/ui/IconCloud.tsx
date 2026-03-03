"use client";
import React from "react";
import {
  Cloud,
  fetchSimpleIcons,
  ICloud,
  renderSimpleIcon,
} from "react-icon-cloud";

const cloudProps: Omit<ICloud, "children"> = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      paddingTop: 40,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

export const IconCloud = ({ iconSlugs }: { iconSlugs: string[] }) => {
  const [data, setData] = React.useState<any>(null);

  React.useEffect(() => {
    fetchSimpleIcons({ slugs: iconSlugs }).then(setData);
  }, [iconSlugs]);

  const renderedIcons = React.useMemo(() => {
    if (!data) return null;
    return Object.values(data.simpleIcons).map((icon: any) =>
      renderSimpleIcon({
        icon,
        // bgBlur: 1,
        size: 42, 
        minContrastRatio: 2,
        fallbackHex: "#10b981",
        aProps: {
          onClick: (e: any) => e.preventDefault(),
        },
      }),
    );
  }, [data]);

  return <Cloud {...cloudProps}>{renderedIcons}</Cloud>;
};
