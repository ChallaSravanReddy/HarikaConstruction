"use client";

import dynamic from "next/dynamic";

const ThreeDViewer = dynamic(() => import("@/components/3d/ThreeDViewer"), { ssr: false });

export default function TourClient() {
    return <ThreeDViewer />;
}
