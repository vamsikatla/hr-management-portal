'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: LucideIcon
  iconColor?: string
  description?: string
  trend?: number[]
  index?: number
  className?: string
}

export function StatsCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'text-primary',
  description,
  trend,
  index = 0,
  className
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-green-600 bg-green-50 dark:bg-green-900/20',
    negative: 'text-red-600 bg-red-50 dark:bg-red-900/20',
    neutral: 'text-gray-600 bg-gray-50 dark:bg-gray-800'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={cn("group", className)}
    >
      <Card className="card-hover border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
            {title}
          </CardTitle>
          <div className={cn(
            "p-2 rounded-lg transition-colors duration-200",
            "bg-primary/10 group-hover:bg-primary/20"
          )}>
            <Icon className={cn("h-4 w-4", iconColor)} />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {value}
            </div>
            {change && (
              <div className={cn(
                "px-2 py-1 rounded-full text-xs font-medium",
                changeColors[changeType]
              )}>
                {change}
              </div>
            )}
          </div>
          
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
          
          {trend && trend.length > 0 && (
            <div className="flex items-center space-x-1 mt-2">
              {trend.map((value, i) => (
                <div
                  key={i}
                  className="h-1 bg-primary/30 rounded-full flex-1"
                  style={{
                    opacity: 0.3 + (value / Math.max(...trend)) * 0.7
                  }}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}