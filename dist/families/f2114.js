import {createElement} from "react";
import {LinearChartsDiagramSankey} from "../icons/LinearChartsDiagramSankey.js";
const styles={linear:LinearChartsDiagramSankey};
function DiagramSankey({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramSankey};
