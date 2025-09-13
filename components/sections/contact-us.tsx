'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageCircle,
  Calendar,
  ArrowRight
} from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    title: '邮件咨询',
    description: '发送邮件获取详细产品信息',
    contact: 'contact@axon-medical.com',
    action: '发送邮件'
  },
  {
    icon: Phone,
    title: '电话咨询',
    description: '直接与我们的专家交流',
    contact: '400-888-9999',
    action: '立即拨打'
  },
  {
    icon: MessageCircle,
    title: '在线客服',
    description: '7x24小时在线技术支持',
    contact: '点击右下角客服图标',
    action: '开始对话'
  },
  {
    icon: Calendar,
    title: '预约演示',
    description: '安排专属产品演示',
    contact: '选择合适的时间',
    action: '预约演示'
  }
]

const officeInfo = [
  {
    city: '北京总部',
    address: '北京市海淀区中关村软件园二期',
    phone: '010-8888-9999',
    email: 'beijing@axon-medical.com'
  },
  {
    city: '上海分公司',
    address: '上海市浦东新区张江高科技园区',
    phone: '021-8888-9999',
    email: 'shanghai@axon-medical.com'
  },
  {
    city: '深圳分公司',
    address: '深圳市南山区科技园南区',
    phone: '0755-8888-9999',
    email: 'shenzhen@axon-medical.com'
  }
]

export function ContactUs() {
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
            <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
              联系我们
            </span>
            <br />
            开启合作之旅
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-600">
            我们的专业团队随时为您提供咨询服务，助您找到最适合的解决方案
          </p>
        </motion.div>
        
        {/* 联系方式 */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative text-center">
                  <div className="mx-auto inline-flex rounded-xl bg-emerald-100 p-3">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {method.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {method.description}
                  </p>
                  <div className="mt-4 text-sm font-medium text-emerald-600">
                    {method.contact}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="mt-3 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                  >
                    {method.action}
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        <div className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
          {/* 联系表单 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 text-white"
          >
            <h3 className="text-2xl font-bold mb-6">
              获取专属解决方案
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    姓名 *
                  </label>
                  <input 
                    type="text" 
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="请输入您的姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    公司 *
                  </label>
                  <input 
                    type="text" 
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="请输入公司名称"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    邮箱 *
                  </label>
                  <input 
                    type="email" 
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="请输入邮箱地址"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    电话
                  </label>
                  <input 
                    type="tel" 
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="请输入联系电话"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  需求描述 *
                </label>
                <textarea 
                  rows={4}
                  className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 resize-none"
                  placeholder="请详细描述您的需求，我们将为您提供专属解决方案"
                />
              </div>
              
              <Button 
                type="submit"
                size="lg"
                className="w-full bg-white text-emerald-600 hover:bg-white/90 font-semibold"
              >
                提交需求
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>
          
          {/* 办公地址 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              办公地址
            </h3>
            
            <div className="space-y-6">
              {officeInfo.map((office, index) => (
                <motion.div
                  key={office.city}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl bg-slate-50 p-6"
                >
                  <h4 className="text-lg font-semibold text-slate-900 mb-4">
                    {office.city}
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600">
                        {office.address}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-slate-600">
                        {office.phone}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-slate-600">
                        {office.email}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 rounded-2xl bg-emerald-50 p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="h-5 w-5 text-emerald-600" />
                <h4 className="text-lg font-semibold text-slate-900">
                  服务时间
                </h4>
              </div>
              <div className="space-y-2 text-slate-600">
                <div>工作日：9:00 - 18:00</div>
                <div>技术支持：7x24小时</div>
                <div>紧急联系：400-888-9999</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}