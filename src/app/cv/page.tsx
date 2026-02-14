import { Download, MapPin, Briefcase, GraduationCap, Code2, ShieldAlert, Cpu } from "lucide-react";
import Link from "next/link";

export default function CVPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-5xl mx-auto">
                {/* Header & Download */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Germain Bastias</h1>
                        <h2 className="text-xl text-blue-600 font-medium mt-1">Ingeniero Civil Informático</h2>
                        <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
                            <MapPin size={16} />
                            <span>Santiago, Chile</span>
                        </div>
                    </div>
                    <a
                        href="/CV_Germain_Bastias.pdf"
                        download
                        className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
                    >
                        <Download size={20} />
                        <span className="font-medium">Descargar PDF</span>
                    </a>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

                    {/* LEFT COLUMN (Main Content) - Span 8 */}
                    <div className="md:col-span-8 space-y-12">

                        {/* Summary */}
                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                                Perfil Profesional
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Ingeniero Civil Informático con un fuerte enfoque en <span className="font-semibold text-gray-800">Ciberseguridad, Red Teaming y Cloud</span>.
                                Me destaco por mi capacidad para resolver problemas complejos y mi autogestión eficaz.
                                Busco aplicar mis conocimientos en entornos desafiantes que requieran innovación y seguridad robusta.
                            </p>
                        </section>

                        {/* Experience */}
                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Briefcase className="text-blue-600" />
                                Experiencia Laboral
                            </h3>

                            <div className="relative border-l-2 border-blue-100 pl-8 ml-2 space-y-8">
                                <div className="relative">
                                    <span className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-sm"></span>
                                    <h4 className="text-xl font-bold text-gray-900">SEK Security Ecosystem Knowledge</h4>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-500 mb-3">
                                        <span className="font-medium text-blue-600">Ingeniero en Ciberseguridad (Práctica)</span>
                                        <span className="hidden sm:inline">•</span>
                                        <span>Oct 2025 - Ene 2026</span>
                                    </div>
                                    <ul className="space-y-2 text-gray-600 list-disc list-inside marker:text-blue-500">
                                        <li>Implementación de laboratorios de <span className="font-semibold text-gray-800">Red Teaming en AWS</span>.</li>
                                        <li>Despliegue de Active Directory (Bosques/Dominios) para simulaciones avanzadas de ataques (Golden Ticket, AD CS).</li>
                                        <li>Refactorización de IaC con <span className="font-semibold text-gray-800">Terraform y Ansible</span>, reduciendo el tiempo de despliegue a solo 23 minutos.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Projects */}
                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Code2 className="text-blue-600" />
                                Proyectos Destacados
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                {/* Project 1 */}
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                        <ShieldAlert size={20} />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">MedTime</h4>
                                    <p className="text-gray-600 text-sm mb-4">
                                        Aplicación móvil de gestión médica integral.
                                    </p>
                                    <div className="flex flex-wrap gap-2 text-xs">
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md">React Native</span>
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md">Supabase</span>
                                    </div>
                                </div>

                                {/* Project 2 */}
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4">
                                        <Cpu size={20} />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">Monitor Biométrico IoT</h4>
                                    <p className="text-gray-600 text-sm mb-4">
                                        Dispositivo basado en hardware para monitoreo cardíaco en tiempo real.
                                    </p>
                                    <div className="flex flex-wrap gap-2 text-xs">
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md">Arduino</span>
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md">C++</span>
                                    </div>
                                </div>

                            </div>
                        </section>

                    </div>

                    {/* RIGHT COLUMN (Sidebar) - Span 4 */}
                    <div className="md:col-span-4 space-y-8">

                        {/* Skills */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <GraduationCap className="text-blue-600" />
                                Habilidades
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {["AWS", "Terraform", "Ansible", "Python", "Active Directory Security", "Red Teaming", "React Native", "Docker", "Git"].map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg border border-blue-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Back to Home */}
                        <div className="text-center md:text-left">
                            <Link href="/" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">
                                ← Volver al Inicio
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
