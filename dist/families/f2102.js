import {createElement} from "react";
import {LinearChartsChartSimple} from "../icons/LinearChartsChartSimple.js";
const styles={linear:LinearChartsChartSimple};
function ChartSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartSimple};
