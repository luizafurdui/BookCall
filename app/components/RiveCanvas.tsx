"use client";

import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

type AlignmentName =
  | "center"
  | "topCenter"
  | "bottomCenter"
  | "centerLeft"
  | "centerRight"
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomRight";

const alignmentMap: Record<AlignmentName, Alignment> = {
  center: Alignment.Center,
  topCenter: Alignment.TopCenter,
  bottomCenter: Alignment.BottomCenter,
  centerLeft: Alignment.CenterLeft,
  centerRight: Alignment.CenterRight,
  topLeft: Alignment.TopLeft,
  topRight: Alignment.TopRight,
  bottomLeft: Alignment.BottomLeft,
  bottomRight: Alignment.BottomRight,
};

type FitName = "contain" | "cover" | "fill" | "fitWidth" | "fitHeight" | "none" | "scaleDown";

const fitMap: Record<FitName, Fit> = {
  contain: Fit.Contain,
  cover: Fit.Cover,
  fill: Fit.Fill,
  fitWidth: Fit.FitWidth,
  fitHeight: Fit.FitHeight,
  none: Fit.None,
  scaleDown: Fit.ScaleDown,
};

type Props = {
  src: string;
  artboard?: string;
  stateMachines?: string | string[];
  animations?: string | string[];
  className?: string;
  alignment?: AlignmentName;
  fit?: FitName;
  autoBind?: boolean;
};

export default function RiveCanvas({
  src,
  artboard,
  stateMachines,
  animations,
  className,
  alignment = "center",
  fit = "contain",
  autoBind = false,
}: Props) {
  const { RiveComponent } = useRive({
    src,
    artboard,
    stateMachines,
    animations,
    autoplay: true,
    autoBind,
    layout: new Layout({
      fit: fitMap[fit],
      alignment: alignmentMap[alignment],
    }),
  });

  return <RiveComponent className={className} />;
}
