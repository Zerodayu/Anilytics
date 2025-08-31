import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { COLORS } from "@/themes";
import {
  QrCode,
  CalendarDays,
  Warehouse,
  Leaf,
  Thermometer,
  Droplets,
  BadgeCheck,
  Scale,
  Clock,
  Building,
  Award,
  AlertCircle,
  CalendarClock,
  RefreshCw,
  Timer,
} from "lucide-react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { Batch, getBatchById } from "@/api/getBatches";

type RootStackParamList = {
  update: { batchId?: string; batchData?: any };
};

type UpdateScreenRouteProp = RouteProp<RootStackParamList, "update">;

function formatDate(dateStr: string) {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString();
}

// Enhanced formatValue function
function formatValue(value: any, unit: string = '', isStatus: boolean = false): string {
  if (value === undefined || value === null || value === '') {
    return 'Data not available';
  }
  
  if (isStatus && typeof value === 'string') {
    return value.replace(/_/g, ' '); // Replace all underscores with spaces
  }
  
  return `${value}${unit}`;
}

const Update = () => {
  const route = useRoute<UpdateScreenRouteProp>();
  const { batchId, batchData: scannedBatchData } = route.params;
  const [batchData, setBatchData] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'api' | 'qr'>('api');
  
  useEffect(() => {
    const fetchBatchData = async () => {
      try {
        setLoading(true);
        
        // Debug what we received in params
        console.log("Route params received:", route.params);
        
        if (batchId) {
          try {
            console.log("Attempting to fetch batch with ID:", batchId);
            const data = await getBatchById(batchId);
            console.log("API returned data:", data);
            setBatchData(data);
            setDataSource('api');
            setError(null);
          } catch (fetchError) {
            console.error("API fetch failed:", fetchError);
            
            // If we have scanned data as fallback, use it
            if (scannedBatchData) {
              console.log("Using scanned batch data as fallback");
              setBatchData({
                id: scannedBatchData.id || 0,
                variety: scannedBatchData.variety || 'Unknown',
                quantity_kg: scannedBatchData.quantity_kg || '0',
                harvest_date: scannedBatchData.harvest_date || new Date().toISOString(),
                source_farm: scannedBatchData.source_farm || 'Unknown',
                storage_location: scannedBatchData.storage_location || 'Unknown',
                estimated_shelf_life: scannedBatchData.estimated_shelf_life || 0,
                quality_grade: scannedBatchData.quality_grade || 'Unknown',
                temperature_requirement: scannedBatchData.temperature_requirement || 'Unknown',
                humidity_requirement: scannedBatchData.humidity_requirement || 'Unknown',
                status: scannedBatchData.status || 'Unknown',
                qr_code_url: scannedBatchData.qr_code_url || '',
                created_at: scannedBatchData.created_at || new Date().toISOString(),
                updated_at: scannedBatchData.updated_at || new Date().toISOString(),
                days_remaining: scannedBatchData.days_remaining || 'Unknown'
              } as Batch);
              setDataSource('qr');
              setError(null);
            } else {
              setError(`Failed to fetch batch data for ID: ${batchId}`);
            }
          }
        } 
        else if (scannedBatchData) {
          console.log("Using provided batch data directly");
          // Using QR data
          setBatchData({
            id: scannedBatchData.id || 0,
            variety: scannedBatchData.variety || 'Unknown',
            quantity_kg: scannedBatchData.quantity_kg || '0',
            harvest_date: scannedBatchData.harvest_date || new Date().toISOString(),
            source_farm: scannedBatchData.source_farm || 'Unknown',
            storage_location: scannedBatchData.storage_location || 'Unknown',
            estimated_shelf_life: scannedBatchData.estimated_shelf_life || 0,
            quality_grade: scannedBatchData.quality_grade || 'Unknown',
            temperature_requirement: scannedBatchData.temperature_requirement || 'Unknown',
            humidity_requirement: scannedBatchData.humidity_requirement || 'Unknown',
            status: scannedBatchData.status || 'Unknown',
            qr_code_url: scannedBatchData.qr_code_url || '',
            created_at: scannedBatchData.created_at || new Date().toISOString(),
            updated_at: scannedBatchData.updated_at || new Date().toISOString(),
            days_remaining: scannedBatchData.days_remaining || 'Unknown'
          } as Batch);
          setDataSource('qr');
          setError(null);
        } else {
          setError("No batch data or ID provided.");
        }
      } catch (err) {
        console.error("General error in fetchBatchData:", err);
        setError("Failed to process batch data.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchBatchData();
  }, [batchId, scannedBatchData]);
  
  if (loading) {
    return (
      <View style={[styles.base, styles.centered]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading Batch Details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.base, styles.centered]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!batchData) {
    return (
      <View style={[styles.base, styles.centered]}>
        <Text style={styles.errorText}>No batch data found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.base}>
      <Text style={styles.title}>Batch Details</Text>
      {dataSource === 'qr' && (
        <View style={styles.dataSourceBadge}>
          <Text style={styles.dataSourceText}>Limited data from QR code</Text>
        </View>
      )}
      <View style={styles.card}>
        <View style={styles.row}>
          <BadgeCheck size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>ID:</Text>
          <Text style={styles.label}>{batchData.id}</Text>
        </View>
        <View style={styles.row}>
          <Leaf size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Variety:</Text>
          <Text style={styles.label}>{formatValue(batchData.variety)}</Text>
        </View>
        <View style={styles.row}>
          <Scale size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Quantity (kg):</Text>
          <Text style={styles.label}>{formatValue(batchData.quantity_kg)}</Text>
        </View>
        <View style={styles.row}>
          <CalendarDays size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Harvest Date:</Text>
          <Text style={styles.label}>{formatDate(batchData.harvest_date)}</Text>
        </View>
        <View style={styles.row}>
          <Warehouse size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Source Farm:</Text>
          <Text style={styles.label}>{batchData.source_farm}</Text>
        </View>
        <View style={styles.row}>
          <Building size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Storage Location:</Text>
          <Text style={styles.label}>{batchData.storage_location}</Text>
        </View>
        <View style={styles.row}>
          <Clock size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Shelf Life:</Text>
          <Text style={styles.label}>
            {batchData.estimated_shelf_life} days
          </Text>
        </View>
        <View style={styles.row}>
          <Award size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Quality Grade:</Text>
          <Text style={styles.label}>{batchData.quality_grade}</Text>
        </View>
        <View style={styles.row}>
          <Thermometer size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Temperature:</Text>
          <Text style={styles.label}>
            {batchData.temperature_requirement}°C
          </Text>
        </View>
        <View style={styles.row}>
          <Droplets size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Humidity:</Text>
          <Text style={styles.label}>{batchData.humidity_requirement}%</Text>
        </View>
        <View style={styles.row}>
          <AlertCircle size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Status:</Text>
          <Text
            style={[
              styles.label,
              batchData.status === "in_storage"
                ? styles.statusStorage
                : styles.statusOther,
            ]}
          >
            {formatValue(batchData.status, '', true)}
          </Text>
        </View>
        <View style={styles.row}>
          <CalendarClock size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Created At:</Text>
          <Text style={styles.label}>{formatDate(batchData.created_at)}</Text>
        </View>
        <View style={styles.row}>
          <RefreshCw size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Updated At:</Text>
          <Text style={styles.label}>{formatDate(batchData.updated_at)}</Text>
        </View>
        <View style={styles.row}>
          <Timer size={20} color={COLORS.primary} />
          <Text style={styles.labelBold}>Days Remaining:</Text>
          <Text style={styles.label}>{formatValue(batchData.days_remaining, ' days')}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Update;

const styles = StyleSheet.create({
  base: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    alignItems: "center",
  },
  centered: {
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 10,
    color: COLORS.foreground,
    fontSize: 16,
  },
  errorText: {
    color: COLORS.destructive,
    fontSize: 16,
    textAlign: "center",
  },
  title: {
    color: COLORS.primary,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 18,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.secondary,
    borderRadius: 16,
    padding: 18,
    width: "100%",
    shadowColor: COLORS.primary,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    gap: 10,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.muted,
    paddingBottom: 6,
    marginBottom: 6,
  },
  labelBold: {
    fontWeight: "bold",
    color: COLORS.foreground,
    fontSize: 16,
    minWidth: 110,
  },
  label: {
    color: COLORS.foreground,
    fontSize: 16,
    flex: 1,
    flexWrap: "wrap",
  },
  link: {
    color: COLORS.primary,
    textDecorationLine: "underline",
    fontSize: 15,
    flex: 1,
  },
  statusStorage: {
    color: COLORS.primary,
    fontWeight: "bold",
  },
  statusOther: {
    color: COLORS.destructive,
    fontWeight: "bold",
  },
  dataSourceBadge: {
    backgroundColor: COLORS.muted,
    padding: 8,
    borderRadius: 4,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  dataSourceText: {
    color: COLORS.foreground,
    fontSize: 14,
  },
});
