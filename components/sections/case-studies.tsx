'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Building2, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const caseStudies = [
  {
    company: '北京协和医院',
    industry: '三甲医院',
    challenge: '需要对10万张CT影像进行肺结节标注，传统方式需要6个月',
    solution: '使用Axon平台的AI辅助标注功能，大幅提升标注效率',
    results: [
      { metric: '标注时间', value: '缩短80%', icon: Clock },
      { metric: '标注准确率', value: '提升至97%', icon: CheckCircle },
      { metric: '成本节约', value: '降低60%', icon: TrendingUp }
    ],
    testimonial: 'Axon平台极大地提升了我们的影像标注效率，AI辅助功能非常智能，质量控制体系也很完善。',
    author: '李主任',
    position: '影像科主任'
  },
  {
    company: '上海瑞金医院',
    industry: '医学研究机构',
    challenge: '多中心临床试验需要标准化的影像标注流程',
    solution: '采用Axon的多人协作和质量控制功能，确保标注一致性',
    results: [
      { metric: '标注一致性', value: '提升至95%', icon: CheckCircle },
      { metric: '项目周期', value: '缩短50%', icon: Clock },
      { metric: '质检效率', value: '提升3倍', icon: TrendingUp }
    ],
    testimonial: '平台的协作功能让我们的多中心研究变得更加高效，数据质量得到了显著提升。',
    author: '王教授',
    position: '研究主任'
  },
  {
    company: '深圳AI医疗公司',
    industry: '医疗AI企业',
    challenge: '训练数据标注质量不稳定，影响模型性能',
    solution: '使用Axon的专业标注工具和质量管理系统',
    results: [
      { metric: '模型准确率', value: '提升15%', icon: TrendingUp },
      { metric: '标注质量', value: '稳定在98%', icon: CheckCircle },
      { metric: '上市时间', value: '提前3个月', icon: Clock }
    ],
    testimonial: '高质量的标注数据让我们的AI模型性能大幅提升，产品成功获得NMPA认证。',
    author: '张总',
    position: 'CEO'
  }
]

export function CaseStudies() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            <span className="bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent">
              客户案例
            </span>
            <br />
            值得信赖的合作伙伴
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-300">
            已为100+医疗机构和AI企业提供专业的数据标注服务
          </p>
        </motion.div>
        
        <div className="mx-auto mt-16 space-y-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm ring-1 ring-white/10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-6">
                    <Building2 className="h-6 w-6 text-emerald-400" />
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {study.company}
                      </h3>
                      <p className="text-sm text-emerald-400">
                        {study.industry}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-emerald-400 mb-2">
                        挑战
                      </h4>
                      <p className="text-slate-300">
                        {study.challenge}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-emerald-400 mb-2">
                        解决方案
                      </h4>
                      <p className="text-slate-300">
                        {study.solution}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/5 p-8 lg:p-12">
                  <h4 className="text-lg font-semibold text-white mb-6">
                    关键成果
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-4 mb-8">
                    {study.results.map((result, resultIndex) => {
                      const Icon = result.icon
                      return (
                        <div key={result.metric} className="flex items-center gap-3">
                          <div className="rounded-lg bg-emerald-500/20 p-2">
                            <Icon className="h-4 w-4 text-emerald-400" />
                          </div>
                          <div>
                            <div className="text-sm text-slate-400">
                              {result.metric}
                            </div>
                            <div className="text-lg font-bold text-white">
                              {result.value}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  
                  <blockquote className="border-l-4 border-emerald-400 pl-4">
                    <p className="text-slate-300 italic mb-3">
                      &quot;{study.testimonial}&quot;
                    </p>
                    <footer className="text-sm">
                      <span className="text-white font-semibold">
                        {study.author}
                      </span>
                      <span className="text-slate-400">
                        , {study.position}
                      </span>
                    </footer>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button 
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-900/25"
          >
            查看更多案例
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}