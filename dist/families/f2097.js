import {createElement} from "react";
import {LinearChartsChartRadar} from "../icons/LinearChartsChartRadar.js";
const styles={linear:LinearChartsChartRadar};
function ChartRadar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartRadar};
