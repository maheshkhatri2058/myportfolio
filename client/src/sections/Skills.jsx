import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaJava,
  FaPython,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiNextdotjs,
} from "react-icons/si";
import { MdPsychology } from "react-icons/md";
import { TbBinaryTree } from "react-icons/tb";

function SkillItem({ icon: Icon, label, color }) {
  return (
    <li className="flex items-center gap-3 group">
      <Icon className={`text-lg ${color} group-hover:scale-110 transition-transform`} />
      <span className="text-zinc-300 group-hover:text-white transition">
        {label}
      </span>
    </li>
  );
}

function SkillCard({ title, children }) {
  return (
    <div className="border border-zinc-800 rounded-2xl p-6 hover:border-primary/60 transition hover:-translate-y-1">
      <h3 className="text-lg font-semibold mb-5">{title}</h3>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold">Skills</h2>
          <p className="text-zinc-400 mt-3 max-w-xl">
            Technologies and tools I use to design, build, and scale modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SkillCard title="Frontend and Programming Language">
            <SkillItem icon={FaJava} label="Java" color="text-red-500" />
            <SkillItem icon={FaPython} label="Python" color="text-blue-400" />
            <SkillItem icon={FaHtml5} label="HTML5" color="text-orange-500" />
            <SkillItem icon={FaCss3Alt} label="CSS3" color="text-blue-500" />
            <SkillItem icon={FaJs} label="JavaScript (ES6+)" color="text-yellow-400" />
            <SkillItem icon={FaReact} label="React" color="text-cyan-400" />
            <SkillItem icon={SiTailwindcss} label="Tailwind CSS" color="text-sky-400" />
          </SkillCard>

          <SkillCard title="Backend & Tools">
            <SkillItem icon={FaNodeJs} label="Node.js" color="text-green-500" />
            <SkillItem icon={SiExpress} label="Express.js" color="text-zinc-300" />
            <SkillItem icon={SiMongodb} label="MongoDB" color="text-green-400" />
            <SkillItem icon={SiMysql} label="MySQL" color="text-blue-400" />
            <SkillItem icon={FaGitAlt} label="Git & GitHub" color="text-orange-500" />
          </SkillCard>

          <SkillCard title="Currently Exploring">
            <SkillItem icon={SiNextdotjs} label="Next.js" color="text-white" />
            <SkillItem icon={MdPsychology} label="AI & Chatbots" color="text-purple-400" />
            <SkillItem icon={MdPsychology} label="LLMs & Prompt Engineering" color="text-pink-400" />
            <SkillItem icon={TbBinaryTree} label="Data Structures & Algorithms" color="text-emerald-400" />
          </SkillCard>
        </div>
      </div>
    </section>
  );
}
