import {createElement} from "react";
import {LinearChartsChartLineUp} from "../icons/LinearChartsChartLineUp.js";
const styles={linear:LinearChartsChartLineUp};
function ChartLineUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartLineUp};
