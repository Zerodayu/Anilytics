import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS } from '@/themes'
import { Link } from 'expo-router'

const index = () => {
  return (
    <View style={styles.base}>
      <Text style={styles.text}>index</Text>
      <Link style={styles.link} href="./(tabs)">Scanner</Link>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  base: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: COLORS.foreground,
    fontSize: 16,
  },
  link: {
    color: COLORS.primary,
    fontSize: 16,
    textDecorationLine: 'underline',
    fontFamily: "monospace",
  }
})