'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Check, 
  Star, 
  Zap, 
  Crown,
  ArrowRight
} from 'lucide-react'

const plans = [
  {
    name: '基础版',
    icon: Star,
    price: '免费',
    period: '',
    description: '适合小型团队和个人研究者',
    features: [
      '每月1000张影像标注',
      '基础标注工具',
      '标准质量检查',
      '邮件技术支持',
      '数据导出功能'
    ],
    limitations: [
      '不支持AI辅助标注',
      '不支持多人协作',
      '存储空间限制5GB'
    ],
    buttonText: '免费开始',
    popular: false,
    color: 'emerald'
  },
  {
    name: '专业版',
    icon: Zap,
    price: '¥2,999',
    period: '/月',
    description: '适合中型医疗机构和研究团队',
    features: [
      '每月10,000张影像标注',
      'AI智能辅助标注',
      '多人协作功能',
      '高级质量控制',
      '实时进度追踪',
      '优先技术支持',
      '自定义工作流程',
      '数据安全加密'
    ],
    limitations: [],
    buttonText: '立即购买',
    popular: true,
    color: 'amber'
  },
  {
    name: '企业版',
    icon: Crown,
    price: '定制',
    period: '',
    description: '适合大型医院和AI企业',
    features: [
      '无限制影像标注',
      '全功能AI辅助',
      '企业级协作',
      '专业质量管理',
      '私有化部署',
      '24/7专属支持',
      'API集成',
      '定制化开发',
      'SLA保障',
      '专业培训服务'
    ],
    limitations: [],
    buttonText: '联系销售',
    popular: false,
    color: 'purple'
  }
]

const additionalServices = [
  {
    title: '专业标注服务',
    description: '由医学专家提供的高质量人工标注服务',
    price: '¥50-200/张'
  },
  {
    title: '数据质量审核',
    description: '第三方专业机构进行的数据质量评估',
    price: '¥10,000起'
  },
  {
    title: '定制化培训',
    description: '针对您团队的专业标注培训课程',
    price: '¥20,000起'
  }
]

export function PricingPlans() {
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
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
              灵活定价
            </span>
            <br />
            满足不同需求
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-600">
            从免费试用到企业级解决方案，总有一款适合您的需求
          </p>
        </motion.div>
        
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            const isPopular = plan.popular
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 transition-all hover:shadow-xl hover:-translate-y-1 ${
                  isPopular 
                    ? 'ring-amber-200 shadow-amber-500/10 scale-105' 
                    : 'ring-slate-200/50 hover:shadow-emerald-500/10'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1 text-sm font-semibold text-white">
                      最受欢迎
                    </div>
                  </div>
                )}
                
                <div className="text-center">
                  <div className={`mx-auto inline-flex rounded-xl p-3 ${
                    plan.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
                    plan.color === 'amber' ? 'bg-amber-100 text-amber-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {plan.name}
                  </h3>
                  
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-slate-900">
                      {plan.price}
                    </span>
                    <span className="text-slate-600">
                      {plan.period}
                    </span>
                  </div>
                  
                  <p className="mt-4 text-sm text-slate-600">
                    {plan.description}
                  </p>
                </div>
                
                <div className="mt-8">
                  <Button 
                    className={`w-full ${
                      isPopular 
                        ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                    size="lg"
                  >
                    {plan.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                
                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-slate-900 mb-4">
                    功能特性
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-600">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.limitations.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-slate-900 mb-3">
                        限制说明
                      </h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation) => (
                          <li key={limitation} className="text-xs text-slate-500">
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* 附加服务 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-12">
            附加专业服务
          </h3>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-lg"
              >
                <h4 className="text-lg font-semibold text-slate-900">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm text-slate-600">
                  {service.description}
                </p>
                <div className="mt-4 text-lg font-bold text-emerald-600">
                  {service.price}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}