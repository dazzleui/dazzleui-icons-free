import {createElement} from "react";
import {LinearBusinessPresentationLine} from "../icons/LinearBusinessPresentationLine.js";
const styles={linear:LinearBusinessPresentationLine};
function PresentationLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PresentationLine};
