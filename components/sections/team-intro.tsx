'use client'

import { motion } from 'framer-motion'
import { 
  GraduationCap, 
  Award, 
  Users, 
  Building2
} from 'lucide-react'

const teamMembers = [
  {
    name: '张博士',
    role: '首席技术官',
    background: '前Google AI研究员，医疗AI领域10年经验',
    avatar: '/team/cto.jpg',
    expertise: ['深度学习', '医疗影像', 'AI算法']
  },
  {
    name: '李教授',
    role: '医疗顾问',
    background: '三甲医院影像科主任，20年临床经验',
    avatar: '/team/advisor.jpg',
    expertise: ['医疗影像', '临床诊断', '质量控制']
  },
  {
    name: '王工程师',
    role: '产品总监',
    background: '前阿里云架构师，专注医疗信息化',
    avatar: '/team/product.jpg',
    expertise: ['产品设计', '系统架构', '用户体验']
  },
  {
    name: '陈博士',
    role: '数据科学家',
    background: 'MIT计算机博士，专注医疗数据分析',
    avatar: '/team/scientist.jpg',
    expertise: ['数据挖掘', '机器学习', '统计分析']
  }
]

const achievements = [
  {
    icon: GraduationCap,
    title: '顶尖学术背景',
    description: '团队成员均来自清华、MIT等顶尖院校',
    color: 'text-blue-500'
  },
  {
    icon: Award,
    title: '丰富行业经验',
    description: '平均10+年医疗AI和数据标注经验',
    color: 'text-emerald-500'
  },
  {
    icon: Users,
    title: '跨领域合作',
    description: '医学专家与技术专家深度融合',
    color: 'text-purple-500'
  },
  {
    icon: Building2,
    title: '产业化经验',
    description: '成功落地多个大型医疗AI项目',
    color: 'text-orange-500'
  }
]

export function TeamIntro() {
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
              专业团队
            </span>
            <br />
            医学与技术的完美融合
          </h2>
          <p className="mt-6 text-xl leading-8 text-slate-600">
            汇聚医疗AI领域顶尖专家，为您提供最专业的医疗数据标注服务
          </p>
        </motion.div>
        
        {/* 团队成就 */}
        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`mx-auto inline-flex rounded-xl bg-slate-100 p-3 ${achievement.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {achievement.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {achievement.description}
                </p>
              </motion.div>
            )
          })}
        </div>
        
        {/* 核心团队成员 */}
        <div className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 p-0.5">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-2xl font-bold text-emerald-600">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 text-center">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-emerald-600 text-center">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-5 text-slate-600 text-center">
                  {member.background}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-1">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}