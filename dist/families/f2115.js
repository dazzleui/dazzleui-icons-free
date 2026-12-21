import {createElement} from "react";
import {LinearChartsDiagramSubtask} from "../icons/LinearChartsDiagramSubtask.js";
const styles={linear:LinearChartsDiagramSubtask};
function DiagramSubtask({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramSubtask};
