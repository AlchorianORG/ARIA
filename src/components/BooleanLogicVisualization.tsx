'use client'
import {motion} from 'motion/react'

export default function BooleanLogicViz() {
  const nodes = [
    { label: 'React', x: 20, y: 30 },
    { label: 'AND', x: 50, y: 30, operator: true },
    { label: 'TypeScript', x: 80, y: 30 },
    { label: 'OR', x: 35, y: 60, operator: true },
    { label: 'Python', x: 65, y: 60, operator: true },
  ];

  return (
    <div className="relative h-32 bg-neutral-950/30 border border-neutral-800 rounded-lg overflow-hidden">
      <svg className="absolute inset-0 w-full h-full">
        {/* Connection lines */}
        <motion.line
          x1="30%" y1="35%" x2="48%" y2="35%"
          stroke="currentColor"
          strokeWidth="1"
          className="text-blue-500/30"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        <motion.line
          x1="52%" y1="35%" x2="70%" y2="35%"
          stroke="currentColor"
          strokeWidth="1"
          className="text-blue-500/30"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.line
          x1="50%" y1="40%" x2="40%" y2="58%"
          stroke="currentColor"
          strokeWidth="1"
          className="text-violet-500/30"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-md text-xs border ${
            node.operator
              ? 'bg-violet-500/10 border-violet-500/30 text-violet-300'
              : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
          }`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
        >
          <motion.span
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          >
            {node.label}
          </motion.span>
        </motion.div>
      ))}
    </div>
  );
}