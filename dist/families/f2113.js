import {createElement} from "react";
import {LinearChartsDiagramProject} from "../icons/LinearChartsDiagramProject.js";
const styles={linear:LinearChartsDiagramProject};
function ChartsDiagramProject({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChartsDiagramProject};
