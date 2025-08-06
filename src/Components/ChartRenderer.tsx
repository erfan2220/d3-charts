import SingleSeriesChart from "./SingleSeriesChart";
import MultiSeriesChart from "./MultiSeriesChart";

type DataPoint = [number, number | number[] | null];

interface Props {
  data: DataPoint[];
}

export default function ChartRenderer({ data }: Props) {
  const firstValue = data[0]?.[1];

  if (Array.isArray(firstValue)) {
    return <MultiSeriesChart data={data as [number, number[] | null][]} />;
  }

  return <SingleSeriesChart data={data as [number, number | null][]} />;
}
