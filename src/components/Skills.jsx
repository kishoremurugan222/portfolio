import React from 'react';
import { skillCategories } from '../data/skills';
import { 
  Code2, 
  Binary, 
  FileCode2, 
  Atom, 
  Layout, 
  Palette, 
  Server, 
  Database, 
  Layers 
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Binary,
  FileCode2,
  Atom,
  Layout,
  Palette,
  Server,
  Database,
  Layers
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#C9A96E]" />
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                TECHNICAL CAPABILITIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Skills<span className="text-[#C9A96E]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1A1] max-w-md font-light">
            Core technologies and tools applied across machine learning, software engineering, and full-stack development.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((group, groupIdx) => (
            <div 
              key={group.category}
              className="p-6 sm:p-7 rounded-2xl bg-[#121212] border border-[#242424] hover:border-[#333333] transition-colors duration-300"
            >
              {/* Category Title */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#202020]">
                <h3 className="text-lg font-semibold font-heading text-[#F5F5F5] tracking-tight">
                  {group.category}
                </h3>
                <span className="text-xs text-[#737373] uppercase tracking-wider font-mono">
                  0{groupIdx + 1}
                </span>
              </div>

              {/* Skills Cards Grid within Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {group.skills.map((skill) => {
                  const IconComponent = ICON_MAP[skill.icon] || Code2;
                  return (
                    <div
                      key={skill.name}
                      className="group p-4 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#C9A96E]/50 hover:-translate-y-1 hover:bg-[#1A1A1A] transition-all duration-200 cursor-default"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-2 rounded-lg bg-[#202020] text-[#C9A96E] group-hover:bg-[#C9A96E]/10 group-hover:text-[#DEC18C] transition-colors">
                          <IconComponent size={18} />
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-[#C9A96E] transition-colors" />
                      </div>
                      
                      <div className="font-heading font-medium text-sm text-[#EAEAEA] group-hover:text-white transition-colors">
                        {skill.name}
                      </div>
                      
                      <div className="text-[11px] text-[#8A8A8A] mt-1 leading-snug">
                        {skill.tag}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Note on engineering ethos */}
        <div className="mt-12 p-4 rounded-xl bg-[#111111] border border-[#212121] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8A8A8A]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9A96E]" />
            <span>Architecture focused: clean code structure, modularity, and database optimization.</span>
          </div>
          <span className="text-[#666666] font-mono text-[11px]">Strictly verified competencies</span>
        </div>

      </div>
    </section>
  );
};
export default Skills;
