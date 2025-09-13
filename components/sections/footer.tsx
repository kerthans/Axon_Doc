'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Mail, 
  Phone, 
  MapPin,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react'

const navigation = {
  product: [
    { name: '产品功能', href: '#features' },
    { name: '技术优势', href: '#tech' },
    { name: '安全保障', href: '#security' },
    { name: '定价方案', href: '#pricing' }
  ],
  company: [
    { name: '关于我们', href: '#about' },
    { name: '团队介绍', href: '#team' },
    { name: '客户案例', href: '#cases' },
    { name: '新闻动态', href: '#news' }
  ],
  resources: [
    { name: '帮助文档', href: '#docs' },
    { name: 'API文档', href: '#api' },
    { name: '开发者指南', href: '#guide' },
    { name: '视频教程', href: '#tutorials' }
  ],
  legal: [
    { name: '隐私政策', href: '#privacy' },
    { name: '服务条款', href: '#terms' },
    { name: '数据安全', href: '#security-policy' },
    { name: '合规认证', href: '#compliance' }
  ]
}

const socialLinks = [
  {
    name: 'GitHub',
    href: '#',
    icon: Github
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: Linkedin
  },
  {
    name: 'Twitter',
    href: '#',
    icon: Twitter
  }
]

export function Footer() {
  return (
    <footer className="bg-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-6">
          {/* 品牌信息 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-emerald-600 p-2">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                Axon
              </span>
            </div>
            
            <p className="text-slate-400 mb-6 max-w-md">
              专业的医疗数据标注平台，为医疗AI发展提供高质量的数据支持，推动医疗智能化进程。
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="h-4 w-4" />
                <span>contact@axon-medical.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="h-4 w-4" />
                <span>400-888-9999</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-4 w-4" />
                <span>北京市海淀区中关村软件园</span>
              </div>
            </div>
          </motion.div>
          
          {/* 导航链接 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-4">
              产品
            </h3>
            <ul className="space-y-3">
              {navigation.product.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-4">
              公司
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-4">
              资源
            </h3>
            <ul className="space-y-3">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-4">
              法律
            </h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        {/* 分割线 */}
        <div className="mt-12 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-6">
              <p className="text-slate-400 text-sm">
                © 2024 Axon Medical Technology. 保留所有权利。
              </p>
              <div className="flex items-center gap-1 text-slate-400 text-sm">
                <span>京ICP备</span>
                <span>12345678</span>
                <span>号</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    <span className="sr-only">{item.name}</span>
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}