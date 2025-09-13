'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Brain, Database, Shield, Sparkles, Zap } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const floatingElements = [
  { icon: Brain, delay: 0, x: '10%', y: '20%' },
  { icon: Database, delay: 0.5, x: '80%', y: '30%' },
  { icon: Shield, delay: 1, x: '15%', y: '70%' },
  { icon: Zap, delay: 1.5, x: '85%', y: '80%' },
]

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-800 text-white min-h-screen flex items-center">
      {/* 动态背景网格 */}
      <motion.div 
        className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear'
        }}
      />
      
      {/* 浮动装饰元素 */}
      {floatingElements.map((element, index) => {
        const Icon = element.icon
        return (
          <motion.div
            key={index}
            className="absolute opacity-20"
            style={{ left: element.x, top: element.y }}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ 
              opacity: 0.2, 
              scale: 1, 
              rotate: 0,
              y: [0, -20, 0],
            }}
            transition={{
              delay: element.delay,
              duration: 0.8,
              y: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
          >
            <Icon className="w-8 h-8 text-emerald-400" />
          </motion.div>
        )
      })}
      
      {/* 光晕效果 */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <motion.div 
        style={{ y, opacity }}
        className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 z-10"
      >
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Logo动画 */}
          <motion.div 
            className="mb-8 flex justify-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative">
              <motion.div 
                className="relative rounded-full bg-emerald-500/20 p-6 ring-2 ring-emerald-500/30 backdrop-blur-sm"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Brain className="h-16 w-16 text-emerald-400" />
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400/20 to-amber-400/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-400 animate-bounce" />
            </div>
          </motion.div>
          
          {/* 主标题 */}
          <motion.h1 
            className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span 
              className="bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Axon
            </motion.span>
            <br />
            <motion.span 
              className="text-4xl sm:text-5xl lg:text-6xl text-slate-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              医疗数据标注平台
            </motion.span>
          </motion.h1>
          
          {/* 副标题 */}
          <motion.p 
            className="text-xl sm:text-2xl text-slate-300 mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            革命性的AI驱动医疗数据标注解决方案
            <br />
            <span className="text-emerald-400 font-medium">精准 · 高效 · 安全</span>
          </motion.p>
          
          {/* CTA按钮组 */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  立即开始
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-500"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-emerald-400/50 text-emerald-400 hover:bg-emerald-400/10 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
              >
                观看演示
              </Button>
            </motion.div>
          </motion.div>
          
          {/* 统计数据 */}
          <motion.div 
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {[
              { number: '99.9%', label: '标注准确率' },
              { number: '10x', label: '效率提升' },
              { number: '500+', label: '医疗机构信赖' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl sm:text-4xl font-bold text-emerald-400 mb-2 group-hover:text-amber-400 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-slate-300 text-sm sm:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* 滚动指示器 */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-emerald-400/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-emerald-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}