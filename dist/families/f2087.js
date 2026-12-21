import {createElement} from "react";
import {LinearChartsChartArea} from "../icons/LinearChartsChartArea.js";
const styles={linear:LinearChartsChartArea};
function ChartArea({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartArea};
