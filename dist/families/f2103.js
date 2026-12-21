import {createElement} from "react";
import {LinearChartsChartTreeMap} from "../icons/LinearChartsChartTreeMap.js";
const styles={linear:LinearChartsChartTreeMap};
function ChartTreeMap({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartTreeMap};
