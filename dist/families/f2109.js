import {createElement} from "react";
import {LinearChartsDiagramNested} from "../icons/LinearChartsDiagramNested.js";
const styles={linear:LinearChartsDiagramNested};
function DiagramNested({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiagramNested};
