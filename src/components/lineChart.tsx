import { useState } from "react";
import { View, Text, StyleSheet, type LayoutChangeEvent } from "react-native";
import Svg, {
  Circle,
  G,
  Line,
  Polyline,
  Text as SvgText,
} from "react-native-svg";

type ChartSeries = {
  label: string;
  color: string;
  values: (number | null)[];
};

type LineChartProps = {
  series: ChartSeries[];
  labels: string[];
  minValue?: number;
  maxValue?: number;
  height?: number;
};

// Margens à volta da área do gráfico
const PADDING = { top: 10, right: 12, bottom: 28, left: 26 };

export default function LineChart({
  series,
  labels,
  minValue = 1,
  maxValue = 5,
  height = 200,
}: LineChartProps) {
  // Largura disponível
  const [width, setWidth] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
  };

  const chartWidth = width - PADDING.left - PADDING.right;
  const chartHeight = height - PADDING.top - PADDING.bottom;
  const pointCount = labels.length;

  // Converter índice e valor em coordenadas no ecrã
  const getX = (index: number) =>
    PADDING.left +
    (pointCount > 1 ? (index / (pointCount - 1)) * chartWidth : chartWidth / 2);

  const getY = (value: number) =>
    PADDING.top +
    chartHeight -
    ((value - minValue) / (maxValue - minValue)) * chartHeight;

  // Valores das linhas horizontais (ex.: 1, 2, 3, 4, 5)
  const gridValues = Array.from(
    { length: maxValue - minValue + 1 },
    (_, i) => minValue + i,
  );

  // Mostrar círculos só quando há poucos pontos (senão fica confuso)
  const showDots = pointCount <= 31;

  return (
    <View>
      {/* LEGENDA */}
      <View style={styles.legend}>
        {series.map((item) => (
          <View key={item.label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* GRÁFICO */}
      <View onLayout={handleLayout} style={{ height }}>
        {width > 0 && (
          <Svg width={width} height={height}>
            {/* LINHAS DE FUNDO E VALORES DO EIXO Y */}
            {gridValues.map((value) => (
              <G key={`grid-${value}`}>
                <Line
                  x1={PADDING.left}
                  x2={width - PADDING.right}
                  y1={getY(value)}
                  y2={getY(value)}
                  stroke="#ECECEC"
                  strokeWidth={1}
                />
                <SvgText
                  x={PADDING.left - 10}
                  y={getY(value) + 4}
                  fontSize={11}
                  fill="#999999"
                  textAnchor="middle"
                >
                  {value}
                </SvgText>
              </G>
            ))}

            {/* TEXTOS DO EIXO X */}
            {labels.map((label, index) =>
              label ? (
                <SvgText
                  key={`label-${index}`}
                  x={getX(index)}
                  y={height - 8}
                  fontSize={11}
                  fill="#777777"
                  textAnchor="middle"
                >
                  {label}
                </SvgText>
              ) : null,
            )}

            {/* LINHAS E PONTOS DE CADA SÉRIE */}
            {series.map((item) => {
              // Ligar apenas os pontos com valor (os dias sem registo são saltados)
              const points = item.values
                .map((value, index) =>
                  value === null ? null : { x: getX(index), y: getY(value) },
                )
                .filter(
                  (point): point is { x: number; y: number } => point !== null,
                );

              return (
                <G key={item.label}>
                  <Polyline
                    points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                    fill="none"
                    stroke={item.color}
                    strokeWidth={2}
                    strokeLinejoin="round"
                  />

                  {showDots &&
                    points.map((p, index) => (
                      <Circle
                        key={`${item.label}-${index}`}
                        cx={p.x}
                        cy={p.y}
                        r={4}
                        fill={item.color}
                      />
                    ))}
                </G>
              );
            })}
          </Svg>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 10,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  legendText: {
    fontSize: 13,
    color: "#333333",
  },
});
