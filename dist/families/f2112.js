import {createElement} from "react";
import {LinearChartsDiagramPrevious} from "../icons/LinearChartsDiagramPrevious.js";
const styles={linear:LinearChartsDiagramPrevious};
function DiagramPrevious({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramPrevious};
