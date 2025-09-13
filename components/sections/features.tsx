'use client'

import { motion } from 'framer-motion'
import { 
  Zap, 
  Users, 
  BarChart3, 
  Workflow, 
  FileText, 
  Clock,
  CheckCircle,
  Target
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'AI智能辅助标注',
    description: '基于深度学习的预标注功能，大幅提升标注效率，减少人工工作量',
    color: 'text-amber-500'
  },
  {
    icon: Users,
    title: '多人协作标注',
    description: '支持团队协作，实时同步标注进度，智能分配任务负载',
    color: 'text-emerald-500'
  },
  {
    icon: BarChart3,
    title: '质量控制系统',
    description: '多层质检机制，确保标注数据的准确性和一致性',
    color: 'text-blue-500'
  },
  {
    icon: Workflow,
    title: '灵活工作流程',
    description: '可自定义的标注流程，适应不同医疗场景的标注需求',
    color: 'text-purple-500'
  },
  {
    icon: FileText,
    title: '多格式数据支持',
    description: '支持DICOM、NIfTI、PNG等多种医疗影像格式',
    color: 'text-rose-500'
  },
  {
    icon: Clock,
    title: '实时进度追踪',
    description: '可视化项目进度，实时监控标注质量和效率指标',
    color: 'text-indigo-500'
  },
  {
    icon: CheckCircle,
    title: '版本控制管理',
    description: '完整的标注历史记录，支持版本回滚和变更追踪',
    color: 'text-teal-500'
  },
  {
    icon: Target,
    title: '精准标注工具',
    description: '专业的医疗影像标注工具，支持像素级精确标注',
    color: 'text-orange-500'
  }
]

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            强大的
            <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
              功能特性
            </span>
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-600">
            为医疗AI开发团队量身定制的专业标注平台，提供全方位的数据标注解决方案
          </p>
        </motion.div>
        
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className={`inline-flex rounded-xl bg-slate-100 p-3 ${feature.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}