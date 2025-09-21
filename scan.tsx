import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Image,
  SafeAreaView,
  Text,
  View,
  ActivityIndicator,
  Alert,
  LayoutChangeEvent,
  StyleSheet,
  Dimensions,
} from "react-native";
import { CameraView, useCameraPermissions, CameraCapturedPicture } from "expo-camera";
import Svg, { Rect, Text as SvgText, G } from "react-native-svg";
import { analyzeImage, AnalyzeResult, WasteItem, BinType } from "../../src/api";
const { width: screenWidth } = Dimensions.get('window');

// --- Colors & Legend ---
const BIN_COLORS: Record<BinType, string> = {
  yellow: "#F6C945",
  blue: "#4DA3FF",
  green: "#4CC18A",
  brown: "#B07D4A",
  "e-waste": "#CC4CF1",
  general: "#CCCCCC",
};

const LEGEND: { bin: BinType; label: string }[] = [
  { bin: "yellow", label: "Plastic/Metal" },
  { bin: "blue", label: "Paper" },
  { bin: "green", label: "Glass" },
  { bin: "brown", label: "Organic" },
  { bin: "e-waste", label: "E-waste" },
  { bin: "general", label: "General" },
];

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const camRef = useRef<CameraView | null>(null);

  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [imgSize, setImgSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.whiteText}>Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.whiteText}>Camera permission is required to scan items.</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  const onScan = async () => {
  if (loading) return;

  try {
    setLoading(true);
    setResult(null);
    setError(null);

    console.log("Taking picture...");

    if (!camRef.current?.takePictureAsync) {
      throw new Error("Camera reference not available");
    }

    const photo: CameraCapturedPicture = await camRef.current.takePictureAsync({
      base64: true,
      quality: 0.7,
      skipProcessing: false,
    });

    console.log("Picture taken, setting preview");
    setPreviewUri(photo.uri);

    if (!photo.base64) {
      throw new Error("Failed to get base64 image data");
    }

    console.log("Analyzing image with backend...");
    const data = await analyzeImage(photo.base64);

    console.log("Backend response:", data);

    // Check for errors returned from backend
    if (data.error) {
      console.error("Analysis failed:", data);
      setError(data.error);
      Alert.alert(
        "Analysis Failed",
        data.error + (data.details ? `\n\n${data.details}` : "")
      );
    } else {
      console.log("Analysis successful:", data);
      setResult(data);
    }
  } catch (e: any) {
    console.error("Scan error:", e);
    const errorMessage = e?.message || "Unknown error occurred";
    setError(errorMessage);
    Alert.alert("Scan Failed", errorMessage);
  } finally {
    setLoading(false);
  }
};


  const resetScan = () => {
    setPreviewUri(null);
    setResult(null);
    setError(null);
  };

  const toPixels = (box: [number, number, number, number]) => {
    if (!box || !imgSize.w || !imgSize.h) return { x: 0, y: 0, w: 0, h: 0 };
    const [nx, ny, nw, nh] = box;
    return {
      x: Math.round(nx * imgSize.w),
      y: Math.round(ny * imgSize.h),
      w: Math.round(nw * imgSize.w),
      h: Math.round(nh * imgSize.h),
    };
  };

  const handleImageLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    console.log(`Image layout: ${width}x${height}`);
    setImgSize({ w: width, h: height });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Camera / Preview */}
      <View style={styles.cameraContainer}>
        {!previewUri ? (
          <CameraView 
            ref={camRef} 
            style={styles.camera} 
            facing="back"
            // Add autofocus for better image quality
          />
        ) : (
          <>
            <Image
              source={{ uri: previewUri }}
              style={styles.previewImage}
              onLayout={handleImageLayout}
              resizeMode="contain"
            />
            {/* Bounding boxes overlay */}
            <View style={styles.overlayContainer}>
  <Svg width="100%" height="100%">
    {result?.items?.map((item, i) => {
      // Since backend has no bounding box, skip drawing Rect
      // Optionally, you can just show labels somewhere else
      return (
        <SvgText
          key={i}
          x={10} // fixed x position
          y={20 + i * 20} // stack vertically
          fill={BIN_COLORS[item.bin] || "#FFFFFF"}
          fontSize="14"
          fontWeight="bold"
        >
          {`${item.label} → ${item.bin}`}
        </SvgText>
      );
    })}
  </Svg>
</View>

            
            {/* Loading overlay */}
            {loading && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#F6C945" />
                <Text style={styles.loadingText}>Analyzing waste...</Text>
              </View>
            )}
          </>
        )}
      </View>

      {/* Bottom panel */}
      <View style={styles.bottomPanel}>
        {/* Main action button */}
        <Button
          title={!previewUri ? (loading ? "Scanning..." : "Scan Item") : "Scan Again"}
          onPress={!previewUri ? onScan : resetScan}
          
          disabled={loading}
          color="#F6C945"
        />

        {/* Error message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        {/* Low confidence warning */}
        {result?.items?.some((item: WasteItem) => item.confidence < 0.6) && (
          <View style={styles.warningContainer}>
            <Text style={styles.warningText}>
              ⚠️ Low confidence detected - please verify the classification
            </Text>
          </View>
        )}

        {/* Legend */}
        <View style={styles.legendContainer}>
          <Text style={styles.legendTitle}>Bin Colors:</Text>
          <View style={styles.legendGrid}>
            {LEGEND.map(({ bin, label }) => (
              <View key={bin} style={styles.legendItem}>
                <View 
                  style={[styles.legendDot, { backgroundColor: BIN_COLORS[bin] }]} 
                />
                <Text style={styles.legendLabel}>{label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Results */}
        {result && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Analysis Results</Text>
            
            {/* Items list */}
            <View style={styles.itemsList}>
              {result.items.map((item, i) => (
                <View key={i} style={styles.itemRow}>
                  <View 
                    style={[styles.binIndicator, { backgroundColor: BIN_COLORS[item.bin] }]}
                  />
                  <Text style={styles.itemText}>
                    {item.label} → {item.bin} ({Math.round(item.confidence * 100)}%)
                  </Text>
                </View>
              ))}
            </View>
            
            {/* Points and CO2 */}
            {(result.points > 0 || result.co2 > 0) && (
              <View style={styles.metricsRow}>
                <Text style={styles.metricsText}>Points: {result.points}</Text>
                <Text style={styles.metricsText}>CO₂ Saved: {result.co2}kg</Text>
              </View>
            )}
            
            {/* Explanation and fact */}
            <Text style={styles.explanationText}>{result.explanation}</Text>
            <Text style={styles.factText}>💡 {result.fact}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0b0b",
    padding: 20,
  },
  cameraContainer: {
    flex: 1,
    position: "relative",
  },
  camera: {
    flex: 1,
  },
  previewImage: {
    flex: 1,
    backgroundColor: "black",
  },
  overlayContainer: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
  },
  loadingOverlay: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  loadingText: {
    color: "white",
    marginTop: 10,
    fontSize: 16,
  },
  bottomPanel: {
    padding: 16,
    backgroundColor: "#111",
    gap: 10,
  },
  errorContainer: {
    backgroundColor: "#330000",
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ff4444",
  },
  errorText: {
    color: "#ff6666",
    textAlign: "center",
  },
  warningContainer: {
    backgroundColor: "#332200",
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F6C945",
  },
  warningText: {
    color: "#F6C945",
    textAlign: "center",
  },
  legendContainer: {
    marginTop: 8,
  },
  legendTitle: {
    color: "white",
    fontWeight: "bold",
    marginBottom: 8,
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#1d1d1d",
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    color: "white",
    fontSize: 12,
  },
  resultsContainer: {
    padding: 12,
    backgroundColor: "#1d1d1d",
    borderRadius: 12,
    marginTop: 8,
  },
  resultsTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 8,
  },
  itemsList: {
    gap: 4,
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  binIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  itemText: {
    color: "white",
    flex: 1,
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  metricsText: {
    color: "#F6C945",
    fontWeight: "bold",
  },
  explanationText: {
    color: "white",
    marginTop: 6,
    lineHeight: 18,
  },
  factText: {
    color: "#aaa",
    marginTop: 4,
    fontStyle: "italic",
    lineHeight: 18,
  },
  whiteText: {
    color: "white",
    textAlign: "center",
    marginTop: 10,
  },
});