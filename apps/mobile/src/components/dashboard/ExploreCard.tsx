import { Pressable, Text } from 'react-native'
import React from 'react'
import { useColorScheme } from 'nativewind'
import { exploreList } from '@/constants/data'

type ExploreCardProps = Pick<(typeof exploreList)[number], 'title' | 'icon'>

const ExploreCard = ({ title, icon: Icon }: ExploreCardProps) => {
  const { colorScheme } = useColorScheme()
  const iconColor = colorScheme === 'dark' ? '#C8AEDF' : '#5A2B82'

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      className="w-[49%] bg-(--color-surface) p-3 rounded-2xl flex-row items-center justify-center gap-3 active:bg-black/5 dark:active:bg-black/20"
    >
      <Icon color={iconColor} fill={iconColor} width={22} height={22} accessible={false} />
      <Text className="min-w-0 flex-1 text-(--text-foreground-color) font-bold">{title}</Text>
    </Pressable>
  )
}

export default ExploreCard