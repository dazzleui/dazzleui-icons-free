import {createElement} from "react";
import {LinearChartsChartPieAlt} from "../icons/LinearChartsChartPieAlt.js";
const styles={linear:LinearChartsChartPieAlt};
function ChartPieAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartPieAlt};
