import * as d3 from "d3";
import { useEffect, useRef } from "react";

interface Props {
  data: [number, number[] | null][];
}

export default function MultiSeriesChart({ data }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = 500 - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    const colors = ["blue", "green", "red"];

    const series = [0, 1, 2].map((i) =>
      data
        .filter((d) => d[1] && d[1][i] !== null)
        .map((d) => [d[0], (d[1] as number[])[i]] as [number, number])
    );

    const allPoints = series.flat();
    const x = d3
      .scaleLinear()
      .domain(d3.extent(allPoints, (d) => d[0]) as [number, number])
      .range([0, width]);

    const y = d3
      .scaleLinear()
      .domain(d3.extent(allPoints, (d) => d[1]) as [number, number])
      .range([height, 0]);

    const line = d3
      .line<[number, number]>()
      .x((d) => x(d[0]))
      .y((d) => y(d[1]));

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    series.forEach((s, i) => {
      g.append("path")
        .datum(s)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 2)
        .attr("d", line);
    });

    g.append("g").attr("transform", `translate(0,${height})`).call(d3.axisBottom(x));
    g.append("g").call(d3.axisLeft(y));
  }, [data]);

  return <svg ref={svgRef} width={500} height={200} />;
}
