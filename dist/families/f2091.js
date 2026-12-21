import {createElement} from "react";
import {LinearChartsChartGantt} from "../icons/LinearChartsChartGantt.js";
const styles={linear:LinearChartsChartGantt};
function ChartGantt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartGantt};
