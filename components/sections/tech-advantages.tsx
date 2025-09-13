'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Cpu, 
  Cloud, 
  Layers, 
  Gauge,
  ArrowRight
} from 'lucide-react'

const advantages = [
  {
    icon: Cpu,
    title: '先进AI算法',
    description: '集成最新的深度学习模型，提供智能预标注和质量检测功能',
    metrics: '提升效率 300%'
  },
  {
    icon: Cloud,
    title: '云原生架构',
    description: '基于微服务架构，支持弹性扩展，确保高可用性和性能',
    metrics: '99.9% 可用性'
  },
  {
    icon: Layers,
    title: '分布式处理',
    description: '支持大规模并行处理，快速处理海量医疗数据',
    metrics: '10TB+ 日处理量'
  },
  {
    icon: Gauge,
    title: '实时性能监控',
    description: '全方位性能监控和优化，确保系统稳定运行',
    metrics: '<100ms 响应时间'
  }
]

export function TechAdvantages() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              <span className="bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent">
                技术优势
              </span>
              <br />
              引领行业标准
            </h2>
            <p className="mt-6 text-xl leading-8 text-slate-300">
              采用最前沿的技术栈，为医疗数据标注提供无与伦比的性能和可靠性
            </p>
            <div className="mt-8">
              <Button 
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-900/25"
              >
                了解技术详情
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon
              return (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-sm ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-emerald-400/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-emerald-500/20 p-3">
                      <Icon className="h-6 w-6 text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">
                        {advantage.title}
                      </h3>
                      <div className="text-sm font-medium text-emerald-400">
                        {advantage.metrics}
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    {advantage.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}