import Image from "next/image";
import profile from "@/public/profile_copy.jpg";
import computer from "@/public/computer.jpg";

export default function About() {
    return (
        <div>
            <section className="w-[calc(100%-2.5rem)] md:w-[calc(100%-5rem)] max-w-360 mx-auto flex flex-col gap-6 md:flex-row my-6 md:my-10">
                <div className="flex flex-col gap-2">
                    <p className="uppercase text-black bg-[#00F0FF] self-start px-2 py-1 md:tracking-wider font-mono text-xs border">Current Status: Available For Work</p>
                    <h1 className="uppercase text-5xl md:text-7xl font-sora font-bold tracking-tight">Senior Software Engineer / Full <span className="text-[#9e8b8b]">Stack Developer.</span></h1>
                </div>
                <p className="font-inter text-[#737373] md:self-end">Based in Hyderabad, India, engineering high-performance financial systems and LLM-integrated platforms with a focus on technical precision, scalability, and human utility.</p>
            </section>
            <section className="w-[calc(100%-2.5rem)] md:w-[calc(100%-5rem)] max-w-360 mx-auto grid md:grid-cols-12 gap-5">
                <div className="md:col-span-7 border-3 p-5 md:p-10 flex flex-col md:flex-row gap-5">
                    <p className="text-xs font-mono uppercase text-[#737373]">// Design Philosophy</p>
                    <div className="text-4xl font-bold font-sora">
                        <h2>Raw Logic.</h2>
                        <h2>Intentional Engineering.</h2>
                    </div>
                    <p className="font-inter">I believe that great software doesn't hide behind abstraction or technical debt. My work is rooted in Engineering Honesty—a methodology that prioritizes high-performance full-stack architecture and robust, scalable code.</p>
                    <p className="font-inter text-[#737373]">Every line of code must serve a purpose. If it doesn't solve a problem or optimize a function, it shouldn't exist. This engineering approach ensures products are not just functional, but resilient, scalable, and highly maintainable.</p>
                    <div className="flex flex-wrap gap-2 uppercase font-sora">
                        <div className="border-2 p-5 flex flex-col gap-2 justify-center items-center">
                            <p className="font-bold text-xl">01</p>
                            <p className="font-mono text-[#737373] text-sm">Honesty</p>
                        </div>
                        <div className="border-2 p-5 flex flex-col gap-2 justify-center items-center">
                            <p className="font-bold text-xl">02</p>
                            <p className="font-mono text-[#737373] text-sm">Clarity</p>
                        </div>
                        <div className="border-2 p-5 flex flex-col gap-2 justify-center items-center">
                            <p className="font-bold text-xl">03</p>
                            <p className="font-mono text-[#737373] text-sm">System</p>
                        </div>
                    </div>
                </div>
                <div>
                    <Image className="profile-shadow border-3 border-black" src={profile} alt="My profile image" width={500} height={500}></Image>
                </div>
            </section>
            <section className="w-[calc(100%-2.5rem)] md:w-[calc(100%-5rem)] max-w-360 mx-auto my-10 md:my-20">
                <h1 className="text-xs font-mono uppercase text-[#737373]">- The Capabilities -</h1>
                <div className="grid md:grid-cols-3 gap-5 mt-5">
                    <div className="border-3 border-black p-7 bg-[#F0F1F1] flex flex-col gap-4">
                        <span className="material-symbols-outlined text-3xl!">architecture</span>
                        <h2 className="font-bold font-sora text-xl">Full Stack Engineering</h2>
                        <p className="font-inter">End-to-end application development focusing on performance, security, and seamless user experience.</p>
                    </div>
                    <div className="border-3 border-black p-7 bg-black text-white flex flex-col gap-4">
                        <span className="material-symbols-outlined text-3xl!">grid_view</span>
                        <h2 className="font-bold font-sora text-xl">Design Systems</h2>
                        <p className="font-inter">Building robust, scalable component libraries and APIs that empower teams to ship high-quality features at speed.</p>
                    </div>
                    <div className="border-3 border-black p-7 flex flex-col gap-4">
                        <h2 className="text-xs font-mono uppercase text-[#737373]">Technical Toolkit</h2>
                        {/* List of tools and technologies used */}
                        <div className="flex flex-col gap-4 uppercase">
                            <div className="flex justify-between border-b-2 border-[#ececec] py-4">
                                <p className="font-inter font-semibold">Next.js</p>
                                <p className="font-mono text-xs self-end">App Router</p>
                            </div>
                            <div className="flex justify-between border-b-2 border-[#ececec] py-4">
                                <p className="font-inter font-semibold">React</p>
                                <p className="font-mono text-xs self-end">Hooks & Patterns</p>
                            </div>
                            <div className="flex justify-between border-b-2 border-[#ececec] py-4">
                                <p className="font-inter font-semibold">Tailwind CSS</p>
                                <p className="font-mono text-xs self-end">Utility-First</p>
                            </div>
                            <div className="flex justify-between border-b-2 border-[#ececec] py-4">
                                <p className="font-inter font-semibold">TypeScript</p>
                                <p className="font-mono text-xs self-end">Type Safety</p>
                            </div>
                            <div className="flex justify-between border-b-2 border-[#ececec] py-4">
                                <p className="font-inter font-semibold">Node.js</p>
                                <p className="font-mono text-xs self-end">Server-Side Logic</p>
                            </div>
                        </div>
                        <p className="p-8 border-2 border-[#737373] bg-[#F0F1F1] font-mono text-xs mt-8">My stack is chosen for its performance, maintainability, and structural honesty. I build with code that reflects the design intent precisely.</p>
                    </div>
                    <div>
                        <Image className="border-3 border-black" src={computer} alt="Computer" width={500} height={500}></Image>
                    </div>
                    <div className="border-3 border-black p-7 bg-[#00F0FF] flex flex-col gap-4">
                        <span className="material-symbols-outlined text-3xl!">view_in_ar</span>
                        <h2 className="font-bold font-sora uppercase text-xl">Motion & Prototyping</h2>
                        <p className="font-inter">Crafting linear, snappy interactions that provide tactile feedback without unnecessary fluff.</p>
                    </div>
                </div>
            </section>
            <section className="w-[calc(100%-2.5rem)] md:w-[calc(100%-5rem)] max-w-360 mx-auto my-10 md:my-20 flex flex-col md:flex-row gap-10">
                <div className="flex flex-col gap-7">
                    <h1 className="text-4xl font-sora font-semibold">Ready to build the next standard?</h1>
                    <p className="text-[#737373] font-inter">I am currently accepting select opportunities for Q3/Q4 2024. If you value precision, speed, and a strong point of view, let's connect.</p>
                    <div className="flex gap-3 flex-wrap">
                        <button className="bg-black text-white py-5 px-10 flex uppercase gap-4 text-xs items-center font-mono">Start a conversation<span className="material-symbols-outlined">arrow_forward</span></button>
                        <button className="border-2 border-[#737373] py-5 px-10 flex uppercase gap-4 text-xs items-center font-mono">Download Portfolio (PDF)</button>
                    </div>
                </div>
                <div className="flex flex-col gap-7">
                    <div className="flex flex-col gap-3">
                        <h3 className="font-bold font-mono uppercase text-xs text-[#737373]">Connect</h3>
                        <p className="font-inter">LinkedIn</p>
                        <p className="font-inter">GitHub</p>
                        <p className="font-inter">Medium</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h3 className="font-bold font-mono uppercase text-xs text-[#737373]">Location</h3>
                        <p className="font-inter">Hyderabad, India</p>
                    </div>
                </div>
            </section>
        </div>
    )
}