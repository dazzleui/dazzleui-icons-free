import {createElement} from "react";
import {LinearChartsChartBar} from "../icons/LinearChartsChartBar.js";
const styles={linear:LinearChartsChartBar};
function ChartBar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartBar};
