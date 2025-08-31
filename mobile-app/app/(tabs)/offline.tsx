import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS } from '@/themes'

const offline = () => {
  return (
    <View style={styles.base}>
      <Text style={styles.text}>offline</Text>
    </View>
  )
}

export default offline

const styles = StyleSheet.create({
  base: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background
  },
  text: {
    color: COLORS.foreground,
    fontSize: 16
  }
})