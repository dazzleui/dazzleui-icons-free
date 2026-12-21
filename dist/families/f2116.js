import {createElement} from "react";
import {LinearChartsDiagramSuccessor} from "../icons/LinearChartsDiagramSuccessor.js";
const styles={linear:LinearChartsDiagramSuccessor};
function DiagramSuccessor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramSuccessor};
