import {createElement} from "react";
import {LinearBusinessPresentationChart} from "../icons/LinearBusinessPresentationChart.js";
const styles={linear:LinearBusinessPresentationChart};
function PresentationChart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PresentationChart};
