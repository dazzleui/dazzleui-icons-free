import {createElement} from "react";
import {LinearBusinessPresentationChartAlt} from "../icons/LinearBusinessPresentationChartAlt.js";
const styles={linear:LinearBusinessPresentationChartAlt};
function PresentationChartAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PresentationChartAlt};
