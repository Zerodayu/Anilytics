import { COLORS } from '@/themes';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {SwitchCamera, ScanQrCode} from "lucide-react-native";
import { useNavigation } from '@react-navigation/native'; // <-- updated import
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Update RootStackParamList to match the actual parameters being passed
type RootStackParamList = {
  update: { batchId?: string; batchData?: any };
  // add other routes here if needed
};

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>(); // <-- typed navigation object

  function goToUpdate() {
    navigation.navigate('update');
  }

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.base}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Camera Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={styles.base}>
      <View style={styles.header}>
        <ScanQrCode size={42} color={COLORS.primary} />
        <Text style={styles.title}>AniLytics</Text>
      </View>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={({ data }) => {
          console.log('QR code scanned:', data);
          try {
            // Try to parse the QR code data as JSON
            const batchData = JSON.parse(data);
            
            // If we have an ID in the JSON, navigate with both ID and data
            if (batchData.id) {
              console.log('QR contains batch ID, navigating with ID and data');
              navigation.navigate('update', { 
                batchId: batchData.id.toString(),
                batchData: batchData
              });
            } else {
              // Otherwise pass the entire batch data object
              console.log('QR contains batch data without ID, navigating with data');
              navigation.navigate('update', { batchData });
            }
          } catch (error) {
            // Handle potential parsing errors
            console.log('QR data is not JSON or has issues:', error);
            
            // Check if it might be a simple batch ID string
            if (typeof data === 'string' && /^\d+$/.test(data)) {
              console.log('QR appears to be a numeric ID');
              navigation.navigate('update', { batchId: data });
            } else {
              // Handle malformed QR data
              alert('Invalid QR code format. Please scan a valid batch QR code.');
              console.error('Invalid QR data:', data);
            }
          }
        }}
      />
      <Text style={styles.text}>Qr scanner</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <SwitchCamera size="50" color={COLORS.foreground} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    color: COLORS.foreground
  },
  camera: {
    aspectRatio: 1, 
    width: 300,  
    maxWidth: 500,  
    alignSelf: 'center', 
    borderRadius: 14,
    outlineWidth: 4,
    outlineColor: COLORS.primary,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: "monospace",
    color: COLORS.primary,
  },
  text: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: COLORS.muted,
  },
  permissionButton: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 5,
    padding: 10,
  },
  permissionButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
