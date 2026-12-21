import {createElement} from "react";
import {LinearChartsChartSimpleHorizontal} from "../icons/LinearChartsChartSimpleHorizontal.js";
const styles={linear:LinearChartsChartSimpleHorizontal};
function ChartSimpleHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartSimpleHorizontal};
