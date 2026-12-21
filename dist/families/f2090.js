import {createElement} from "react";
import {LinearChartsChartColumn} from "../icons/LinearChartsChartColumn.js";
const styles={linear:LinearChartsChartColumn};
function ChartColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartColumn};
