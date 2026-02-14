import SocialLinks from "./SocialLinks";
import Link from "next/link";

export default function ProfileCard() {
    return (
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-md w-full text-center border border-gray-100 mx-4">
            {/* Header Section */}
            <div className="space-y-2 mb-6">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                    Germain
                    <br />
                    Bastias
                </h1>
                <h2 className="text-lg md:text-xl font-medium text-gray-500">
                    Ingeniero Civil Informático
                </h2>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-8 leading-relaxed">
                Aquí encontrarás cómo contactarme y
                <br />
                conocer mi trayectoria.
            </p>

            {/* Social Links */}
            <SocialLinks />

            {/* Footer Link */}
            <div className="mt-10">
                <Link
                    href="/cv"
                    className="inline-flex items-center text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors group"
                >
                    Sobre mí (Curriculum)
                    <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </Link>
            </div>
        </div>
    );
}
