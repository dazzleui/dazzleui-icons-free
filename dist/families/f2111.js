import {createElement} from "react";
import {LinearChartsDiagramPredecessor} from "../icons/LinearChartsDiagramPredecessor.js";
const styles={linear:LinearChartsDiagramPredecessor};
function DiagramPredecessor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramPredecessor};
