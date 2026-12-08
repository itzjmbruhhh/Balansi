import { View, Text } from 'react-native'
import React from 'react'
import { exploreList } from '@/constants/data'
import ExploreCard from './ExploreCard'

const ExploreList = () => {
  return (
    <View className="dashboard-section-container">
      <Text className="dashboard-section-header">Explore</Text>
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {exploreList.map((item) => (
          <ExploreCard key={item.name} title={item.title} icon={item.icon} />
        ))}
      </View>
    </View>
  )
}

export default ExploreList