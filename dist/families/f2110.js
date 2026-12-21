import {createElement} from "react";
import {LinearChartsDiagramNext} from "../icons/LinearChartsDiagramNext.js";
const styles={linear:LinearChartsDiagramNext};
function DiagramNext({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramNext};
