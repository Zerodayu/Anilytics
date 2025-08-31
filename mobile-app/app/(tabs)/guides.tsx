import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS } from '@/themes'
import {Lightbulb} from "lucide-react-native"

const guides = () => {
  return (
    <View style={styles.base}>
      <Text style={styles.title}>Product Suggestions</Text>
      <View style={styles.list}>
        <View style={styles.listItem}>
          <Lightbulb size={20} color={COLORS.primary} />
          <Text style={styles.listText}>Distribute ripe tomatoes today - 20% off</Text>
        </View>
        <View style={styles.listItem}>
          <Lightbulb size={20} color={COLORS.primary} />
          <Text style={styles.listText}>Process overripe mangoes into jam</Text>
        </View>
        <View style={styles.listItem}>
          <Lightbulb size={20} color={COLORS.primary} />
          <Text style={styles.listText}>Use soft bananas for compost</Text>
        </View>
        <View style={styles.listItem}>
          <Lightbulb size={20} color={COLORS.primary} />
          <Text style={styles.listText}>Quick-sell papayas at nearby markets</Text>
        </View>
      </View>
    </View>
  )
}

export default guides

const styles = StyleSheet.create({
    base: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 16
    },
    title: {
        color: COLORS.foreground,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    },
    list: {
        gap: 12
    },
    listItem: {
        backgroundColor: COLORS.secondary,
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    listText: {
        color: COLORS.foreground,
        fontSize: 16,
        flex: 1,
        flexWrap: 'wrap'
    }
})