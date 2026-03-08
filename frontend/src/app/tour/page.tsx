import TourClient from "./TourClient";

export const metadata = {
    title: "3D Virtual Tour | Harika Constructions",
    description: "Take an immersive 3D virtual tour of your dream flat. Explore the Living Room, Bedroom, and Kitchen in full 3D.",
};

export default function TourPage() {
    return (
        <main className="min-h-screen pt-20 bg-slate-50">
            {/* Page Header */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="mb-2 inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-600 text-sm font-semibold tracking-wider">
                    INTERACTIVE 3D TOUR
                </div>
                <h1 className="text-4xl font-bold text-slate-900 mt-3 mb-2">
                    Explore Your Dream Flat
                </h1>
                <p className="text-slate-500 max-w-2xl text-base">
                    Navigate through each room in full 3D. Rotate the camera, change wall colors, and get a real feel for the space before you book.
                </p>
            </div>

            {/* 3D Viewer  */}
            <div className="max-w-7xl mx-auto px-6 pb-16">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white" style={{ height: "70vh", display: "flex", flexDirection: "column" }}>
                    <TourClient />
                </div>

                {/* Feature hints */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { icon: "🏠", title: "3 Room Types", desc: "Switch between Living Room, Bedroom, and Kitchen instantly." },
                        { icon: "🎨", title: "Wall Color Customizer", desc: "Preview different wall colors for each room in real time." },
                        { icon: "🖱️", title: "Full 360° Control", desc: "Drag to orbit, scroll to zoom — full interactive camera control." },
                    ].map((f) => (
                        <div key={f.title} className="bg-white border border-slate-200 rounded-xl p-5 flex gap-4 items-start hover:shadow-md transition-shadow">
                            <span className="text-2xl">{f.icon}</span>
                            <div>
                                <h3 className="font-semibold text-slate-900 text-sm">{f.title}</h3>
                                <p className="text-slate-500 text-xs mt-1">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
