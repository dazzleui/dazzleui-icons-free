import {createElement} from "react";
import {LinearChartsChartNetwork} from "../icons/LinearChartsChartNetwork.js";
const styles={linear:LinearChartsChartNetwork};
function ChartNetwork({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartNetwork};
