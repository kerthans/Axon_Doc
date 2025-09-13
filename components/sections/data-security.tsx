'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Lock, 
  Eye, 
  FileCheck,
  Server,
  UserCheck
} from 'lucide-react'

const securityFeatures = [
  {
    icon: Shield,
    title: 'HIPAA合规',
    description: '完全符合HIPAA医疗数据保护法规，确保患者隐私安全'
  },
  {
    icon: Lock,
    title: '端到端加密',
    description: '采用AES-256加密算法，数据传输和存储全程加密保护'
  },
  {
    icon: Eye,
    title: '访问控制',
    description: '细粒度权限管理，确保只有授权人员可以访问敏感数据'
  },
  {
    icon: FileCheck,
    title: '审计日志',
    description: '完整的操作审计记录，满足合规要求和安全追溯'
  },
  {
    icon: Server,
    title: '私有化部署',
    description: '支持本地私有化部署，数据完全掌控在您手中'
  },
  {
    icon: UserCheck,
    title: '身份认证',
    description: '多因子身份认证，防止未授权访问和数据泄露'
  }
]

export function DataSecurity() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-emerald-100 p-4">
              <Shield className="h-12 w-12 text-emerald-600" />
            </div>
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
              数据安全
            </span>
            <br />
            是我们的首要任务
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-600">
            采用银行级安全标准，全方位保护您的医疗数据安全和患者隐私
          </p>
        </motion.div>
        
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="inline-flex rounded-xl bg-emerald-100 p-3">
                    <Icon className="h-6 w-6 text-emerald-600" />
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
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center text-white shadow-2xl"
        >
          <h3 className="text-2xl font-bold">
            获得多项安全认证
          </h3>
          <p className="mt-4 text-emerald-100">
            ISO 27001 • SOC 2 Type II • HIPAA • GDPR
          </p>
          <div className="mt-6 flex justify-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold">256位</div>
              <div className="text-sm text-emerald-200">AES加密</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm text-emerald-200">安全监控</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">0</div>
              <div className="text-sm text-emerald-200">数据泄露事件</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}