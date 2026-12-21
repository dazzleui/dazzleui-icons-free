import {createElement} from "react";
import {LinearChartsChartWaterfall} from "../icons/LinearChartsChartWaterfall.js";
const styles={linear:LinearChartsChartWaterfall};
function ChartWaterfall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartWaterfall};
