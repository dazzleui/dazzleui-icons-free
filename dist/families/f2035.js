import {createElement} from "react";
import {LinearBusinessPresentationChartArrow} from "../icons/LinearBusinessPresentationChartArrow.js";
const styles={linear:LinearBusinessPresentationChartArrow};
function PresentationChartArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PresentationChartArrow};
